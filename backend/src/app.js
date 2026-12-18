import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { getPool } from './config/database.js';
import { academicsRouter } from './modules/academics/routes/academics.routes.js';
import { ClassroomRepository } from './modules/academics/repositories/classroom.repository.js';
import { CurrentYearService } from './modules/academics/services/current-year.service.js';
import { AccountRepository } from './modules/accounts/repositories/account.repository.js';
import { AccountService } from './modules/accounts/services/account.service.js';
import { PermissionRepository } from './modules/accounts/repositories/permission.repository.js';
import { permissionRouter } from './modules/accounts/routes/permission.routes.js';
import { PermissionService } from './modules/accounts/services/permission.service.js';
import { AttendanceRepository } from './modules/attendance/repositories/attendance.repository.js';
import { attendanceRouter } from './modules/attendance/routes/attendance.routes.js';
import { AttendanceService } from './modules/attendance/services/attendance.service.js';
import { AuditLogRepository } from './modules/audit-logs/repositories/audit-log.repository.js';
import { createAuthController } from './modules/auth/controllers/auth.controller.js';
import { createAuthRouter } from './modules/auth/routes/auth.routes.js';
import { AuthService } from './modules/auth/services/auth.service.js';
import { DashboardRepository } from './modules/dashboard/repositories/dashboard.repository.js';
import { dashboardRouter } from './modules/dashboard/routes/dashboard.routes.js';
import { DashboardService } from './modules/dashboard/services/dashboard.service.js';
import healthRoutes from './modules/health/routes/health.routes.js';
import { managementRouter } from './modules/management.routes.js';
import { NotificationRepository } from './modules/notifications/repositories/notification.repository.js';
import { NotificationService } from './modules/notifications/services/notification.service.js';
import { ReportRepository } from './modules/reports/repositories/report.repository.js';
import { ReportService } from './modules/reports/services/report.service.js';
import { EnrollmentRepository } from './modules/students/repositories/enrollment.repository.js';
import { enrollmentRouter } from './modules/students/routes/enrollment.routes.js';
import { EnrollmentService } from './modules/students/services/enrollment.service.js';
import { StudentRepository } from './modules/students/repositories/student.repository.js';
import { studentRouter } from './modules/students/routes/student.routes.js';
import { StudentService } from './modules/students/services/student.service.js';
import { teacherRouter } from './modules/teachers/routes/teacher.routes.js';

dotenv.config({ path: new URL('../.env', import.meta.url), quiet: true });

const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const app = express();

const accounts = new AccountRepository(getPool);
const permissions = new PermissionRepository(getPool);
const currentYear = new CurrentYearService(permissions);
const auth = createAuthController(new AuthService(accounts), accounts, clientOrigin, permissions, currentYear);
const classrooms = new ClassroomRepository(getPool);
const dashboard = new DashboardService(new DashboardRepository(getPool, classrooms));

app.use(cors({ origin: clientOrigin, credentials: true }));
app.use(express.json());
app.use('/api', healthRoutes);
app.use('/api/management', managementRouter({
  auth, permissions, classrooms,
  accounts: new AccountService(permissions, accounts),
  reports: new ReportService(new ReportRepository(getPool)),
  logs: new AuditLogRepository(getPool),
  currentYear,
}));
app.use('/api', createAuthRouter(auth));
app.use('/api', permissionRouter(new PermissionService(permissions), auth));
app.use('/api', academicsRouter(auth, classrooms));
app.use('/api/students', auth.requireSession, auth.requireAdmin);
app.use('/api', studentRouter(new StudentService(new StudentRepository(getPool)), auth));
app.use('/api', enrollmentRouter(new EnrollmentService(new EnrollmentRepository(getPool))));
app.use('/api', attendanceRouter(new AttendanceService(new AttendanceRepository(getPool)), auth));
app.use('/api', teacherRouter(auth));
const notifications = new NotificationService(new NotificationRepository(getPool), dashboard);
app.use('/api', dashboardRouter(auth, dashboard, notifications));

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
