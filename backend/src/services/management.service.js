// Cấp và quản lý tài khoản, xử lý đổi hoặc đặt lại mật khẩu và chọn năm học hiện hành.
import { AuthService, hashPassword } from './auth.service.js'
import { ensure, positive } from './report.service.js'
import { revokeAll } from './session.service.js'

async function passwordHash(value) {
  ensure(typeof value === 'string' && value.trim().length >= 8 && value.length <= 128,
    'Mật khẩu cần từ 8 đến 128 ký tự.')
  return hashPassword(value)
}

function username(value) {
  ensure(typeof value === 'string' && /^[^\s\p{C}]{1,100}$/u.test(value.trim()), 'Tên đăng nhập không hợp lệ.')
  return value.trim()
}

export class ManagementService {
  constructor(repo, accounts) {
    this.repo = repo
    this.auth = new AuthService(accounts)
  }

  async admin(actor, operation) {
    const result = await this.repo.withAdminLock(actor, operation)
    ensure(result != null, 'Quyền quản trị đã thay đổi.', 403)
    return result
  }

  async list() {
    const [teachers] = await this.repo.getPool().query(`
      SELECT GiaoVienID id, MaGiaoVien code, HoTen name FROM GIAO_VIEN
      WHERE TaiKhoanID IS NULL ORDER BY HoTen`)
    return { accounts: await this.repo.listAccounts(), teachers }
  }

  async create(actor, body) {
    const teacher = positive(body.teacher)
    const name = username(body.username)
    const hash = await passwordHash(body.password)
    return this.admin(actor, async db => {
      const [row] = await db.execute(`INSERT INTO TAI_KHOAN (MaVaiTro,TenDangNhap,MatKhauBam,TrangThai)
        VALUES ('GVCN',?,?,'ACTIVE')`, [name, hash])
      const [result] = await db.execute(`UPDATE GIAO_VIEN SET TaiKhoanID=?
        WHERE GiaoVienID=? AND TaiKhoanID IS NULL`, [row.insertId, teacher])
      ensure(result.affectedRows, 'Giáo viên không tồn tại hoặc đã có tài khoản.', 409)
      await this.repo.log(db, actor, 'CREATE_ACCOUNT', 'TAI_KHOAN', row.insertId, null, { username:name, teacher })
      return row.insertId
    })
  }

  async update(actor, id, body) {
    const hash = body.action === 'reset' ? await passwordHash(body.password) : null
    return this.admin(actor, async db => {
      const before = await this.repo.findAccount(db, id)
      ensure(before, 'Không tìm thấy tài khoản.', 404)
      if (hash) {
        ensure(actor !== id, 'Hãy dùng mục Đổi mật khẩu cá nhân.')
        await db.execute('UPDATE TAI_KHOAN SET MatKhauBam=? WHERE TaiKhoanID=?', [hash,id])
      } else if (body.action === 'rename') {
        await db.execute('UPDATE TAI_KHOAN SET TenDangNhap=? WHERE TaiKhoanID=?', [username(body.username),id])
      } else {
        ensure(['LOCKED','ACTIVE'].includes(body.action), 'Thao tác không hợp lệ.')
        ensure(id !== actor, 'Bạn không thể tự khóa tài khoản của mình.')
        await db.execute('UPDATE TAI_KHOAN SET TrangThai=? WHERE TaiKhoanID=?', [body.action,id])
      }
      if (hash || body.action === 'LOCKED') await revokeAll(db, id)
      await this.repo.log(db, actor, hash ? 'RESET_PASSWORD' : 'UPDATE_ACCOUNT', 'TAI_KHOAN',
        id, before, await this.repo.findAccount(db, id))
      return id
    })
  }

  async change(user, body) {
    const verified = await this.auth.verifyCredentials({ username:user.username, password:body.current })
    ensure(verified?.id === user.id, 'Mật khẩu hiện tại không đúng.', 403)
    ensure(body.current !== body.password, 'Hãy chọn mật khẩu khác mật khẩu hiện tại.')
    const hash = await passwordHash(body.password)
    const db = await this.repo.getPool().getConnection()
    try {
      await db.beginTransaction()
      const [result] = await db.execute(`UPDATE TAI_KHOAN SET MatKhauBam=?
        WHERE TaiKhoanID=? AND BINARY MatKhauBam=? AND TrangThai='ACTIVE'`, [hash,user.id,verified.verifiedHash])
      ensure(result.affectedRows, 'Tài khoản đã thay đổi.', 409)
      await revokeAll(db, user.id)
      await this.repo.log(db, user.id, 'CHANGE_PASSWORD','TAI_KHOAN',user.id,null,null)
      await db.commit()
      return true
    } catch (error) {
      await db.rollback()
      throw error
    } finally { db.release() }
  }

  async designate(actor, id) {
    return this.admin(actor, async db => {
      const [years] = await db.query('SELECT NamHocID id, HienHanh active FROM NAM_HOC ORDER BY NamHocID FOR UPDATE')
      ensure(years.some(year => year.id === id), 'Năm học không tồn tại.', 404)
      await db.query('UPDATE NAM_HOC SET HienHanh=0 WHERE HienHanh=1')
      await db.execute('UPDATE NAM_HOC SET HienHanh=1 WHERE NamHocID=?',[id])
      await this.repo.log(db, actor, 'SET_CURRENT_YEAR','NAM_HOC',id,years.find(y => y.active)?.id ?? null,id)
      return id
    })
  }
}
