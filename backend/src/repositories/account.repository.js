// Tìm tài khoản theo tên đăng nhập hoặc kiểm tra tài khoản còn hoạt động khi xác thực phiên.
// gửi truy vấn đọc bảng khi ứng dụng chạy
export class AccountRepository {
  constructor(getPool) {
    this.getPool = getPool;
  }

  async findActiveById(id) {
    const [rows] = await this.getPool().execute(
      `SELECT TaiKhoanID AS id, TenDangNhap AS username, MaVaiTro AS role
       FROM TAI_KHOAN
       WHERE TaiKhoanID = ? AND TrangThai = 'ACTIVE'`,
      [id],
    );
    return rows[0] ?? null;
  }

  async findByUsername(username) {
    const [rows] = await this.getPool().execute(
      `SELECT TaiKhoanID AS id,
              TenDangNhap AS username,
              MaVaiTro AS role,
              TrangThai AS status,
              MatKhauBam AS passwordHash
       FROM TAI_KHOAN
       WHERE TenDangNhap = ?`,
      [username],
    );

    return rows[0] ?? null;
  }
}
