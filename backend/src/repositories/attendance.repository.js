// Lấy danh sách học sinh đúng ngày, lưu kết quả điểm danh và ghi lịch sử thay đổi của từng buổi.
export class AttendanceRepository {
  constructor(getPool) {
    this.getPool = getPool;
  }

  async findScope({ accountId, classroomId, date, period, today }, connection = this.getPool()) {
    const [rows] = await connection.execute(
      `SELECT b.BuoiDiemDanhID AS sessionId, b.TrangThai AS status,
              x.XepLopID AS enrollmentId, h.HocSinhID AS id, h.MaHocSinh AS code, h.HoTen AS name,
              d.TrangThai AS attendanceStatus, d.GhiChu AS note,
              (? IS NULL OR (? BETWEEN n.TuNgay AND n.DenNgay AND EXISTS (
                SELECT 1 FROM PHAN_CONG_CHU_NHIEM p
                JOIN GIAO_VIEN g ON g.GiaoVienID = p.GiaoVienID
                WHERE p.LopHocID = l.LopHocID AND g.TaiKhoanID = ?
                  AND p.TuNgay <= ? AND (p.DenNgay IS NULL OR p.DenNgay > ?)
              ))) AS canWrite
       FROM LOP_HOC l
       JOIN NAM_HOC n ON n.NamHocID = l.NamHocID
       LEFT JOIN BUOI_DIEM_DANH b ON b.LopHocID = l.LopHocID AND b.NgayHoc = ? AND b.Buoi = ?
       LEFT JOIN XEP_LOP x ON x.LopHocID = l.LopHocID AND x.TuNgay <= ?
         AND (x.DenNgay IS NULL OR x.DenNgay > ?)
       LEFT JOIN HOC_SINH h ON h.HocSinhID = x.HocSinhID
       LEFT JOIN CHI_TIET_DIEM_DANH d ON d.BuoiDiemDanhID = b.BuoiDiemDanhID
         AND d.HocSinhID = h.HocSinhID AND d.XepLopID = x.XepLopID
       WHERE l.LopHocID = ? AND ? BETWEEN n.TuNgay AND n.DenNgay
         AND (? IS NULL OR EXISTS (
           SELECT 1 FROM PHAN_CONG_CHU_NHIEM p
           JOIN GIAO_VIEN g ON g.GiaoVienID = p.GiaoVienID
           WHERE p.LopHocID = l.LopHocID AND g.TaiKhoanID = ?
             AND p.TuNgay <= ? AND (p.DenNgay IS NULL OR p.DenNgay > ?)
         ))
       ORDER BY h.MaHocSinh`,
      [accountId, today, accountId, today, today, date, period, date, date,
        classroomId, date, accountId, accountId, date, date],
    );
    if (!rows.length) return null;
    const { sessionId, status, canWrite } = rows[0];
    return {
      session: sessionId === null ? null : { id: sessionId, status },
      canWrite: Boolean(canWrite),
      students: rows.filter(({ id }) => id !== null)
        .map(({ id, enrollmentId, code, name, attendanceStatus, note }) => ({
          id, enrollmentId, code, name, status: attendanceStatus, note,
        })),
    };
  }

  async withScope(scope, operation) {
    const connection = await this.getPool().getConnection();
    try {
      await connection.query('SET TRANSACTION ISOLATION LEVEL READ COMMITTED');
      await connection.beginTransaction();
      // Assignment and enrollment changes lock the same year before changing the roster.
      await connection.execute(`
        SELECT NamHocID FROM NAM_HOC WHERE NamHocID = (
          SELECT NamHocID FROM LOP_HOC WHERE LopHocID = ?
        ) FOR UPDATE`, [scope.classroomId]);
      await connection.execute('SELECT LopHocID FROM LOP_HOC WHERE LopHocID = ? FOR UPDATE', [scope.classroomId]);
      const result = await operation(connection, await this.findScope(scope, connection));
      await connection.commit();
      return result;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  async createSession(connection, { classroomId, date, period }) {
    const [result] = await connection.execute(`
      INSERT INTO BUOI_DIEM_DANH (LopHocID, NgayHoc, Buoi, TrangThai) VALUES (?, ?, ?, 'OPEN')`,
    [classroomId, date, period]);
    return result.insertId;
  }

  async setSessionStatus(connection, sessionId, status) {
    await connection.execute('UPDATE BUOI_DIEM_DANH SET TrangThai = ? WHERE BuoiDiemDanhID = ?', [status, sessionId]);
  }

  async writeResult(connection, sessionId, classroomId, student, status, note) {
    await connection.execute(`
      INSERT INTO CHI_TIET_DIEM_DANH (BuoiDiemDanhID, HocSinhID, LopHocID, XepLopID, TrangThai, GhiChu)
      VALUES (?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE TrangThai = ?, GhiChu = ?`,
    [sessionId, student.id, classroomId, student.enrollmentId, status, note, status, note]);
  }

  async countResults(connection, sessionId) {
    const [[row]] = await connection.execute(
      'SELECT COUNT(*) AS total FROM CHI_TIET_DIEM_DANH WHERE BuoiDiemDanhID = ?', [sessionId]);
    return Number(row.total);
  }

  async log(connection, accountId, sessionId, action, before, after) {
    await connection.execute(`
      INSERT INTO NHAT_KY_THAO_TAC
        (TaiKhoanID, ThoiDiem, HanhDong, LoaiDoiTuong, KhoaDoiTuong, DuLieuTruoc, DuLieuSau)
      VALUES (?, UTC_TIMESTAMP(3), ?, 'BUOI_DIEM_DANH', ?, ?, ?)`,
    [accountId, action, String(sessionId), JSON.stringify(before), JSON.stringify(after)]);
  }

  async listHistory(sessionId) {
    const [rows] = await this.getPool().execute(`
      SELECT j.NhatKyID AS id, t.TenDangNhap AS username, j.HanhDong AS action,
             CONCAT(LEFT(DATE_FORMAT(j.ThoiDiem, '%Y-%m-%dT%H:%i:%s.%f'), 23), 'Z') AS time,
             j.DuLieuTruoc AS previous, j.DuLieuSau AS current
      FROM NHAT_KY_THAO_TAC j JOIN TAI_KHOAN t ON t.TaiKhoanID = j.TaiKhoanID
      WHERE j.LoaiDoiTuong = 'BUOI_DIEM_DANH' AND j.KhoaDoiTuong = ?
      ORDER BY j.NhatKyID DESC`, [String(sessionId)]);
    return rows;
  }
}
