export class EnrollmentRepository {
  constructor(getPool) {
    this.getPool = getPool;
  }

  async list(studentId) {
    const [rows] = await this.getPool().execute(`
      SELECT x.XepLopID AS id, l.MaLop AS classroomCode, l.TenLop AS classroomName,
             n.MaNamHoc AS yearCode, DATE_FORMAT(x.TuNgay, '%Y-%m-%d') AS startDate,
             DATE_FORMAT(x.DenNgay, '%Y-%m-%d') AS endDate
      FROM XEP_LOP x
      JOIN LOP_HOC l ON l.LopHocID = x.LopHocID
      JOIN NAM_HOC n ON n.NamHocID = l.NamHocID
      WHERE x.HocSinhID = ? ORDER BY x.TuNgay DESC, x.XepLopID DESC`, [studentId]);
    return rows;
  }

  async withEnrollmentContext({ yearId, studentId, classroomId }, operation) {
    const connection = await this.getPool().getConnection();
    try {
      await connection.beginTransaction();
      const [[year]] = await connection.execute(`
        SELECT DATE_FORMAT(TuNgay, '%Y-%m-%d') AS startDate,
               DATE_FORMAT(DenNgay, '%Y-%m-%d') AS endDate
        FROM NAM_HOC WHERE NamHocID = ? FOR UPDATE`, [yearId]);
      const [[student]] = await connection.execute(
        'SELECT HocSinhID FROM HOC_SINH WHERE HocSinhID = ? FOR UPDATE', [studentId]);
      const [[classroom]] = await connection.execute(
        'SELECT LopHocID FROM LOP_HOC WHERE NamHocID = ? AND LopHocID = ? FOR UPDATE', [yearId, classroomId]);
      const result = await operation(connection, { year, student, classroom });
      await connection.commit();
      return result;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  async findActiveEnrollments(connection, studentId, yearId, transferDate) {
    const [rows] = await connection.execute(
      `SELECT x.XepLopID AS id, x.LopHocID AS classroomId,
              DATE_FORMAT(x.TuNgay, '%Y-%m-%d') AS startDate,
              DATE_FORMAT(x.DenNgay, '%Y-%m-%d') AS endDate
       FROM XEP_LOP x
       JOIN LOP_HOC l ON l.LopHocID = x.LopHocID
       JOIN NAM_HOC n ON n.NamHocID = l.NamHocID
       WHERE x.HocSinhID = ? AND l.NamHocID = ?
         AND x.TuNgay <= ?
         AND (x.DenNgay > ? OR (x.DenNgay IS NULL AND n.DenNgay >= ?))
       ORDER BY x.TuNgay DESC, x.XepLopID DESC`,
      [studentId, yearId, transferDate, transferDate, transferDate],
    );
    return rows;
  }

  async overlaps(connection, studentId, startDate, lastDate) {
    const [[row]] = await connection.execute(`
      SELECT x.XepLopID
      FROM XEP_LOP x
      JOIN LOP_HOC l ON l.LopHocID = x.LopHocID
      JOIN NAM_HOC n ON n.NamHocID = l.NamHocID
      WHERE x.HocSinhID = ? AND x.TuNgay <= ?
        AND (x.DenNgay > ? OR (x.DenNgay IS NULL AND n.DenNgay >= ?))
      LIMIT 1`, [studentId, lastDate, startDate, startDate]);
    return Boolean(row);
  }

  async insert(connection, { studentId, classroomId, startDate }, accountId) {
    const [result] = await connection.execute(
      'INSERT INTO XEP_LOP (HocSinhID, LopHocID, TuNgay, DenNgay) VALUES (?, ?, ?, NULL)',
      [studentId, classroomId, startDate],
    );
    const enrollment = { id: result.insertId, studentId, classroomId, startDate, endDate: null };
    await connection.execute(`
      INSERT INTO NHAT_KY_THAO_TAC (TaiKhoanID, ThoiDiem, HanhDong, LoaiDoiTuong, KhoaDoiTuong, DuLieuSau)
      VALUES (?, UTC_TIMESTAMP(3), 'ENROLL_CREATE', 'XEP_LOP', ?, ?)`,
    [accountId, String(enrollment.id), JSON.stringify(enrollment)]);
    return enrollment;
  }
}
