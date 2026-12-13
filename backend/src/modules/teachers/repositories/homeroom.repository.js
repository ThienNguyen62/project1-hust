// Đọc và cập nhật các khoảng thời gian phụ trách lớp, lưu lịch sử khi thay giáo viên chủ nhiệm.
export class HomeroomRepository {
  constructor(getPool) {
    this.getPool = getPool;
  }

  async list(accountId = null) {
    const [rows] = await this.getPool().execute(`
      SELECT p.PhanCongID AS id, l.LopHocID AS classroomId, l.MaLop AS classroomCode,
             l.TenLop AS classroomName, n.NamHocID AS yearId, n.MaNamHoc AS yearCode,
             DATE_FORMAT(n.DenNgay, '%Y-%m-%d') AS yearEndDate,
             g.GiaoVienID AS teacherId, g.MaGiaoVien AS teacherCode, g.HoTen AS teacherName,
             DATE_FORMAT(p.TuNgay, '%Y-%m-%d') AS startDate,
             DATE_FORMAT(p.DenNgay, '%Y-%m-%d') AS endDate
      FROM PHAN_CONG_CHU_NHIEM p
      JOIN LOP_HOC l ON l.LopHocID = p.LopHocID
      JOIN NAM_HOC n ON n.NamHocID = l.NamHocID
      JOIN GIAO_VIEN g ON g.GiaoVienID = p.GiaoVienID
      WHERE (? IS NULL OR g.TaiKhoanID = ?)
      ORDER BY n.MaNamHoc DESC, l.MaLop, p.TuNgay DESC, p.PhanCongID DESC`,
    [accountId, accountId]);
    return rows;
  }

  async withClassroom({ yearId, classroomId, teacherId }, operation) {
    const connection = await this.getPool().getConnection();
    try {
      await connection.beginTransaction();
      const [[year]] = await connection.execute(`
        SELECT DATE_FORMAT(TuNgay, '%Y-%m-%d') AS startDate,
               DATE_FORMAT(DenNgay, '%Y-%m-%d') AS endDate,
               DATE_FORMAT(DATE_ADD(DenNgay, INTERVAL 1 DAY), '%Y-%m-%d') AS endExclusive
        FROM NAM_HOC WHERE NamHocID = ? FOR UPDATE`, [yearId]);
      const [[classroom]] = await connection.execute(
        'SELECT LopHocID FROM LOP_HOC WHERE LopHocID = ? AND NamHocID = ? FOR UPDATE', [classroomId, yearId]);
      const [[teacher]] = await connection.execute(
        'SELECT GiaoVienID FROM GIAO_VIEN WHERE GiaoVienID = ? FOR UPDATE', [teacherId]);
      const result = await operation(connection, { year, classroom, teacher });
      await connection.commit();
      return result;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  async listPeriods(connection, classroomId) {
    const [rows] = await connection.execute(`
      SELECT PhanCongID AS id, GiaoVienID AS teacherId, LopHocID AS classroomId,
             DATE_FORMAT(TuNgay, '%Y-%m-%d') AS startDate,
             DATE_FORMAT(DenNgay, '%Y-%m-%d') AS endDate
      FROM PHAN_CONG_CHU_NHIEM WHERE LopHocID = ? ORDER BY TuNgay, PhanCongID`, [classroomId]);
    return rows;
  }

  async save(connection, { teacherId, classroomId, startDate, endDate }, accountId, previous) {
    if (previous) {
      await connection.execute('UPDATE PHAN_CONG_CHU_NHIEM SET DenNgay = ? WHERE PhanCongID = ?',
        [startDate, previous.id]);
    }
    const [result] = await connection.execute(`
      INSERT INTO PHAN_CONG_CHU_NHIEM (GiaoVienID, LopHocID, TuNgay, DenNgay)
      VALUES (?, ?, ?, ?)`, [teacherId, classroomId, startDate, endDate]);
    const assignment = { id: result.insertId, teacherId, classroomId, startDate, endDate };
    const after = previous ? { previous: { ...previous, endDate: startDate }, assignment } : assignment;
    await connection.execute(`
      INSERT INTO NHAT_KY_THAO_TAC (TaiKhoanID, ThoiDiem, HanhDong, LoaiDoiTuong, KhoaDoiTuong, DuLieuTruoc, DuLieuSau)
      VALUES (?, UTC_TIMESTAMP(3), ?, 'PHAN_CONG_CHU_NHIEM', ?, ?, ?)`,
    [accountId, previous ? 'HOMEROOM_CHANGE' : 'HOMEROOM_ASSIGN', String(assignment.id),
      previous ? JSON.stringify(previous) : null, JSON.stringify(after)]);
    return assignment;
  }
}
