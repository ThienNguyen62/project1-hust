// Kiểm tra quyền xem, ghi, chốt, mở khóa và tra cứu lịch sử điểm danh.
import { Router } from 'express';
import { createAttendanceController } from '../controllers/attendance.controller.js';

export function attendanceRouter(service, auth) {
  const router = Router();
  router.use('/attendance', auth.requireSession);
  const handle = createAttendanceController(service);
  router.use('/attendance', auth.requirePermission('attendance.read'));
  router.get('/attendance/scope', handle('findScope'));
  router.get('/attendance/history', auth.requirePermission('attendance.history'), handle('listHistory'));
  router.put('/attendance/results', auth.checkOrigin, auth.requirePermission('attendance.write'), handle('save', true));
  router.post('/attendance/lock', auth.checkOrigin, auth.requirePermission('attendance.lock'), handle('lock', true));
  router.post('/attendance/unlock', auth.requireAdmin, handle('unlock', true));
  router.use('/attendance', (error, req, res, next) => {
    if (!error.recordStatus) return next(error);
    res.status(error.recordStatus).json({ message: error.message });
  });
  return router;
}
