// Kiểm tra dữ liệu hồ sơ học sinh và giới hạn tra cứu của giáo viên theo lớp được phân công.
import { isValidDate } from '../../../shared/validators/date.validator.js';
import { recordError } from '../../../shared/errors/record-error.js';

const genders = ['Nam', 'Nữ', 'Khác'];
const schoolDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });

export class StudentService {
  constructor(repository) {
    this.repository = repository;
  }

  list(filters) {
    return this.repository.list(filters);
  }

  listForHomeroom(user, { classroomId, date }) {
    if (user.role !== 'GVCN') {
      throw recordError(403, 'Bạn không có quyền tra cứu học sinh theo phân công chủ nhiệm.');
    }
    if (!isValidDate(date)) {
      throw recordError(400, 'Chọn ngày tra cứu hợp lệ.');
    }
    return this.repository.listForHomeroom({ accountId: user.id, classroomId, date });
  }

  async save(input, id) {
    const { birthDate, gender, address } = input ?? {};
    const code = typeof input?.code === 'string' ? input.code.trim().toUpperCase() : '';
    const name = typeof input?.name === 'string' ? input.name.trim() : '';
    const cleanAddress = typeof address === 'string' ? address.trim() : '';

    if (!/^HS-[0-9]{4}-(?!0000)[0-9]{4}$/.test(code)) {
      throw recordError(400, 'Mã học sinh phải có dạng HS-2026-0001, với số thứ tự từ 0001 đến 9999.');
    }
    if (!name || [...name].length > 100) {
      throw recordError(400, 'Nhập họ tên tối đa 100 ký tự.');
    }
    if (!isValidDate(birthDate) || birthDate > schoolDate.format(new Date())) {
      throw recordError(400, 'Nhập ngày sinh hợp lệ và không sau ngày hiện tại.');
    }
    if (!genders.includes(gender)) {
      throw recordError(400, 'Chọn giới tính Nam, Nữ hoặc Khác.');
    }
    if ((address != null && typeof address !== 'string') || [...cleanAddress].length > 250) {
      throw recordError(400, 'Nhập địa chỉ tối đa 250 ký tự.');
    }

    try {
      const student = await this.repository.save({ code, name, birthDate, gender, address: cleanAddress || null }, id);
      if (!student) throw recordError(404, 'Không tìm thấy học sinh.');
      return student;
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') throw recordError(409, 'Mã học sinh đã tồn tại.');
      throw error;
    }
  }

  async remove(id) {
    try {
      if (!await this.repository.remove(id)) throw recordError(404, 'Không tìm thấy học sinh.');
    } catch (error) {
      if (['ER_ROW_IS_REFERENCED', 'ER_ROW_IS_REFERENCED_2'].includes(error.code)) {
        throw recordError(409, 'Không thể xóa học sinh đã có dữ liệu xếp lớp.');
      }
      throw error;
    }
  }
}
