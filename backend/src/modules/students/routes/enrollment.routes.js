// Tra cứu lịch sử xếp lớp, thêm học sinh vào lớp và chuyển lớp.
import { Router } from 'express';
import { readId } from '../../../shared/validators/input.validator.js';
import { recordRouter } from '../../../shared/http/record.routes.js';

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
