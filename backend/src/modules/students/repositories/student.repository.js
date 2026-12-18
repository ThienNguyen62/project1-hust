import { schoolDay } from '../../academics/services/current-year.service.js';
// Truy vấn và cập nhật hồ sơ học sinh, lọc danh sách theo lớp và thời gian phân công của giáo viên.
export class StudentRepository {
  constructor(getPool) {
    this.getPool = getPool;
  }

  async list({ yearId = null, classroomId = null } = {}) {
    const today = schoolDay();
    const [rows] = await this.getPool().execute(
      `SELECT HocSinhID AS id, MaHocSinh AS code, HoTen AS name,
              DATE_FORMAT(NgaySinh, '%Y-%m-%d') AS birthDate,
              GioiTinh AS gender, DiaChi AS address,
              CASE WHEN EXISTS (
                SELECT 1 FROM XEP_LOP e
                JOIN LOP_HOC c ON c.LopHocID = e.LopHocID
                JOIN NAM_HOC n ON n.NamHocID = c.NamHocID
                WHERE e.HocSinhID = h.HocSinhID AND ? BETWEEN n.TuNgay AND n.DenNgay
                  AND e.TuNgay <= ? AND (e.DenNgay IS NULL OR e.DenNgay > ?)
              ) THEN 'Đang học' ELSE 'Chưa xếp lớp' END AS enrollmentStatus
       FROM HOC_SINH h
       WHERE (? IS NULL AND ? IS NULL) OR EXISTS (
         SELECT 1 FROM XEP_LOP x
         JOIN LOP_HOC l ON l.LopHocID = x.LopHocID
         WHERE x.HocSinhID = h.HocSinhID
           AND (? IS NULL OR l.NamHocID = ?)
           AND (? IS NULL OR l.LopHocID = ?)
       )
       ORDER BY MaHocSinh`,
      [today, today, today, yearId, classroomId, yearId, yearId, classroomId, classroomId],
    );
    return rows;
  }

  async listForHomeroom({ accountId, classroomId, date }) {
    const [rows] = await this.getPool().execute(
      `SELECT h.HocSinhID AS id, h.MaHocSinh AS code, h.HoTen AS name,
              DATE_FORMAT(h.NgaySinh, '%Y-%m-%d') AS birthDate, h.GioiTinh AS gender
       FROM HOC_SINH h
       JOIN XEP_LOP x ON x.HocSinhID = h.HocSinhID
       JOIN LOP_HOC l ON l.LopHocID = x.LopHocID
       JOIN NAM_HOC n ON n.NamHocID = l.NamHocID
       WHERE l.LopHocID = ?
         AND ? BETWEEN n.TuNgay AND n.DenNgay
         AND x.TuNgay <= ?
         AND (x.DenNgay IS NULL OR x.DenNgay > ?)
         AND EXISTS (
           SELECT 1
           FROM PHAN_CONG_CHU_NHIEM p
           JOIN GIAO_VIEN g ON g.GiaoVienID = p.GiaoVienID
           WHERE p.LopHocID = l.LopHocID
             AND g.TaiKhoanID = ?
             AND p.TuNgay <= ?
             AND (p.DenNgay IS NULL OR p.DenNgay > ?)
         )
       ORDER BY h.MaHocSinh`,
      [classroomId, date, date, date, accountId, date, date],
    );
    return rows;
  }

  async save(student, id) {
    const { code, name, birthDate, gender, address } = student;
    const fields = [code, name, birthDate, gender, address];
    if (id !== undefined) {
      const [result] = await this.getPool().execute(
        'UPDATE HOC_SINH SET MaHocSinh = ?, HoTen = ?, NgaySinh = ?, GioiTinh = ?, DiaChi = ? WHERE HocSinhID = ?',
        [...fields, id],
      );
      return result.affectedRows ? { id, ...student } : null;
    }
    const [result] = await this.getPool().execute(
      'INSERT INTO HOC_SINH (MaHocSinh, HoTen, NgaySinh, GioiTinh, DiaChi) VALUES (?, ?, ?, ?, ?)',
      fields,
    );
    return { id: result.insertId, ...student };
  }

  async remove(id) {
    const [result] = await this.getPool().execute('DELETE FROM HOC_SINH WHERE HocSinhID = ?', [id]);
    return result.affectedRows > 0;
  }
}
