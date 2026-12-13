// Kiểm tra thời gian phân công và xử lý thay giáo viên chủ nhiệm để mỗi lớp chỉ có một người phụ trách tại một thời điểm.
import { isValidDate } from '../../../shared/validators/date.validator.js';
import { recordError } from '../../../shared/errors/record-error.js';

const validId = (id) => Number.isInteger(id) && id > 0 && id <= 2147483647;

export class HomeroomService {
  constructor(repository) {
    this.repository = repository;
  }

  list(user) {
    if (user.role === 'ADMIN') return this.repository.list();
    if (user.role === 'GVCN' && validId(user.id)) return this.repository.list(user.id);
    throw recordError(403, 'Bạn không có quyền tra cứu phân công.');
  }

  save(input, accountId, sourceId = null) {
    const { yearId, classroomId, teacherId, startDate, endDate = null } = input ?? {};
    if (![yearId, classroomId, teacherId].every(validId) ||
        (sourceId !== null && !validId(sourceId)) || !isValidDate(startDate) ||
        (endDate !== null && (!isValidDate(endDate) || endDate <= startDate))) {
      throw recordError(400, 'Chọn lớp, giáo viên và khoảng hiệu lực hợp lệ.');
    }

    return this.repository.withClassroom({ yearId, classroomId, teacherId }, async (connection, context) => {
      const { year, classroom, teacher } = context;
      if (!year || !classroom) throw recordError(404, 'Không tìm thấy lớp trong năm học đã chọn.');
      if (!teacher) throw recordError(404, 'Không tìm thấy giáo viên.');
      if (startDate < year.startDate || startDate > year.endDate ||
          (endDate !== null && (!year.endExclusive || endDate > year.endExclusive))) {
        throw recordError(400, 'Khoảng phân công phải nằm trong năm học của lớp.');
      }
      const periods = await this.repository.listPeriods(connection, classroomId);
      let source = null;
      let newEndDate = endDate;
      if (sourceId !== null) {
        const active = periods.filter((period) => period.startDate <= startDate &&
          (!period.endDate || startDate < period.endDate));
        if (active.length !== 1 || active[0].id !== sourceId) {
          throw recordError(409, 'Phân công đã chọn không còn hiệu lực vào ngày thay đổi.');
        }
        [source] = active;
        if (source.teacherId === teacherId || source.startDate >= startDate) {
          throw recordError(400, 'Chọn giáo viên khác và ngày thay sau ngày bắt đầu của giáo viên cũ.');
        }
        newEndDate = source.endDate;
      }
      if (periods.some((period) => period.id !== sourceId &&
          (!newEndDate || period.startDate < newEndDate) &&
          (!period.endDate || startDate < period.endDate))) {
        throw recordError(409, 'Lớp đã có giáo viên chủ nhiệm trong khoảng thời gian này.');
      }
      return this.repository.save(connection, { teacherId, classroomId, startDate, endDate: newEndDate }, accountId, source);
    });
  }
}
