// Truy vấn hồ sơ cá nhân, các buổi cần nhắc điểm danh và dữ liệu tổng quan của trường.
const currentYear = `
  SELECT NamHocID AS id, MaNamHoc AS code, HienHanh AS designated,
         DATE_FORMAT(TuNgay, '%Y-%m-%d') AS startDate,
         DATE_FORMAT(DenNgay, '%Y-%m-%d') AS endDate
  FROM NAM_HOC
  WHERE HienHanh = 1 OR ? BETWEEN TuNgay AND DenNgay
  ORDER BY HienHanh DESC, TuNgay DESC, NamHocID DESC LIMIT 1`;

export class DashboardRepository {
  constructor(getPool, classrooms) {
    this.getPool = getPool;
    this.classrooms = classrooms;
  }

  async profile(accountId) {
    const [[profile]] = await this.getPool().execute(`
      SELECT MaGiaoVien AS code, HoTen AS name, Email AS email, SoDienThoai AS phone
      FROM GIAO_VIEN WHERE TaiKhoanID = ?`, [accountId]);
    return profile ?? null;
  }

  async reminders(today, accountId) {
    const [rows] = await this.getPool().execute(`
      SELECT l.MaLop AS code, b.Buoi AS shift, b.TrangThai AS status,
             DATE_FORMAT(b.NgayHoc, '%d/%m/%Y') AS day
      FROM BUOI_DIEM_DANH b JOIN LOP_HOC l ON l.LopHocID = b.LopHocID
      JOIN NAM_HOC n ON n.NamHocID = l.NamHocID
      WHERE b.TrangThai IN ('PLANNED','OPEN')
        AND b.NgayHoc BETWEEN DATE_SUB(?, INTERVAL 6 DAY) AND ?
        AND b.NgayHoc BETWEEN n.TuNgay AND n.DenNgay
        AND (? IS NULL OR EXISTS (
          SELECT 1 FROM PHAN_CONG_CHU_NHIEM p JOIN GIAO_VIEN g USING (GiaoVienID)
          WHERE g.TaiKhoanID = ? AND p.LopHocID = l.LopHocID
          AND p.TuNgay <= b.NgayHoc AND (p.DenNgay IS NULL OR p.DenNgay > b.NgayHoc)
        ))
      ORDER BY b.NgayHoc DESC, l.MaLop, b.Buoi`, [today, today, accountId, accountId]);
    return rows;
  }

  async findOverview(today) {
    const connection = await this.getPool().getConnection();
    try {
      await connection.beginTransaction();
      const [[year]] = await connection.execute(currentYear, [today]);
      if (!year) {
        await connection.commit();
        return null;
      }
      const asOf = today < year.startDate ? year.startDate : today > year.endDate ? year.endDate : today;
      const classrooms = await this.classrooms.list(year.id, asOf, connection);
      const [unassigned] = await connection.execute(`
        SELECT h.HocSinhID AS id, h.MaHocSinh AS code, h.HoTen AS name
        FROM HOC_SINH h
        WHERE NOT EXISTS (
          SELECT 1 FROM XEP_LOP x JOIN LOP_HOC l ON l.LopHocID = x.LopHocID
          WHERE x.HocSinhID = h.HocSinhID AND l.NamHocID = ?
        )
        ORDER BY h.MaHocSinh`, [year.id]);
      const [sessions] = await connection.execute(`
        SELECT b.BuoiDiemDanhID AS id, l.LopHocID AS classroomId,
               l.MaLop AS code, l.TenLop AS name, b.Buoi AS shift, b.TrangThai AS status
        FROM BUOI_DIEM_DANH b JOIN LOP_HOC l ON l.LopHocID = b.LopHocID
        WHERE l.NamHocID = ? AND b.NgayHoc = ? AND b.NgayHoc BETWEEN ? AND ?
          AND b.TrangThai IN ('PLANNED', 'OPEN', 'LOCKED')
        ORDER BY l.Khoi, l.MaLop, b.Buoi`, [year.id, today, year.startDate, year.endDate]);
      const [attendance] = await connection.execute(`
        SELECT DATE_FORMAT(b.NgayHoc, '%Y-%m-%d') AS day,
               SUM(d.TrangThai = 'P') AS present,
               SUM(d.TrangThai = 'E') AS excused,
               SUM(d.TrangThai = 'U') AS unexcused
        FROM BUOI_DIEM_DANH b
        JOIN LOP_HOC l ON l.LopHocID = b.LopHocID
        JOIN CHI_TIET_DIEM_DANH d ON d.BuoiDiemDanhID = b.BuoiDiemDanhID
        JOIN XEP_LOP x ON x.XepLopID = d.XepLopID
        WHERE l.NamHocID = ? AND b.TrangThai = 'LOCKED'
          AND b.NgayHoc BETWEEN ? AND ? AND b.NgayHoc <= ?
          AND x.TuNgay <= b.NgayHoc AND (x.DenNgay IS NULL OR x.DenNgay > b.NgayHoc)
        GROUP BY b.NgayHoc ORDER BY b.NgayHoc`, [year.id, year.startDate, year.endDate, today]);
      await connection.commit();
      return { year, asOf, classrooms, unassigned, sessions, attendance };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }
}
