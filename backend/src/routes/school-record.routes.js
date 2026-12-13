// Tạo các API quản lý danh sách dùng chung và xử lý yêu cầu tra cứu học sinh, xếp lớp, chuyển lớp, điểm danh.
import { Router } from 'express';
import { recordError } from '../services/record-error.js';

function readId(value) {
  if (typeof value !== 'string' || !/^[1-9]\d*$/.test(value) || Number(value) > 2147483647) {
    throw recordError(400, 'ID không hợp lệ.');
  }
  return Number(value);
}

export function recordRouter(path, service, { createOnly = false, listFilters } = {}) {
  const router = Router();
  const scope = (req) => {
    const id = req.params.yearId ?? req.params.studentId;
    return id === undefined ? [] : [readId(id)];
  };
  router.get(path, async (req, res) => {
    const args = scope(req);
    if (listFilters) args.push(listFilters(req.query));
    res.json({ data: await service.list(...args) });
  });
  router.post(path, async (req, res) => {
    const data = createOnly
      ? await service.save(...scope(req), req.body, req.user.id)
      : await service.save(...scope(req), req.body);
    res.status(201).json({ data });
  });
  if (!createOnly) {
    router.put(path + '/:id', async (req, res) => {
      res.json({ data: await service.save(...scope(req), req.body, readId(req.params.id)) });
    });
    router.delete(path + '/:id', async (req, res) => {
      const id = readId(req.params.id);
      await service.remove(...scope(req), id);
      res.json({ data: { id } });
    });
  }
  router.use((error, req, res, next) => {
    if (!error.recordStatus) return next(error);
    res.status(error.recordStatus).json({ message: error.message });
  });
  return router;
}

export function studentRouter(service, auth) {
  const router = Router();
  router.get('/homeroom/students', auth.requireSession, auth.requirePermission('students.read'), async (req, res, next) => {
    try {
      const classroomId = readId(req.query.classroomId);
      const data = await service.listForHomeroom(req.user, { classroomId, date: req.query.date });
      res.json({ data });
    } catch (error) {
      if (!error.recordStatus) return next(error);
      res.status(error.recordStatus).json({ message: error.message });
    }
  });
  router.use(recordRouter('/students', service, {
    listFilters: ({ yearId, classroomId }) => ({
      yearId: yearId === undefined ? null : readId(yearId),
      classroomId: classroomId === undefined ? null : readId(classroomId),
    }),
  }));
  return router;
}

export function attendanceRouter(service, auth) {
  const router = Router();
  router.use('/attendance', auth.requireSession);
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

export function enrollmentRouter(service) {
  const path = '/students/:studentId/enrollments';
  const router = Router();
  router.post(path + '/transfer', async (req, res, next) => {
    try {
      const data = await service.save(readId(req.params.studentId), req.body, req.user.id, true);
      res.status(201).json({ data });
    } catch (error) {
      if (!error.recordStatus) return next(error);
      res.status(error.recordStatus).json({ message: error.message });
    }
  });
  router.use(recordRouter(path, service, { createOnly: true }));
  return router;
}
