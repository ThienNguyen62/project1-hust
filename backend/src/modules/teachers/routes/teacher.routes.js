// Giới hạn quản lý hồ sơ giáo viên cho Admin và gắn các API phân công chủ nhiệm.
import { Router } from 'express';
import { getPool } from '../../../config/database.js';
import { recordRouter } from '../../../shared/http/record.routes.js';
import { TeacherRepository } from '../repositories/teacher.repository.js';
import { TeacherService } from '../services/teacher.service.js';
import { HomeroomRepository } from '../repositories/homeroom.repository.js';
import { HomeroomService } from '../services/homeroom.service.js';
import { homeroomRouter } from './homeroom.routes.js';

export function teacherRouter(auth) {
  const router = Router();
  router.use('/teachers', auth.requireSession, auth.requireAdmin);
  router.use(recordRouter('/teachers', new TeacherService(new TeacherRepository(getPool))));
  router.use(homeroomRouter(new HomeroomService(new HomeroomRepository(getPool)), auth));
  return router;
}
