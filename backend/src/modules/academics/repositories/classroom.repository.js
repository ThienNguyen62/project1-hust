// Đọc và cập nhật lớp học trong MySQL, kèm sĩ số và giáo viên chủ nhiệm tại ngày tra cứu.
export class ClassroomRepository {
  constructor(getPool) {
    this.getPool = getPool;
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
    return rows;
  }

  async save(yearId, { code, name, grade }, id) {
    if (id) {
      const [result] = await this.getPool().execute(
        'UPDATE LOP_HOC SET MaLop = ?, TenLop = ?, Khoi = ? WHERE NamHocID = ? AND LopHocID = ?',
        [code, name, grade, yearId, id],
      );
      return result.affectedRows ? { id, code, name, grade } : null;
    }
    const [result] = await this.getPool().execute(
      'INSERT INTO LOP_HOC (NamHocID, MaLop, TenLop, Khoi) VALUES (?, ?, ?, ?)',
      [yearId, code, name, grade],
    );
    return { id: result.insertId, code, name, grade };
  }

  async remove(yearId, id) {
    const [result] = await this.getPool().execute(
      'DELETE FROM LOP_HOC WHERE NamHocID = ? AND LopHocID = ?', [yearId, id],
    );
    return result.affectedRows > 0;
  }
}
