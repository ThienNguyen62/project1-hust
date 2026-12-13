// Kiểm tra ngày hiệu lực khi xếp hoặc chuyển lớp để tránh trùng thời gian và bảo toàn điểm danh cũ.
import { isValidDate } from '../../../shared/validators/date.validator.js';
import { recordError } from '../../../shared/errors/record-error.js';

export class EnrollmentService {
  constructor(repository) {
    this.repository = repository;
  }

  list(studentId) {
    return this.repository.list(studentId);
  }

  save(studentId, input, accountId, transfer = false) {
    const { yearId, classroomId, startDate } = input ?? {};
    if (![yearId, classroomId].every((id) => Number.isInteger(id) && id > 0 && id <= 2147483647) ||
        !isValidDate(startDate)) {
      throw recordError(400, 'Chọn năm học, lớp và ngày vào lớp hợp lệ.');
    }
    const sourceId = input?.sourceId;
    if (transfer && (!Number.isInteger(sourceId) || sourceId < 1 || sourceId > 2147483647)) {
      throw recordError(400, 'Chọn lần xếp lớp cần chuyển.');
    }
    const enrollment = { yearId, studentId, classroomId, startDate };
    return this.repository.withEnrollmentContext(enrollment, async (connection, { year, student, classroom }) => {
      if (!student) throw recordError(404, 'Không tìm thấy học sinh.');
      if (!year || !classroom) throw recordError(404, 'Không tìm thấy lớp trong năm học đã chọn.');
      if (startDate < year.startDate || startDate > year.endDate) {
        throw recordError(400, 'Ngày hiệu lực phải nằm trong năm học đã chọn.');
      }
      let source = null;
      if (transfer) {
        const active = await this.repository.findActiveEnrollments(connection, studentId, yearId, startDate);
        if (active.length !== 1 || active[0].id !== sourceId) {
          throw recordError(409, 'Lần xếp lớp đã chọn không còn phù hợp với ngày chuyển.');
        }
        [source] = active;
        if (source.classroomId === classroomId || source.startDate >= startDate) {
          throw recordError(400, 'Chọn lớp khác và ngày chuyển sau ngày vào lớp cũ.');
        }
        if (await this.repository.hasAffectedAttendance(connection, source, classroomId, startDate, year.endDate)) {
          throw recordError(409, 'Không thể chuyển lớp vì có dữ liệu điểm danh hoặc buổi đã chốt bị ảnh hưởng.');
        }
        await this.repository.close(connection, source.id, startDate);
      }
      if (!transfer && await this.repository.hasLockedAttendance(connection, classroomId, startDate, year.endDate)) {
        throw recordError(409, 'Không thể xếp lớp vì sẽ thay đổi danh sách của buổi điểm danh đã chốt.');
      }
      if (await this.repository.overlaps(connection, studentId, startDate, year.endDate, source?.endDate)) {
        throw recordError(409, 'Học sinh đã có lớp trong khoảng thời gian này.');
      }
      return this.repository.insert(connection, { ...enrollment, endDate: source?.endDate }, accountId, source);
    });
  }
}
