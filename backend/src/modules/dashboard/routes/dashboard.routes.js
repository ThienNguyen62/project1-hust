// Trả thông tin thanh công cụ cho người đã đăng nhập và giới hạn tổng quan toàn trường cho Admin.
import { Router } from 'express';

export function dashboardRouter(auth, dashboard, notifications) {
  const router = Router();
  router.get('/dashboard/header', auth.requireSession, async (req, res) => {
    res.json({ data: await notifications.header(req.user) });
  });
  router.get('/dashboard/overview', auth.requireSession, auth.requireAdmin, async (req, res) => {
    res.json({ data: await dashboard.overview() });
  });
  return router;
}
