import { PermissionRepository } from '../../accounts/repositories/permission.repository.js'
import { CurrentYearService, schoolDay } from '../services/current-year.service.js'
import { ensure } from '../../../shared/validators/input.validator.js'

export class AcademicYearRepository {
  constructor(getPool) {
    this.admin = new PermissionRepository(getPool)
    this.current = new CurrentYearService(this.admin)
  }

  // The last day of a placement or assignment is the day BEFORE DenNgay.
  // Open periods follow the year end, but cannot run into a later placement.
  async limits(db, id) {
    const [rows] = await db.execute(`
      WITH classes AS (
        SELECT NamHocID, LopHocID FROM LOP_HOC WHERE (? IS NULL OR NamHocID=?)
      )
      SELECT NamHocID id, 'học kỳ' label, CAST(MIN(TuNgay) AS CHAR) firstDay,
        CAST(MAX(DenNgay) AS CHAR) lastDay, NULL nextDay
      FROM HOC_KY WHERE (? IS NULL OR NamHocID=?) GROUP BY NamHocID
      UNION ALL
      SELECT NamHocID, 'xếp lớp', CAST(MIN(x.TuNgay) AS CHAR),
        CAST(MAX(COALESCE(DATE_SUB(x.DenNgay, INTERVAL 1 DAY), x.TuNgay)) AS CHAR),
        CAST(MIN(y.TuNgay) AS CHAR)
      FROM classes c JOIN XEP_LOP x USING(LopHocID)
      LEFT JOIN XEP_LOP y ON x.DenNgay IS NULL AND y.HocSinhID=x.HocSinhID
        AND y.TuNgay>x.TuNgay AND y.LopHocID<>x.LopHocID
      GROUP BY NamHocID
      UNION ALL
      SELECT NamHocID, 'phân công chủ nhiệm', CAST(MIN(p.TuNgay) AS CHAR),
        CAST(MAX(COALESCE(DATE_SUB(p.DenNgay, INTERVAL 1 DAY), p.TuNgay)) AS CHAR), NULL
      FROM classes c JOIN PHAN_CONG_CHU_NHIEM p USING(LopHocID) GROUP BY NamHocID
      UNION ALL
      SELECT NamHocID, 'điểm danh', CAST(MIN(NgayHoc) AS CHAR), CAST(MAX(NgayHoc) AS CHAR), NULL
      FROM classes c JOIN BUOI_DIEM_DANH b USING(LopHocID) GROUP BY NamHocID`,
    [id, id, id, id])
    return rows
  }

  async validateEdit(db, before, code, startDate, endDate) {
    const today = schoolDay()
    ensure(before.endDate >= today, 'Năm học đã kết thúc, chỉ được sửa ghi chú.', 409)
    if (before.code !== code) {
      ensure(before.startDate > today, 'Năm đang diễn ra, không thể đổi năm bắt đầu.', 409)
      ensure(!before.classCount && !before.semesterCount,
        'Không thể đổi năm bắt đầu vì đã có lớp hoặc học kỳ.', 409)
    }
    for (const { label, firstDay, lastDay, nextDay } of await this.limits(db, before.id)) {
      ensure(startDate <= firstDay, 'Ngày bắt đầu phải từ ' + firstDay + ' trở về trước vì có ' + label + '.', 409)
      ensure(endDate >= lastDay, 'Ngày kết thúc phải từ ' + lastDay + ' trở đi vì có ' + label + '.', 409)
      ensure(!nextDay || endDate < nextDay, 'Trùng lịch xếp lớp khác từ ' + nextDay + '.', 409)
    }
  }

  async read(db, id) {
    const [rows] = await db.execute(`
      SELECT NamHocID id, MaNamHoc code, CAST(TuNgay AS CHAR) startDate,
        CAST(DenNgay AS CHAR) endDate, GhiChu note, HienHanh designated,
        (SELECT COUNT(*) FROM HOC_KY h WHERE h.NamHocID=n.NamHocID) semesterCount,
        (SELECT COUNT(*) FROM LOP_HOC l WHERE l.NamHocID=n.NamHocID) classCount
      FROM NAM_HOC n ${id ? 'WHERE NamHocID=?' : ''}
      ORDER BY TuNgay DESC,NamHocID DESC`, id ? [id] : [])
    if (id) return rows[0]
    const limits = await this.limits(db, null)
    return rows.map(year => ({ ...year, limits: limits.filter(row => row.id === year.id) }))
  }

