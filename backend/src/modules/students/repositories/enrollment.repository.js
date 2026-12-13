// Tra cứu lịch sử xếp lớp, kiểm tra các buổi bị ảnh hưởng và lưu việc chuyển lớp trong một giao dịch.
export class EnrollmentRepository {
  constructor(getPool) {
    this.getPool = getPool;
  }

  async list(studentId) {
    const [rows] = await this.getPool().execute(`
      SELECT x.XepLopID AS id, l.LopHocID AS classroomId, l.MaLop AS classroomCode, l.TenLop AS classroomName,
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

  async overlaps(connection, studentId, startDate, lastDate, endDate = null) {
    const [[row]] = await connection.execute(`
      SELECT x.XepLopID
      FROM XEP_LOP x
      JOIN LOP_HOC l ON l.LopHocID = x.LopHocID
      JOIN NAM_HOC n ON n.NamHocID = l.NamHocID
      WHERE x.HocSinhID = ? AND x.TuNgay <= ?
        AND (? IS NULL OR x.TuNgay < ?)
        AND (x.DenNgay > ? OR (x.DenNgay IS NULL AND n.DenNgay >= ?))
      LIMIT 1`, [studentId, lastDate, endDate, endDate, startDate, startDate]);
    return Boolean(row);
  }

  async hasAffectedAttendance(connection, source, classroomId, startDate, lastDate) {
    const [[row]] = await connection.execute(`
      SELECT 1 FROM BUOI_DIEM_DANH b
      WHERE b.LopHocID IN (?, ?) AND b.NgayHoc BETWEEN ? AND ?
        AND (? IS NULL OR b.NgayHoc < ?)
        AND (b.TrangThai = 'LOCKED' OR EXISTS (
          SELECT 1 FROM CHI_TIET_DIEM_DANH d
          WHERE d.BuoiDiemDanhID = b.BuoiDiemDanhID AND d.XepLopID = ?
        ))
      LIMIT 1`, [source.classroomId, classroomId, startDate, lastDate,
      source.endDate, source.endDate, source.id]);
    return Boolean(row);
  }

  async hasLockedAttendance(connection, classroomId, startDate, lastDate) {
    const [[row]] = await connection.execute(`
      SELECT 1 FROM BUOI_DIEM_DANH
      WHERE LopHocID = ? AND NgayHoc BETWEEN ? AND ? AND TrangThai = 'LOCKED'
      LIMIT 1`, [classroomId, startDate, lastDate]);
    return Boolean(row);
  }

  async close(connection, enrollmentId, endDate) {
    await connection.execute('UPDATE XEP_LOP SET DenNgay = ? WHERE XepLopID = ?', [endDate, enrollmentId]);
  }

  async insert(connection, { studentId, classroomId, startDate, endDate = null }, accountId, source = null) {
    const [result] = await connection.execute(
      'INSERT INTO XEP_LOP (HocSinhID, LopHocID, TuNgay, DenNgay) VALUES (?, ?, ?, ?)',
      [studentId, classroomId, startDate, endDate],
    );
    const enrollment = { id: result.insertId, studentId, classroomId, startDate, endDate };
    const after = source ? { previous: { ...source, endDate: startDate }, enrollment } : enrollment;
    await connection.execute(`
      INSERT INTO NHAT_KY_THAO_TAC (TaiKhoanID, ThoiDiem, HanhDong, LoaiDoiTuong, KhoaDoiTuong, DuLieuTruoc, DuLieuSau)
      VALUES (?, UTC_TIMESTAMP(3), ?, 'XEP_LOP', ?, ?, ?)`,
    [accountId, source ? 'ENROLL_TRANSFER' : 'ENROLL_CREATE', String(enrollment.id),
      source ? JSON.stringify(source) : null, JSON.stringify(after)]);
    return enrollment;
  }
}
