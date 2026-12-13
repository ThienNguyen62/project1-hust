// Chỉ cho Admin tra cứu vai trò, cấu hình quyền và gán vai trò cho tài khoản.
import { Router } from 'express';

export function permissionRouter(service, auth) {
  const router = Router();
  router.use('/permissions', auth.requireSession, auth.requireAdmin);
  router.get('/permissions/roles', async (req, res) => {
    res.json({ data: await service.listRoles() });
  });
  router.get('/permissions/accounts', async (req, res) => {
    res.json({ data: await service.listAccounts() });
  });
  router.put('/permissions/roles/:role', async (req, res) => {
    res.json({ data: await service.updatePermissions(req.user.id, req.params.role, req.body) });
  });
  router.put('/permissions/accounts/:id/role', async (req, res) => {
    const id = /^[1-9]\d*$/.test(req.params.id) ? Number(req.params.id) : NaN;
    res.json({ data: await service.assignRole(req.user.id, id, req.body) });
  });
  router.use('/permissions', (error, req, res, next) => {
    if (error.code === 'ER_NO_SUCH_TABLE') {
      return res.status(503).json({ message: 'Cơ sở dữ liệu chưa được cập nhật migration phân quyền 005.' });
    }
    if (!error.recordStatus) return next(error);
    res.status(error.recordStatus).json({ message: error.message });
  });
  return router;
}
