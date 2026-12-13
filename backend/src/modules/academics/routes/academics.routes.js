// Ghép các API năm học, học kỳ và lớp học dành cho Admin.
import { Router } from 'express';
import { getPool } from '../../../config/database.js';
import { recordRouter } from '../../../shared/http/record.routes.js';
import academicYearRoutes from './academic-year.routes.js';
import { SemesterRepository } from '../repositories/semester.repository.js';
import { SemesterService } from '../services/semester.service.js';
import { ClassroomService } from '../services/classroom.service.js';

export function academicsRouter(auth, classrooms) {
  const router = Router();
  router.use('/academic-years', auth.requireSession, auth.requireAdmin);
  router.use(academicYearRoutes);
  router.use(recordRouter('/academic-years/:yearId/semesters', new SemesterService(new SemesterRepository(getPool))));
  router.use(recordRouter('/academic-years/:yearId/classes', new ClassroomService(classrooms),
    { listFilters: ({ date }) => date }));
  return router;
}
