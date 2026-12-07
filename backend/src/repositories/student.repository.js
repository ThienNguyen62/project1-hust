export class StudentRepository {
  constructor(getPool) {
    this.getPool = getPool;
  }

  async list({ yearId = null, classroomId = null } = {}) {
    const [rows] = await this.getPool().execute(
      `SELECT HocSinhID AS id, MaHocSinh AS code, HoTen AS name,
              DATE_FORMAT(NgaySinh, '%Y-%m-%d') AS birthDate,
              GioiTinh AS gender, DiaChi AS address
       FROM HOC_SINH h
       WHERE (? IS NULL AND ? IS NULL) OR EXISTS (
         SELECT 1 FROM XEP_LOP x
         JOIN LOP_HOC l ON l.LopHocID = x.LopHocID
         WHERE x.HocSinhID = h.HocSinhID
           AND (? IS NULL OR l.NamHocID = ?)
           AND (? IS NULL OR l.LopHocID = ?)
       )
       ORDER BY MaHocSinh`,
      [yearId, classroomId, yearId, yearId, classroomId, classroomId],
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
