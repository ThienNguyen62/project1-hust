// Lấy dữ liệu điểm danh đã chốt theo phạm vi được phép và tra cứu nhật ký thao tác.
export class ReportRepository {
  constructor(pool) { this.pool = pool }

  async options(actor) {
    const [classes] = await this.pool().execute(`
      SELECT l.LopHocID id, l.MaLop code, l.Khoi grade, n.NamHocID yearId,
        n.MaNamHoc yearCode, n.HienHanh designated, CAST(n.TuNgay AS CHAR) startDate,
        CAST(n.DenNgay AS CHAR) endDate
      FROM LOP_HOC l JOIN NAM_HOC n USING (NamHocID)
      WHERE ? IS NULL OR EXISTS (
        SELECT 1 FROM PHAN_CONG_CHU_NHIEM p JOIN GIAO_VIEN g USING (GiaoVienID)
        WHERE p.LopHocID=l.LopHocID AND g.TaiKhoanID=?)
      ORDER BY n.HienHanh DESC, (CURDATE() BETWEEN n.TuNgay AND n.DenNgay) DESC,
        n.TuNgay DESC, l.Khoi, l.MaLop`, [actor, actor])
    const [terms] = await this.pool().query(`SELECT NamHocID yearId, SoHocKy num,
      CAST(TuNgay AS CHAR) startDate, CAST(DenNgay AS CHAR) endDate FROM HOC_KY ORDER BY SoHocKy`)
    return { classes, terms: terms.filter(t => classes.some(c => c.yearId === t.yearId)) }
  }

  async records(actor, year, grade, classroom, from, to) {
    const [rows] = await this.pool().execute(`
      SELECT l.MaLop classroom, l.Khoi grade, s.MaHocSinh code, s.HoTen name,
        CAST(b.NgayHoc AS CHAR) day, b.Buoi shift, d.TrangThai mark
      FROM LOP_HOC l JOIN NAM_HOC n USING (NamHocID)
      JOIN BUOI_DIEM_DANH b ON b.LopHocID=l.LopHocID
      JOIN CHI_TIET_DIEM_DANH d ON d.BuoiDiemDanhID=b.BuoiDiemDanhID
      JOIN XEP_LOP x ON x.XepLopID=d.XepLopID AND x.HocSinhID=d.HocSinhID
        AND x.LopHocID=b.LopHocID AND x.TuNgay<=b.NgayHoc AND (x.DenNgay IS NULL OR b.NgayHoc<x.DenNgay)
      JOIN HOC_SINH s ON s.HocSinhID=d.HocSinhID
      WHERE n.NamHocID=? AND (? IS NULL OR l.Khoi=?) AND (? IS NULL OR l.LopHocID=?)
        AND b.TrangThai='LOCKED' AND b.NgayHoc BETWEEN ? AND ?
        AND b.NgayHoc BETWEEN n.TuNgay AND n.DenNgay
        AND (? IS NULL OR EXISTS (
          SELECT 1 FROM PHAN_CONG_CHU_NHIEM p JOIN GIAO_VIEN g USING (GiaoVienID)
          WHERE g.TaiKhoanID=? AND p.LopHocID=l.LopHocID AND p.TuNgay<=b.NgayHoc
            AND (p.DenNgay IS NULL OR b.NgayHoc<p.DenNgay)))
      ORDER BY b.NgayHoc, b.Buoi, l.Khoi, l.MaLop, s.MaHocSinh`,
    [year, grade, grade, classroom, classroom, from, to, actor, actor])
    return rows
  }

  async logs(search, page) {
    const [rows] = await this.pool().execute(`
      SELECT j.NhatKyID id, DATE_FORMAT(j.ThoiDiem + INTERVAL 7 HOUR,'%d/%m/%Y %H:%i:%s') stamp,
        t.TenDangNhap username, j.HanhDong action, j.LoaiDoiTuong kind,
        j.KhoaDoiTuong target, j.DuLieuTruoc previous, j.DuLieuSau latest
      FROM NHAT_KY_THAO_TAC j JOIN TAI_KHOAN t USING (TaiKhoanID)
      WHERE INSTR(CONCAT_WS(' ',t.TenDangNhap,j.HanhDong,j.LoaiDoiTuong,j.KhoaDoiTuong),?)>0
      ORDER BY j.ThoiDiem DESC,j.NhatKyID DESC LIMIT 11 OFFSET ?`, [search, (page-1)*10])
    return rows
  }
}
