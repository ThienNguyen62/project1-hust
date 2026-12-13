// Tra cứu học sinh theo lớp phụ trách và quản lý hồ sơ theo quyền Admin.
import { Router } from 'express';
import { readId } from '../../../shared/validators/input.validator.js';
import { recordRouter } from '../../../shared/http/record.routes.js';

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
