// Tìm kiếm nhật ký theo tài khoản, hành động hoặc đối tượng và phân trang kết quả.
export class AuditLogRepository {
  constructor(pool) { this.pool = pool }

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
