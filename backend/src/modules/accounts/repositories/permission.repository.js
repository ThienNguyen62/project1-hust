// Truy vấn vai trò và quyền, lưu thay đổi phân quyền cùng nhật ký thao tác.
import { ensure } from '../../../shared/validators/input.validator.js'

export class PermissionRepository {
  constructor(getPool) {
    this.getPool = getPool;
  }

  async listRoles() {
    const [rows] = await this.getPool().execute('SELECT MaVaiTro AS code, TenVaiTro AS name FROM VAI_TRO ORDER BY MaVaiTro');
    return rows;
  }

  async listAccounts() {
    const [rows] = await this.getPool().execute(`
      SELECT t.TaiKhoanID AS id, t.TenDangNhap AS username, t.MaVaiTro AS role,
             t.TrangThai AS status, g.HoTen AS teacherName
      FROM TAI_KHOAN t LEFT JOIN GIAO_VIEN g ON g.TaiKhoanID = t.TaiKhoanID
      ORDER BY t.TenDangNhap, t.TaiKhoanID`);
    return rows;
  }

  async listEnabled(role, connection = this.getPool()) {
    const [rows] = await connection.execute(
      'SELECT MaQuyen AS code FROM VAI_TRO_QUYEN WHERE MaVaiTro = ? AND Bat = 1 ORDER BY MaQuyen', [role]);
    return rows.map(({ code }) => code);
  }

  async runAsAdmin(actor, operation) {
    const result = await this.withAdminLock(actor, operation)
    ensure(result != null, 'Quyền quản trị đã thay đổi.', 403)
    return result
  }

  async withAdminLock(actorId, operation) {
    const connection = await this.getPool().getConnection();
    try {
      await connection.beginTransaction();
      // Role assignments serialize on one row so the last active Admin is protected.
      await connection.execute("SELECT MaVaiTro FROM VAI_TRO WHERE MaVaiTro = 'ADMIN' FOR UPDATE");
      const [[actor]] = await connection.execute(`
        SELECT TaiKhoanID FROM TAI_KHOAN
        WHERE TaiKhoanID = ? AND MaVaiTro = 'ADMIN' AND TrangThai = 'ACTIVE' FOR UPDATE`, [actorId]);
      const result = actor ? await operation(connection) : null;
      await connection.commit();
      return result;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  async findAccount(connection, id) {
    const [[row]] = await connection.execute(`
      SELECT TaiKhoanID AS id, TenDangNhap AS username, MaVaiTro AS role, TrangThai AS status
      FROM TAI_KHOAN WHERE TaiKhoanID = ? FOR UPDATE`, [id]);
    return row;
  }

  async countActiveAdmins(connection) {
    const [[row]] = await connection.execute(
      "SELECT COUNT(*) AS total FROM TAI_KHOAN WHERE MaVaiTro = 'ADMIN' AND TrangThai = 'ACTIVE'");
    return Number(row.total);
  }

  async assignRole(connection, accountId, role) {
    await connection.execute('UPDATE TAI_KHOAN SET MaVaiTro = ? WHERE TaiKhoanID = ?', [role, accountId]);
  }

  async setPermission(connection, role, permission, enabled) {
    await connection.execute(`
      INSERT INTO VAI_TRO_QUYEN (MaVaiTro, MaQuyen, Bat) VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE Bat = ?`, [role, permission, Number(enabled), Number(enabled)]);
  }

  async log(connection, actorId, action, type, key, before, after) {
    await connection.execute(`
      INSERT INTO NHAT_KY_THAO_TAC
        (TaiKhoanID, ThoiDiem, HanhDong, LoaiDoiTuong, KhoaDoiTuong, DuLieuTruoc, DuLieuSau)
      VALUES (?, UTC_TIMESTAMP(3), ?, ?, ?, ?, ?)`,
    [actorId, action, type, String(key), JSON.stringify(before), JSON.stringify(after)]);
  }
}
