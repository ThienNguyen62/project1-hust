// Ghép các API năm học, học kỳ và lớp học dành cho Admin.
import { Router } from 'express';
import { getPool } from '../../../config/database.js';
import { recordRouter } from '../../../shared/http/record.routes.js';
import academicYearRoutes from './academic-year.routes.js';
import { SemesterRepository } from '../repositories/semester.repository.js';
import { SemesterService } from '../services/semester.service.js';
import { ClassroomService } from '../services/classroom.service.js';
import { readId } from '../../../shared/validators/input.validator.js';
import { workbook } from '../../../shared/http/response.js';
import { exportClasses } from '../../excel/services/classroom-export.service.js';

export function academicsRouter(auth, classrooms) {
  const router = Router();
  router.use('/academic-years', auth.requireSession, auth.requireAdmin);
  router.use(academicYearRoutes);
  const classService = new ClassroomService(classrooms);
  router.get('/academic-years/:yearId/classes/excel', workbook(req => exportClasses(classService, readId(req.params.yearId), req.query)));
  router.get('/academic-years/:yearId/classes/:id', async (req,res) => {
    const rows = await classService.list(readId(req.params.yearId), req.query.date);
    const id = readId(req.params.id);
    res.json({data: await classrooms.detail(rows.find(row => row.id === id))});
  });
  router.use(recordRouter('/academic-years/:yearId/semesters', new SemesterService(new SemesterRepository(getPool))));
  router.use(recordRouter('/academic-years/:yearId/classes', new ClassroomService(classrooms),
    { listFilters: ({ date }) => date, actorAware: true }));
  router.use((error,req,res,next) => {
    if (!error.recordStatus) return next(error);
    res.status(error.recordStatus).json({message:error.message});
  });
  return router;
}