  findAll(actor) {
    return this.admin.runAsAdmin(actor, async db => {
      await this.current.sync(db, actor, await this.current.lock(db))
      return this.read(db)
    })
  }

  save({ code, startDate, endDate, note, semesters, copyClasses, confirmed }, id, actor) {
    return this.admin.runAsAdmin(actor, async db => {
      const years = await this.current.lock(db)
      const before = id ? await this.read(db, id) : null
      ensure(!id || before, 'Không tìm thấy năm học.', 404)
      const others = years.filter(y => y.id !== id)
      ensure(!others.some(y => y.code === code), 'Mã năm học đã tồn tại.', 409)
      if (before && (before.code !== code || before.startDate !== startDate || before.endDate !== endDate)) {
        await this.validateEdit(db, before, code, startDate, endDate)
      }
      const overlaps = others.filter(y => y.startDate <= endDate && startDate <= y.endDate)
      const accepted = new Set(confirmed)
      ensure(accepted.size === overlaps.length && overlaps.every(y => accepted.has(y.code)),
        (overlaps.length ? 'Cần xác nhận chồng lấn với ' + overlaps.map(y => y.code).join(', ') : 'Danh sách năm giao nhau đã thay đổi') + '. Hãy tải lại danh sách.', 409)
      let copied = 0
      if (id) {
        await db.execute('UPDATE NAM_HOC SET MaNamHoc=?,TuNgay=?,DenNgay=?,GhiChu=? WHERE NamHocID=?',
          [code, startDate, endDate, note, id])
      } else {
        const [result] = await db.execute('INSERT INTO NAM_HOC (MaNamHoc,TuNgay,DenNgay,GhiChu) VALUES (?,?,?,?)',
          [code, startDate, endDate, note])
        id = result.insertId
        for (const term of semesters) {
          await db.execute('INSERT INTO HOC_KY (NamHocID,SoHocKy,TuNgay,DenNgay) VALUES (?,?,?,?)',
            [id, term.number, term.startDate, term.endDate])
        }
        if (copyClasses) {
          const first = Number(code.slice(0, 4))
          const source = years.find(y => y.code === [first - 1, first].join('-'))
          ensure(source, 'Không tìm thấy năm học liền trước.', 409)
          const [copy] = await db.execute(`INSERT INTO LOP_HOC (NamHocID,MaLop,TenLop,Khoi)
            SELECT ?,MaLop,TenLop,Khoi FROM LOP_HOC WHERE NamHocID=? ORDER BY LopHocID`, [id, source.id])
          copied = copy.affectedRows
          ensure(copied, 'Năm liền trước chưa có lớp để sao chép.', 409)
        }
      }
      await this.current.sync(db, actor, await this.current.lock(db))
      const after = await this.read(db, id)
      if (!before || ['code','startDate','endDate','note'].some(k => before[k] !== after[k])) {
        await this.admin.log(db, actor, before ? 'UPDATE_YEAR' : 'CREATE_YEAR',
          'NAM_HOC', id, before, before ? after : { ...after, copied })
      }
      return after
    })
  }

  remove(id, actor) {
    return this.admin.runAsAdmin(actor, async db => {
      await this.current.sync(db, actor, await this.current.lock(db))
      const year = await this.read(db, id)
      ensure(year, 'Không tìm thấy năm học.', 404)
      ensure(!year.designated, 'Không thể xóa năm hiện hành.', 409)
      ensure(!year.classCount, 'Không thể xóa vì năm học còn ' + year.classCount + ' lớp.', 409)
      await db.execute('DELETE FROM HOC_KY WHERE NamHocID=?', [id])
      await db.execute('DELETE FROM NAM_HOC WHERE NamHocID=?', [id])
      await this.admin.log(db, actor, 'DELETE_YEAR', 'NAM_HOC', id, year, null)
      return true
    })
  }
}
