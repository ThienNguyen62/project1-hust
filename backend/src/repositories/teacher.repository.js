// Đọc hồ sơ giáo viên cùng tài khoản liên kết và thực hiện thêm, sửa, xóa hồ sơ trong MySQL.
const selectTeacher = `
  SELECT g.GiaoVienID AS id, g.MaGiaoVien AS code, g.HoTen AS name,
         g.Email AS email, g.SoDienThoai AS phone, t.TenDangNhap AS username
  FROM GIAO_VIEN g
  LEFT JOIN TAI_KHOAN t ON t.TaiKhoanID = g.TaiKhoanID`;

export class TeacherRepository {
  constructor(getPool) {
    this.getPool = getPool;
  }

  async list() {
    const [rows] = await this.getPool().execute(selectTeacher + ' ORDER BY g.MaGiaoVien');
    return rows;
  }

  async save({ code, name, email, phone }, id) {
    const db = this.getPool();
    const fields = [code, name, email, phone];
    if (id === undefined) {
      const [result] = await db.execute(
        'INSERT INTO GIAO_VIEN (MaGiaoVien, HoTen, Email, SoDienThoai) VALUES (?, ?, ?, ?)', fields);
      id = result.insertId;
    } else {
      await db.execute(
        'UPDATE GIAO_VIEN SET MaGiaoVien = ?, HoTen = ?, Email = ?, SoDienThoai = ? WHERE GiaoVienID = ?',
        [...fields, id]);
    }
    const [[teacher]] = await db.execute(selectTeacher + ' WHERE g.GiaoVienID = ?', [id]);
    return teacher;
  }

  async remove(id) {
    const db = this.getPool();
    const [result] = await db.execute(
      'DELETE FROM GIAO_VIEN WHERE GiaoVienID = ? AND TaiKhoanID IS NULL', [id]);
    if (result.affectedRows) return 'deleted';
    const [[teacher]] = await db.execute('SELECT 1 FROM GIAO_VIEN WHERE GiaoVienID = ?', [id]);
    return teacher ? 'linked' : 'missing';
  }
}
