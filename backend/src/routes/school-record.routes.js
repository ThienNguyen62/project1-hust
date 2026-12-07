import { Router } from 'express';
import { recordError } from '../services/record-error.js';

function readId(value) {
  if (!/^[1-9]\d*$/.test(value) || Number(value) > 2147483647) {
    throw recordError(400, 'ID không hợp lệ.');
  }
  return Number(value);
}

export function recordRouter(path, service, { createOnly = false } = {}) {
  const router = Router();
  const scope = (req) => {
    const id = req.params.yearId ?? req.params.studentId;
    return id === undefined ? [] : [readId(id)];
  };
  router.get(path, async (req, res) => {
    res.json({ data: await service.list(...scope(req)) });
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
