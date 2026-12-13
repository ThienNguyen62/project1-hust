// Đọc lớp, ngày, buổi và trả kết quả điểm danh kèm các thao tác người dùng được phép thực hiện.
import { readId } from '../../../shared/validators/input.validator.js';

export function createAttendanceController(service) {
  function handle(operation, write = false) {
    return async (req, res) => {
      const source = write ? req.body ?? {} : req.query;
      const classroomId = readId(write && Number.isInteger(source.classroomId)
        ? String(source.classroomId) : source.classroomId);
      const { date, period, entries } = source;
      const data = await service[operation](req.user, { classroomId, date, period, entries });
      if (operation !== 'listHistory') {
        const allowed = (code) => req.user.role === 'ADMIN' || req.user.permissions.includes(code);
        data.canLock = data.canWrite && allowed('attendance.lock');
        data.canWrite = data.canWrite && allowed('attendance.write');
        data.canViewHistory = allowed('attendance.history');
      }
      res.json({ data });
    };
  }
  return handle;
}
