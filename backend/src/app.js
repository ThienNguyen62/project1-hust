// File này cấu hình ứng dụng Express và chuyển yêu cầu API đến từng chức năng của backend.

// Nạp thư viện, hàm kết nối MySQL và các thành phần xử lý nghiệp vụ.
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

// Đọc các biến môi trường từ backend/.env.
dotenv.config({ path: new URL('../.env', import.meta.url), quiet: true });

// Xác định địa chỉ frontend được phép truy cập API qua trình duyệt và tạo ứng dụng Express.
const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const app = express();

// Kết nối bộ xử lý đăng nhập với các hàm tra cứu tài khoản, quyền và năm học hiện hành.
const accounts = new AccountRepository(getPool);
const permissions = new PermissionRepository(getPool);
const currentYear = new CurrentYearService(permissions);
const auth = createAuthController(new AuthService(accounts), accounts, clientOrigin, permissions, currentYear);

// Dùng thông tin lớp học để tổng hợp số liệu cho trang tổng quan.
const classrooms = new ClassroomRepository(getPool);
const dashboard = new DashboardService(new DashboardRepository(getPool, classrooms));

// Cho phép frontend gửi kèm cookie khi gọi API từ địa chỉ đã cấu hình.
app.use(cors({ origin: clientOrigin, credentials: true }));
// Chuyển dữ liệu JSON trong yêu cầu thành đối tượng JavaScript ở req.body.
app.use(express.json());
// Đăng ký đường dẫn /api/health để kiểm tra máy chủ có phản hồi hay không.
app.use('/api', healthRoutes);
// Gom các API tài khoản, báo cáo, nhật ký và năm học hiện hành dưới /api/management.
app.use('/api/management', managementRouter({
  auth, permissions, classrooms,
  accounts: new AccountService(permissions, accounts),
  reports: new ReportService(new ReportRepository(getPool)),
  logs: new AuditLogRepository(getPool),
  currentYear,
}));

// Đăng ký các API đăng nhập, quản lý quyền, năm học, học kỳ và lớp học.
app.use('/api', createAuthRouter(auth));
app.use('/api', permissionRouter(new PermissionService(permissions), auth));
app.use('/api', academicsRouter(auth, classrooms));
// Kiểm tra phiên và quyền Admin trước khi xử lý các yêu cầu bắt đầu bằng /api/students.
app.use('/api/students', auth.requireSession, auth.requireAdmin);
app.use('/api', studentRouter(new StudentService(new StudentRepository(getPool)), auth));
app.use('/api', enrollmentRouter(new EnrollmentService(new EnrollmentRepository(getPool))));
// Đăng ký các API điểm danh và quản lý giáo viên.
app.use('/api', attendanceRouter(new AttendanceService(new AttendanceRepository(getPool)), auth));
app.use('/api', teacherRouter(auth));
// Kết nối thông báo với dữ liệu tổng quan và đăng ký các API của Dashboard.
const notifications = new NotificationService(new NotificationRepository(getPool), dashboard);
app.use('/api', dashboardRouter(auth, dashboard, notifications));

// Trả về lỗi 404 khi yêu cầu chưa được đường dẫn nào ở trên xử lý.
app.use((req, res) => {
  res.status(404).json({ status: 'error', message: 'Route not found' });
});

// Express identifies error middleware by its four arguments.
// Xử lý lỗi chung: giữ mã lỗi 4xx và ghi chi tiết lỗi máy chủ vào console.
app.use((err, req, res, next) => {
  // Nếu đã bắt đầu gửi phản hồi, chuyển lỗi cho Express xử lý tiếp.
  if (res.headersSent) return next(err);
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  if (status === 500) console.error(err);
  res.status(status).json({
    status: 'error',
    message: status === 500 ? 'Internal server error' : 'Invalid request',
  });
});

// Cho phép server.js dùng ứng dụng đã cấu hình để mở cổng nhận yêu cầu.
export default app;
