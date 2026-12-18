// Đọc và cập nhật lớp học trong MySQL, kèm sĩ số và giáo viên chủ nhiệm tại ngày tra cứu.
import { PermissionRepository } from '../../accounts/repositories/permission.repository.js';
import { schoolDay } from '../services/current-year.service.js';
import { recordError } from '../../../shared/errors/record-error.js';

export class ClassroomRepository {
  constructor(getPool) {
    this.getPool = getPool;
    this.admin = new PermissionRepository(getPool);
  }

  async list(yearId, date, connection = this.getPool()) {
    const [rows] = await connection.execute(
      `WITH selected_year AS (
         SELECT NamHocID, MaNamHoc, GREATEST(TuNgay, LEAST(DenNgay, CAST(? AS DATE))) AS effectiveDate
         FROM NAM_HOC WHERE NamHocID = ?
       )
       SELECT l.LopHocID AS id, l.MaLop AS code, l.TenLop AS name, l.Khoi AS grade,
              DATE_FORMAT(n.effectiveDate, '%Y-%m-%d') AS effectiveDate,
              (SELECT COUNT(DISTINCT x.HocSinhID) FROM XEP_LOP x
               WHERE x.LopHocID = l.LopHocID AND x.TuNgay <= n.effectiveDate
                 AND (x.DenNgay IS NULL OR x.DenNgay > n.effectiveDate)) AS size,
              EXISTS(SELECT 1 FROM XEP_LOP WHERE LopHocID=l.LopHocID)
                OR EXISTS(SELECT 1 FROM BUOI_DIEM_DANH WHERE LopHocID=l.LopHocID) AS gradeLocked,
              EXISTS(SELECT 1 FROM PHAN_CONG_CHU_NHIEM WHERE LopHocID=l.LopHocID) AS hasAssignment,
              n.MaNamHoc AS yearCode, DATE_FORMAT(p.TuNgay, '%Y-%m-%d') AS assignmentStart,
              p.PhanCongID AS homeroomAssignmentId, g.HoTen AS teacher, g.MaGiaoVien AS teacherCode
       FROM selected_year n JOIN LOP_HOC l ON l.NamHocID = n.NamHocID
       LEFT JOIN PHAN_CONG_CHU_NHIEM p ON p.PhanCongID = (
         SELECT current_assignment.PhanCongID FROM PHAN_CONG_CHU_NHIEM current_assignment
         WHERE current_assignment.LopHocID = l.LopHocID AND current_assignment.TuNgay <= n.effectiveDate
           AND (current_assignment.DenNgay IS NULL OR current_assignment.DenNgay > n.effectiveDate)
         ORDER BY current_assignment.TuNgay DESC, current_assignment.PhanCongID DESC LIMIT 1
       )
       LEFT JOIN GIAO_VIEN g ON g.GiaoVienID = p.GiaoVienID
       ORDER BY l.Khoi, l.MaLop`,
      [date, yearId],
    );
    return rows.map(row => ({
      ...row,
      deleteReason: row.gradeLocked ? 'Đã có xếp lớp hoặc điểm danh.'
        : row.hasAssignment ? 'Đã có phân công chủ nhiệm.' : '',
    }));
  }

  async detail(row) {
    if (!row) throw recordError(404, 'Không tìm thấy lớp học.');
    const [students] = await this.getPool().execute(
      'SELECT h.HocSinhID id,h.MaHocSinh code,h.HoTen name FROM XEP_LOP x JOIN HOC_SINH h USING(HocSinhID) WHERE x.LopHocID=? AND x.TuNgay<=? AND (x.DenNgay IS NULL OR x.DenNgay>?) ORDER BY h.HoTen,h.HocSinhID',
      [row.id,row.effectiveDate,row.effectiveDate]);
    return {...row,students};
  }

  async mutate(yearId, id, actor, operation) {
    return this.admin.runAsAdmin(actor, async db => {
      const [[year]] = await db.execute('SELECT CAST(DenNgay AS CHAR) endDate FROM NAM_HOC WHERE NamHocID=? FOR UPDATE', [yearId]);
      if (!year) throw recordError(404, 'Không tìm thấy năm học.');
      if (year.endDate < schoolDay()) throw recordError(409, 'Năm học đã kết thúc, lớp chỉ được tra cứu và xuất.');
      const [[before]] = id ? await db.execute('SELECT LopHocID id, MaLop code, TenLop name, Khoi grade FROM LOP_HOC WHERE NamHocID=? AND LopHocID=? FOR UPDATE', [yearId,id]) : [[]];
      if (id && !before) throw recordError(404, 'Không tìm thấy lớp học trong năm đã chọn.');
      const dependencies = [];
      if (id) for (const [table,label] of [['XEP_LOP','lịch sử xếp lớp'],['BUOI_DIEM_DANH','điểm danh'],['PHAN_CONG_CHU_NHIEM','phân công chủ nhiệm']]) {
        const [[row]] = await db.execute('SELECT 1 found FROM '+table+' WHERE LopHocID=? LIMIT 1', [id]);
        if (row) dependencies.push(label);
      }
      return operation(db, before, dependencies);
    });
  }

  async save(yearId, { code, name, grade }, id, actor) {
    return this.mutate(yearId, id, actor, async (db, before, dependencies) => {
      if (before && grade !== before.grade && dependencies.some(x => x !== 'phân công chủ nhiệm')) {
        throw recordError(409, 'Không thể đổi khối vì lớp đã có lịch sử xếp lớp hoặc điểm danh.');
      }
      const [[duplicate]] = await db.execute(
        'SELECT LopHocID FROM LOP_HOC WHERE NamHocID=? AND (LOWER(MaLop)=LOWER(?) OR LOWER(TenLop)=LOWER(?)) AND LopHocID<>?',
        [yearId,code,name,id ?? 0]);
      if (duplicate) throw recordError(409, 'Mã lớp hoặc tên lớp đã tồn tại trong năm học.');
      const after = await this.write(db, yearId, {code,name,grade}, id);
      await this.admin.log(db, actor, id ? 'CLASS_UPDATE' : 'CLASS_CREATE', 'LOP_HOC', after.id, before ?? null, after);
      return after;
    });
  }

  async write(db, yearId, { code, name, grade }, id) {
    if (id) {
      const [result] = await db.execute(
        'UPDATE LOP_HOC SET MaLop = ?, TenLop = ?, Khoi = ? WHERE NamHocID = ? AND LopHocID = ?',
        [code, name, grade, yearId, id],
      );
      return result.affectedRows ? { id, code, name, grade } : null;
    }
    const [result] = await db.execute(
      'INSERT INTO LOP_HOC (NamHocID, MaLop, TenLop, Khoi) VALUES (?, ?, ?, ?)',
      [yearId, code, name, grade],
    );
    return { id: result.insertId, code, name, grade };
  }

  async remove(yearId, id, actor) {
    return this.mutate(yearId, id, actor, async (db, before, dependencies) => {
    if (dependencies.length) throw recordError(409, 'Không thể xóa lớp vì đã có ' + dependencies.join(', ') + '.');
    const [result] = await db.execute(
      'DELETE FROM LOP_HOC WHERE NamHocID = ? AND LopHocID = ?', [yearId, id],
    );
    await this.admin.log(db, actor, 'CLASS_DELETE', 'LOP_HOC', id, before, null);
    return result.affectedRows > 0;
    });
  }
}
