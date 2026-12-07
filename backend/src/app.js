import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import healthRoutes from './routes/health.routes.js';
import academicYearRoutes from './routes/academic-year.routes.js';
import { recordRouter } from './routes/school-record.routes.js';
import { SemesterRepository } from './repositories/semester.repository.js';
import { SemesterService } from './services/semester.service.js';
import { ClassroomRepository } from './repositories/classroom.repository.js';
import { ClassroomService } from './services/classroom.service.js';
import { StudentRepository } from './repositories/student.repository.js';
import { StudentService } from './services/student.service.js';
import { EnrollmentRepository } from './repositories/enrollment.repository.js';
import { EnrollmentService } from './services/enrollment.service.js';
import { getPool } from './config/database.js';
import { AccountRepository } from './repositories/account.repository.js';
import { AuthService } from './services/auth.service.js';
import { createAuthController } from './controllers/auth.controller.js';
import { createAuthRouter } from './routes/auth.routes.js';

dotenv.config({ path: new URL('../.env', import.meta.url), quiet: true });

const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const app = express();

const accounts = new AccountRepository(getPool);
const auth = createAuthController(new AuthService(accounts), accounts, clientOrigin);

app.use(cors({ origin: clientOrigin, credentials: true }));
app.use(express.json());
app.use('/api', healthRoutes);
app.use('/api', createAuthRouter(auth));
app.use('/api/academic-years', auth.requireSession, auth.requireAdmin);
app.use('/api', academicYearRoutes);
app.use('/api', recordRouter('/academic-years/:yearId/semesters', new SemesterService(new SemesterRepository(getPool))));
app.use('/api', recordRouter('/academic-years/:yearId/classes', new ClassroomService(new ClassroomRepository(getPool))));
app.use('/api/students', auth.requireSession, auth.requireAdmin);
app.use('/api', recordRouter('/students', new StudentService(new StudentRepository(getPool))));
app.use('/api', recordRouter('/students/:studentId/enrollments',
  new EnrollmentService(new EnrollmentRepository(getPool)), { createOnly: true }));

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
