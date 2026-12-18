// Kiểm tra mã lớp, tên lớp, khối và xử lý các ràng buộc khi quản lý lớp theo năm học.
import { recordError } from '../../../shared/errors/record-error.js';
import { isValidDate } from '../../../shared/validators/date.validator.js';

const schoolDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });

export class ClassroomService {
  constructor(repository) {
    this.repository = repository;
  }

  list(yearId, date = schoolDate.format(new Date())) {
    if (!isValidDate(date)) throw recordError(400, 'Ngày xem lớp không hợp lệ.');
    return this.repository.list(yearId, date);
  }

  async save(yearId, input, id, actor) {
    if (input?.yearId !== undefined && Number(input.yearId) !== yearId) throw recordError(400, 'Không thể thay đổi năm học của lớp.');
    const { code, name, grade } = input ?? {};
    const cleanCode = typeof code === 'string' ? code.trim() : '';
    const cleanName = typeof name === 'string' ? name.trim() : '';
    if (!cleanCode || [...cleanCode].length > 20 || !cleanName || [...cleanName].length > 60 ||
        ![10, 11, 12].includes(grade)) {
      throw recordError(400, 'Nhập mã lớp tối đa 20 ký tự, tên lớp tối đa 60 ký tự và chọn khối 10, 11 hoặc 12.');
    }
    try {
      const record = await this.repository.save(yearId, { code: cleanCode, name: cleanName, grade }, id, actor);
      if (!record) throw recordError(404, 'Không tìm thấy lớp học trong năm đã chọn.');
      return record;
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') throw recordError(409, 'Mã lớp đã tồn tại trong năm học.');
      if (['ER_NO_REFERENCED_ROW', 'ER_NO_REFERENCED_ROW_2'].includes(error.code)) {
        throw recordError(404, 'Không tìm thấy năm học.');
      }
      throw error;
    }
  }

  async remove(yearId, id, actor) {
    try {
      if (!await this.repository.remove(yearId, id, actor)) {
        throw recordError(404, 'Không tìm thấy lớp học trong năm đã chọn.');
      }
    } catch (error) {
      if (['ER_ROW_IS_REFERENCED', 'ER_ROW_IS_REFERENCED_2'].includes(error.code)) {
        throw recordError(409, 'Không thể xóa lớp đã có dữ liệu liên quan.');
      }
      throw error;
    }
  }
}
