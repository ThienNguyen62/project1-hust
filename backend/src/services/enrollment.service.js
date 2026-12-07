import { isValidDate } from './academic-year.service.js';
import { recordError } from './record-error.js';

export class EnrollmentService {
  constructor(repository) {
    this.repository = repository;
  }

  list(studentId) {
    return this.repository.list(studentId);
  }

  save(studentId, input, accountId) {
    const { yearId, classroomId, startDate } = input ?? {};
    if (![yearId, classroomId].every((id) => Number.isInteger(id) && id > 0 && id <= 2147483647) ||
        !isValidDate(startDate)) {
      throw recordError(400, 'Chọn năm học, lớp và ngày vào lớp hợp lệ.');
    }
    const enrollment = { yearId, studentId, classroomId, startDate };
    return this.repository.withEnrollmentContext(enrollment, async (connection, { year, student, classroom }) => {
      if (!student) throw recordError(404, 'Không tìm thấy học sinh.');
      if (!year || !classroom) throw recordError(404, 'Không tìm thấy lớp trong năm học đã chọn.');
      if (startDate < year.startDate || startDate > year.endDate) {
        throw recordError(400, 'Ngày vào lớp phải nằm trong năm học đã chọn.');
      }
      if (await this.repository.overlaps(connection, studentId, startDate, year.endDate)) {
        throw recordError(409, 'Học sinh đã có lớp trong khoảng thời gian này.');
      }
      return this.repository.insert(connection, enrollment, accountId);
    });
  }
}
