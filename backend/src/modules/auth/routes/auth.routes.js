// Khai báo các API đăng nhập, đăng xuất và lấy thông tin người đang đăng nhập.
import { Router } from 'express';

export function createAuthRouter(controller) {
  const router = Router();
  router.use('/auth', (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });
  router.post('/auth/login', controller.checkOrigin, controller.login);
  router.get('/auth/me', controller.requireSession, (req, res) => res.json({ data: req.user }));
  router.post('/auth/logout', controller.checkOrigin, controller.logout);
  return router;
}
