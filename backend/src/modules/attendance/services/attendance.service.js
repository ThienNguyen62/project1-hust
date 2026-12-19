// Kiểm tra quyền và danh sách học sinh trước khi ghi, sửa, chốt hoặc mở khóa buổi điểm danh.
import { isValidDate } from '../../../shared/validators/date.validator.js';
import { recordError } from '../../../shared/errors/record-error.js';

const schoolDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
const statuses = ['P', 'E', 'U'];
const validId = (value) => Number.isInteger(value) && value > 0 && value <= 2147483647;
const validNote = (value) => value === null || (typeof value === 'string' && [...value].length <= 500);

function viewScope(data, scope) {
  const isFuture = scope.date > scope.today;
  return { ...data, isFuture, canWrite: data.canWrite && !isFuture };
}

function requireAttendanceDate(scope) {
  if (scope.date > scope.today) {
    throw recordError(409, 'Không thể lưu hoặc chốt điểm danh cho ngày tương lai.');
  }
}

export class AttendanceService {
  constructor(repository) {
    this.repository = repository;
  }

  scopeFor(user, { classroomId, date, period }) {
    if (!['ADMIN', 'GVCN'].includes(user.role)) throw recordError(403, 'Bạn không có quyền điểm danh.');
    if (!validId(classroomId) || !isValidDate(date) || !['AM', 'PM'].includes(period)) {
      throw recordError(400, 'Chọn lớp, ngày và buổi điểm danh hợp lệ.');
    }
    return { accountId: user.role === 'ADMIN' ? null : user.id, classroomId, date, period,
      today: schoolDate.format(new Date()) };
  }

  requireScope(user, data) {
    if (data) return data;
    if (user.role === 'ADMIN') throw recordError(404, 'Không tìm thấy lớp vào ngày đã chọn.');
    throw recordError(403, 'Bạn không phụ trách lớp này vào ngày đã chọn.');
  }

  async findScope(user, input) {
    const scope = this.scopeFor(user, input);
    return viewScope(this.requireScope(user, await this.repository.findScope(scope)), scope);
  }

  async listHistory(user, input) {
    const { session } = await this.findScope(user, input);
    return session ? this.repository.listHistory(session.id) : [];
  }

  mutate(user, input, operation) {
    const scope = this.scopeFor(user, input);
    return this.repository.withScope(scope, async (connection, data) => {
      this.requireScope(user, data);
      if (!data.canWrite) throw recordError(403, 'Bạn cần đang phụ trách lớp để ghi hoặc chốt điểm danh.');
      await operation(connection, scope, data);
      return viewScope(await this.repository.findScope(scope, connection), scope);
    });
  }

  save(user, input) {
    const { entries } = input;
    if (!Array.isArray(entries) || !entries.length || entries.some((entry) =>
      !validId(entry?.studentId) || !validId(entry.enrollmentId) ||
      !statuses.includes(entry.status) || !validNote(entry.note) ||
      ![null, ...statuses].includes(entry.previousStatus) || !validNote(entry.previousNote)) ||
      new Set(entries.map(({ studentId }) => studentId)).size !== entries.length) {
      throw recordError(400, 'Mỗi học sinh cần một trạng thái hợp lệ và ghi chú tối đa 500 ký tự.');
    }

    return this.mutate(user, input, async (connection, scope, { session, students }) => {
      requireAttendanceDate(scope);
      if (['LOCKED', 'CANCELLED'].includes(session?.status)) {
        throw recordError(409, 'Buổi đã chốt hoặc đã hủy. Không thể lưu điểm danh.');
      }
      const roster = new Map(students.map((student) => [student.id, student]));
      const changes = [];
      for (const entry of entries) {
        const student = roster.get(entry.studentId);
        if (!student || student.enrollmentId !== entry.enrollmentId) {
          throw recordError(409, 'Danh sách học sinh đã thay đổi. Tải lại trước khi lưu.');
        }
        const note = entry.note?.trim() || null;
        if (student.status === entry.status && student.note === note) continue;
        if (student.status !== entry.previousStatus || student.note !== entry.previousNote) {
          throw recordError(409, `Kết quả của ${student.code} đã thay đổi. Tải lại trước khi lưu.`);
        }
        changes.push({ student, status: entry.status, note });
      }
      if (!changes.length) return;
      const sessionId = session?.id ?? await this.repository.createSession(connection, scope);
      if (session?.status === 'PLANNED') await this.repository.setSessionStatus(connection, sessionId, 'OPEN');
      for (const { student, status, note } of changes) {
        await this.repository.writeResult(connection, sessionId, scope.classroomId, student, status, note);
        const identity = { studentId: student.id, code: student.code, name: student.name };
        await this.repository.log(connection, user.id, sessionId, 'ATTENDANCE_SAVE',
          { ...identity, status: student.status, note: student.note }, { ...identity, status, note });
      }
    });
  }

  lock(user, input) {
    return this.mutate(user, input, async (connection, scope, { session, students }) => {
      requireAttendanceDate(scope);
      if (session?.status === 'LOCKED') return;
      if (session?.status === 'CANCELLED') throw recordError(409, 'Buổi đã hủy.');
      if (!students.length) throw recordError(409, 'Buổi không có học sinh để chốt.');
      const missing = students.filter(({ status }) => !statuses.includes(status));
      if (missing.length) {
        throw recordError(409, `Còn học sinh chưa được ghi điểm danh: ${missing.map(({ code }) => code).join(', ')}.`);
      }
      if (session?.status !== 'OPEN' || await this.repository.countResults(connection, session.id) !== students.length) {
        throw recordError(409, 'Kết quả đã lưu không khớp danh sách của buổi.');
      }
      await this.repository.setSessionStatus(connection, session.id, 'LOCKED');
      await this.repository.log(connection, user.id, session.id, 'ATTENDANCE_LOCK',
        { status: 'OPEN' }, { status: 'LOCKED' });
    });
  }

  unlock(user, input) {
    if (user.role !== 'ADMIN') throw recordError(403, 'Chỉ Admin được mở khóa buổi điểm danh.');
    return this.mutate(user, input, async (connection, scope, { session }) => {
      if (session?.status !== 'LOCKED') throw recordError(409, 'Chỉ mở khóa buổi đang ở trạng thái đã chốt.');
      await this.repository.setSessionStatus(connection, session.id, 'OPEN');
      await this.repository.log(connection, user.id, session.id, 'ATTENDANCE_UNLOCK',
        { status: 'LOCKED' }, { status: 'OPEN' });
    });
  }
}
