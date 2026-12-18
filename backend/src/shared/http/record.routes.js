// Tạo các route xem, thêm, sửa và xóa dùng chung cho màn hình danh sách.
import { Router } from 'express';
import { readId } from '../validators/input.validator.js';

export function recordRouter(path, service, { createOnly = false, listFilters, actorAware = false } = {}) {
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
      : await service.save(...scope(req), req.body, ...(actorAware ? [undefined, req.user.id] : []));
    res.status(201).json({ data });
  });
  if (!createOnly) {
    router.put(path + '/:id', async (req, res) => {
      res.json({ data: await service.save(...scope(req), req.body, readId(req.params.id), ...(actorAware ? [req.user.id] : [])) });
    });
    router.delete(path + '/:id', async (req, res) => {
      const id = readId(req.params.id);
      await service.remove(...scope(req), id, ...(actorAware ? [req.user.id] : []));
      res.json({ data: { id } });
    });
  }
  router.use((error, req, res, next) => {
    if (!error.recordStatus) return next(error);
    res.status(error.recordStatus).json({ message: error.message });
  });
  return router;
}
