// Kiểm tra thông tin liên hệ của giáo viên và xử lý ràng buộc khi lưu hoặc xóa hồ sơ.
import { recordError } from '../../../shared/errors/record-error.js';

function readText(value, label, maxLength, required = false) {
  const text = typeof value === 'string' ? value.trim() : '';
  if ((value != null && typeof value !== 'string') || (required && !text) || [...text].length > maxLength) {
    throw recordError(400, `Nhập ${label} hợp lệ, tối đa ${maxLength} ký tự.`);
  }
  return text || null;
}

export class TeacherService {
  constructor(repository) {
    this.repository = repository;
  }

  list() {
    return this.repository.list();
  }

  async save(input, id) {
    const code = typeof input?.code === 'string' ? input.code.trim() : '';
    if (!/^GV[0-9]{3}$/.test(code)) {
      throw recordError(400, 'Mã giáo viên phải gồm GV và đúng 3 chữ số, từ GV000 đến GV999.');
    }
    const name = readText(input?.name, 'họ tên', 100, true);
    const email = readText(input?.email, 'email', 254);
    const phone = readText(input?.phone, 'số điện thoại', 20);
    if (email && !/^[^\s@]+@[^\s@]+$/.test(email)) {
      throw recordError(400, 'Email không hợp lệ.');
    }
    if (phone && (!/^\+?[0-9(). -]+$/.test(phone) || !/[0-9]/.test(phone))) {
      throw recordError(400, 'Số điện thoại không hợp lệ.');
    }
    try {
      const teacher = await this.repository.save({ code, name, email, phone }, id);
      if (!teacher) throw recordError(404, 'Không tìm thấy giáo viên.');
      return teacher;
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') throw recordError(409, 'Mã giáo viên đã tồn tại.');
      throw error;
    }
  }

  async remove(id) {
    try {
      const result = await this.repository.remove(id);
      if (result === 'missing') throw recordError(404, 'Không tìm thấy giáo viên.');
      if (result === 'linked') throw recordError(409, 'Không thể xóa giáo viên đã liên kết tài khoản.');
    } catch (error) {
      if (['ER_ROW_IS_REFERENCED', 'ER_ROW_IS_REFERENCED_2'].includes(error.code)) {
        throw recordError(409, 'Không thể xóa giáo viên đã có dữ liệu phân công.');
      }
      throw error;
    }
  }
}
