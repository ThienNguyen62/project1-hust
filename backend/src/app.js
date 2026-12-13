import { managementRouter } from './routes/management.routes.js';
import { ManagementService } from './services/management.service.js';
import { ReportService } from './services/report.service.js';
import { ReportRepository } from './repositories/report.repository.js';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import healthRoutes from './routes/health.routes.js';
import academicYearRoutes from './routes/academic-year.routes.js';
import { attendanceRouter, enrollmentRouter, recordRouter, studentRouter } from './routes/school-record.routes.js';
import { AttendanceRepository } from './repositories/attendance.repository.js';
import { AttendanceService } from './services/attendance.service.js';
import { SemesterRepository } from './repositories/semester.repository.js';
import { SemesterService } from './services/semester.service.js';
import { ClassroomRepository } from './repositories/classroom.repository.js';
import { ClassroomService } from './services/classroom.service.js';
import { StudentRepository } from './repositories/student.repository.js';
import { StudentService } from './services/student.service.js';
import { TeacherRepository } from './repositories/teacher.repository.js';
import { TeacherService } from './services/teacher.service.js';
import { HomeroomRepository } from './repositories/homeroom.repository.js';
import { HomeroomService } from './services/homeroom.service.js';
import { homeroomRouter } from './routes/homeroom.routes.js';
import { DashboardRepository } from './repositories/dashboard.repository.js';
import { DashboardService } from './services/dashboard.service.js';
import { EnrollmentRepository } from './repositories/enrollment.repository.js';
import { EnrollmentService } from './services/enrollment.service.js';
import { getPool } from './config/database.js';
import { AccountRepository } from './repositories/account.repository.js';
import { AuthService } from './services/auth.service.js';
import { createAuthController } from './controllers/auth.controller.js';
import { createAuthRouter } from './routes/auth.routes.js';
import { PermissionRepository } from './repositories/permission.repository.js';
import { PermissionService } from './services/permission.service.js';
import { permissionRouter } from './routes/permission.routes.js';

dotenv.config({ path: new URL('../.env', import.meta.url), quiet: true });

const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const app = express();

const accounts = new AccountRepository(getPool);
const permissions = new PermissionRepository(getPool);
const auth = createAuthController(new AuthService(accounts), accounts, clientOrigin, permissions);
const classrooms = new ClassroomRepository(getPool);
const dashboard = new DashboardService(new DashboardRepository(getPool, classrooms));

app.use(cors({ origin: clientOrigin, credentials: true }));
app.use(express.json());
app.use('/api', healthRoutes);
app.use('/api/management', managementRouter(auth, new ManagementService(permissions, accounts),
  new ReportService(new ReportRepository(getPool))));
app.use('/api', createAuthRouter(auth));
app.use('/api', permissionRouter(new PermissionService(permissions), auth));
app.use('/api/academic-years', auth.requireSession, auth.requireAdmin);
app.use('/api', academicYearRoutes);
app.use('/api', recordRouter('/academic-years/:yearId/semesters', new SemesterService(new SemesterRepository(getPool))));
app.use('/api', recordRouter('/academic-years/:yearId/classes', new ClassroomService(classrooms),
  { listFilters: ({ date }) => date }));
app.use('/api/students', auth.requireSession, auth.requireAdmin);
app.use('/api', studentRouter(new StudentService(new StudentRepository(getPool)), auth));
app.use('/api', enrollmentRouter(new EnrollmentService(new EnrollmentRepository(getPool))));
app.use('/api', attendanceRouter(new AttendanceService(new AttendanceRepository(getPool)), auth));
app.use('/api/teachers', auth.requireSession, auth.requireAdmin);
app.use('/api', recordRouter('/teachers', new TeacherService(new TeacherRepository(getPool))));
app.use('/api', homeroomRouter(new HomeroomService(new HomeroomRepository(getPool)), auth));
app.get('/api/dashboard/header', auth.requireSession, async (req, res) => {
  res.json({ data: await dashboard.header(req.user) });
});
app.get('/api/dashboard/overview', auth.requireSession, auth.requireAdmin, async (req, res) => {
  res.json({ data: await dashboard.overview() });
});

app.use((req, res) => {
  res.status(404).json({ status: 'error', message: 'Route not found' });
});

// Express identifies error middleware by its four arguments.
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  if (status === 500) console.error(err);
  res.status(status).json({
    status: 'error',
    message: status === 500 ? 'Internal server error' : 'Invalid request',
  });
});

export default app;
