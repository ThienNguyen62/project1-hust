// Lấy hồ sơ liên kết và buổi chưa hoàn tất trong phạm vi lớp người dùng phụ trách.
export class NotificationRepository {
  constructor(getPool) { this.getPool = getPool; }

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
}
