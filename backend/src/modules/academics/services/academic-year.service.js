// Kiểm tra mã và khoảng ngày của năm học, xử lý tạo học kỳ tự động và các ràng buộc khi sửa hoặc xóa.
import { isValidDate } from '../../../shared/validators/date.validator.js';

export class AcademicYearService {
  constructor(repository) {
    this.repository = repository;
  }

  list(actor) {
    return this.repository.findAll(actor);
  }

  async save(input, id, actor) {
    const { code, startDate, endDate, note = '', createSemesters = !id, copyClasses = false, confirmed = [] } = input ?? {};
    const normalizedCode = typeof code === 'string' ? code.trim() : '';
    if (!/^[1-9]\d{3}-[1-9]\d{3}$/.test(normalizedCode)) {
      return { status: 400, message: 'Mã năm học phải có dạng 2026-2027.' };
    }
    const [firstYear, lastYear] = normalizedCode.split('-');
    if (Number(lastYear) !== Number(firstYear) + 1) {
      return { status: 400, message: 'Mã phải gồm hai năm liên tiếp.' };
    }
    if (typeof copyClasses !== 'boolean' || (id && (copyClasses || createSemesters)) ||
        !Array.isArray(confirmed) || !confirmed.every(code => typeof code === 'string')) {
      return { status: 400, message: 'Tùy chọn năm học không hợp lệ.' };
    }
    if (!isValidDate(startDate) || !isValidDate(endDate)) {
      return { status: 400, message: 'Vui lòng nhập ngày bắt đầu và ngày kết thúc hợp lệ.' };
    }
    if (startDate.slice(0,4) !== firstYear || endDate.slice(0,4) !== lastYear) {
      return { status: 400, message: 'Ngày bắt đầu và kết thúc phải thuộc hai năm tương ứng trong mã.' };
    }
    if (startDate >= endDate) {
      return { status: 400, message: 'Ngày kết thúc phải sau ngày bắt đầu.' };
    }
    if (typeof note !== 'string' || [...note.trim()].length > 500 ||
        typeof createSemesters !== 'boolean') {
      return { status: 400, message: 'Ghi chú tối đa 500 ký tự và tùy chọn học kỳ phải hợp lệ.' };
    }

    const semesters = [];
    if (createSemesters) {
      const first = Date.parse(startDate);
      const last = Date.parse(endDate);
      const day = 86_400_000;
      const midpoint = first + Math.floor((last - first) / day / 2) * day;
      semesters.push(
        { number: 1, startDate, endDate: new Date(midpoint).toISOString().slice(0, 10) },
        { number: 2, startDate: new Date(midpoint + day).toISOString().slice(0, 10), endDate },
      );
    }

    try {
      const data = await this.repository.save({
        code: normalizedCode, startDate, endDate, note: note.trim() || null, semesters, copyClasses, confirmed,
      }, id, actor);
      if (!data) return { status: 404, message: 'Không tìm thấy năm học.' };
      return { status: id ? 200 : 201, data };
    } catch (error) {
      if (error.recordStatus) return { status: error.recordStatus, message: error.message };
      if (error.code === 'ER_DUP_ENTRY') {
        return { status: 409, message: 'Mã năm học đã tồn tại.' };
      }
      throw error;
    }
  }

  async remove(id, actor) {
    try {
      if (await this.repository.remove(id, actor)) return { status: 200, data: { id } };
      return { status: 404, message: 'Không tìm thấy năm học.' };
    } catch (error) {
      if (error.recordStatus) return { status: error.recordStatus, message: error.message };
      if (['ER_ROW_IS_REFERENCED', 'ER_ROW_IS_REFERENCED_2'].includes(error.code)) {
        return { status: 409, message: 'Không thể xóa năm học đã có lớp hoặc dữ liệu liên quan.' };
      }
      throw error;
    }
  }
}
