// Định tuyến yêu cầu tra cứu, phân công và thay giáo viên chủ nhiệm theo quyền người dùng.
import { Router } from 'express';

export function homeroomRouter(service, auth) {
  const router = Router();
  router.use('/homeroom-assignments', auth.requireSession);
  router.get('/homeroom-assignments', async (req, res) => {
    res.json({ data: await service.list(req.user) });
  });
  router.post('/homeroom-assignments', auth.requireAdmin, async (req, res) => {
    res.status(201).json({ data: await service.save(req.body, req.user.id) });
  });
  router.post('/homeroom-assignments/:id/replacement', auth.requireAdmin, async (req, res) => {
    const id = /^[1-9]\d*$/.test(req.params.id) ? Number(req.params.id) : NaN;
    res.status(201).json({ data: await service.save(req.body, req.user.id, id) });
  });
  router.use((error, req, res, next) => {
    if (!error.recordStatus) return next(error);
    res.status(error.recordStatus).json({ message: error.message });
  });
  return router;
}
