# Đối chiếu các sơ đồ lớp với mã nguồn

Xem [chữ ký và dòng khai báo](../4.4-class-design/source-mapping.md) và [đường dẫn API theo nhóm](../4.3-package-design/source-mapping.md). Các lớp dùng lại giữ cùng tên ở mọi hình. Các đường ẩn chỉ điều chỉnh vị trí.

## 4.5.1 Tổng quan kiến trúc hệ thống (UC01–UC11)

[PlantUML](plantuml/4.5.1-overview.puml) · [SVG](svg/4.5.1-overview.svg) · [PNG](png/4.5.1-overview.png)

| Thành phần | Loại | Khai báo |
|---|---|---|
| `AccountRepository` | repository | [backend/src/modules/accounts/repositories/account.repository.js#L3](../../../backend/src/modules/accounts/repositories/account.repository.js#L3) |
| `PermissionRepository` | repository | [backend/src/modules/accounts/repositories/permission.repository.js#L4](../../../backend/src/modules/accounts/repositories/permission.repository.js#L4) |
| `AccountService` | service | [backend/src/modules/accounts/services/account.service.js#L17](../../../backend/src/modules/accounts/services/account.service.js#L17) |
| `PermissionService` | service | [backend/src/modules/accounts/services/permission.service.js#L18](../../../backend/src/modules/accounts/services/permission.service.js#L18) |
| `AuthService` | service | [backend/src/modules/auth/services/auth.service.js#L17](../../../backend/src/modules/auth/services/auth.service.js#L17) |
| `AcademicYearRepository` | repository | [backend/src/modules/academics/repositories/academic-year.repository.js#L5](../../../backend/src/modules/academics/repositories/academic-year.repository.js#L5) |
| `ClassroomRepository` | repository | [backend/src/modules/academics/repositories/classroom.repository.js#L6](../../../backend/src/modules/academics/repositories/classroom.repository.js#L6) |
| `SemesterRepository` | repository | [backend/src/modules/academics/repositories/semester.repository.js#L5](../../../backend/src/modules/academics/repositories/semester.repository.js#L5) |
| `AcademicYearService` | service | [backend/src/modules/academics/services/academic-year.service.js#L4](../../../backend/src/modules/academics/services/academic-year.service.js#L4) |
| `ClassroomService` | service | [backend/src/modules/academics/services/classroom.service.js#L7](../../../backend/src/modules/academics/services/classroom.service.js#L7) |
| `CurrentYearService` | service | [backend/src/modules/academics/services/current-year.service.js#L13](../../../backend/src/modules/academics/services/current-year.service.js#L13) |
| `SemesterService` | service | [backend/src/modules/academics/services/semester.service.js#L5](../../../backend/src/modules/academics/services/semester.service.js#L5) |
| `EnrollmentRepository` | repository | [backend/src/modules/students/repositories/enrollment.repository.js#L2](../../../backend/src/modules/students/repositories/enrollment.repository.js#L2) |
| `StudentRepository` | repository | [backend/src/modules/students/repositories/student.repository.js#L3](../../../backend/src/modules/students/repositories/student.repository.js#L3) |
| `EnrollmentService` | service | [backend/src/modules/students/services/enrollment.service.js#L5](../../../backend/src/modules/students/services/enrollment.service.js#L5) |
| `StudentService` | service | [backend/src/modules/students/services/student.service.js#L8](../../../backend/src/modules/students/services/student.service.js#L8) |
| `HomeroomRepository` | repository | [backend/src/modules/teachers/repositories/homeroom.repository.js#L2](../../../backend/src/modules/teachers/repositories/homeroom.repository.js#L2) |
| `TeacherRepository` | repository | [backend/src/modules/teachers/repositories/teacher.repository.js#L8](../../../backend/src/modules/teachers/repositories/teacher.repository.js#L8) |
| `HomeroomService` | service | [backend/src/modules/teachers/services/homeroom.service.js#L7](../../../backend/src/modules/teachers/services/homeroom.service.js#L7) |
| `TeacherService` | service | [backend/src/modules/teachers/services/teacher.service.js#L12](../../../backend/src/modules/teachers/services/teacher.service.js#L12) |
| `attendance.controller.js` | module | [backend/src/modules/attendance/controllers/attendance.controller.js#L4](../../../backend/src/modules/attendance/controllers/attendance.controller.js#L4) |
| `AttendanceRepository` | repository | [backend/src/modules/attendance/repositories/attendance.repository.js#L2](../../../backend/src/modules/attendance/repositories/attendance.repository.js#L2) |
| `AttendanceService` | service | [backend/src/modules/attendance/services/attendance.service.js#L21](../../../backend/src/modules/attendance/services/attendance.service.js#L21) |
| `DashboardRepository` | repository | [backend/src/modules/dashboard/repositories/dashboard.repository.js#L10](../../../backend/src/modules/dashboard/repositories/dashboard.repository.js#L10) |
| `DashboardService` | service | [backend/src/modules/dashboard/services/dashboard.service.js#L14](../../../backend/src/modules/dashboard/services/dashboard.service.js#L14) |
| `NotificationRepository` | repository | [backend/src/modules/notifications/repositories/notification.repository.js#L2](../../../backend/src/modules/notifications/repositories/notification.repository.js#L2) |
| `NotificationService` | service | [backend/src/modules/notifications/services/notification.service.js#L4](../../../backend/src/modules/notifications/services/notification.service.js#L4) |
| `ReportRepository` | repository | [backend/src/modules/reports/repositories/report.repository.js#L2](../../../backend/src/modules/reports/repositories/report.repository.js#L2) |
| `ReportService` | service | [backend/src/modules/reports/services/report.service.js#L24](../../../backend/src/modules/reports/services/report.service.js#L24) |
| `AuditLogRepository` | repository | [backend/src/modules/audit-logs/repositories/audit-log.repository.js#L2](../../../backend/src/modules/audit-logs/repositories/audit-log.repository.js#L2) |
| `audit-log.routes.js` | module | [backend/src/modules/audit-logs/routes/audit-log.routes.js#L6](../../../backend/src/modules/audit-logs/routes/audit-log.routes.js#L6) |
| `import.service.js` | module | [backend/src/modules/excel/services/import.service.js#L23](../../../backend/src/modules/excel/services/import.service.js#L23) |

| Bên sử dụng | Đích | Quan hệ | Căn cứ |
|---|---|---|---|
| `AccountService` | `PermissionRepository` | Liên kết | this.repo = repo (L19) |
| `AccountService` | `AuthService` | Liên kết | this.auth = new AuthService(accounts) (L20) |
| `PermissionService` | `PermissionRepository` | Liên kết | this.repository = repository (L20) |
| `AuthService` | `AccountRepository` | Liên kết | this.accountRepository = accountRepository (L19) |
| `AcademicYearRepository` | `PermissionRepository` | Liên kết | this.admin = new PermissionRepository(getPool) (L7) |
| `AcademicYearRepository` | `CurrentYearService` | Liên kết | this.current = new CurrentYearService(this.admin) (L8) |
| `ClassroomRepository` | `PermissionRepository` | Liên kết | this.admin = new PermissionRepository(getPool) (L9) |
| `AcademicYearService` | `AcademicYearRepository` | Liên kết | this.repository = repository (L6) |
| `ClassroomService` | `ClassroomRepository` | Liên kết | this.repository = repository (L9) |
| `CurrentYearService` | `PermissionRepository` | Liên kết | this.repo = permissions (L14) |
| `SemesterService` | `SemesterRepository` | Liên kết | this.repository = repository (L7) |
| `EnrollmentService` | `EnrollmentRepository` | Liên kết | this.repository = repository (L7) |
| `StudentService` | `StudentRepository` | Liên kết | this.repository = repository (L10) |
| `HomeroomService` | `HomeroomRepository` | Liên kết | this.repository = repository (L9) |
| `TeacherService` | `TeacherRepository` | Liên kết | this.repository = repository (L14) |
| `attendance.controller.js` | `AttendanceService` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `AttendanceService` | `AttendanceRepository` | Liên kết | this.repository = repository (L23) |
| `DashboardRepository` | `ClassroomRepository` | Liên kết | this.classrooms = classrooms (L13) |
| `DashboardService` | `DashboardRepository` | Liên kết | this.repository = repository (L16) |
| `NotificationService` | `NotificationRepository` | Liên kết | this.repository = repository (L6) |
| `NotificationService` | `DashboardService` | Liên kết | this.dashboard = dashboard (L7) |
| `ReportService` | `ReportRepository` | Liên kết | this.repository = repository (L25) |
| `audit-log.routes.js` | `AuditLogRepository` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `import.service.js` | `StudentService` | Phụ thuộc | import StudentService (L4) |
| `import.service.js` | `TeacherService` | Phụ thuộc | import TeacherService (L5) |
| `import.service.js` | `PermissionRepository` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |

## 4.5.2 Xác thực, tài khoản và phân quyền (UC01, UC02)

[PlantUML](plantuml/4.5.2-auth-authorization.puml) · [SVG](svg/4.5.2-auth-authorization.svg) · [PNG](png/4.5.2-auth-authorization.png)

| Thành phần | Loại | Khai báo |
|---|---|---|
| `auth.js` | module | [frontend/src/api/auth.js#L23](../../../frontend/src/api/auth.js#L23) |
| `auth.routes.js` | module | [backend/src/modules/auth/routes/auth.routes.js#L4](../../../backend/src/modules/auth/routes/auth.routes.js#L4) |
| `auth.controller.js` | module | [backend/src/modules/auth/controllers/auth.controller.js#L9](../../../backend/src/modules/auth/controllers/auth.controller.js#L9) |
| `session.service.js` | module | [backend/src/modules/auth/services/session.service.js#L5](../../../backend/src/modules/auth/services/session.service.js#L5) |
| `AuthService` | service | [backend/src/modules/auth/services/auth.service.js#L17](../../../backend/src/modules/auth/services/auth.service.js#L17) |
| `AccountRepository` | repository | [backend/src/modules/accounts/repositories/account.repository.js#L3](../../../backend/src/modules/accounts/repositories/account.repository.js#L3) |
| `account.routes.js` | module | [backend/src/modules/accounts/routes/account.routes.js#L6](../../../backend/src/modules/accounts/routes/account.routes.js#L6) |
| `AccountService` | service | [backend/src/modules/accounts/services/account.service.js#L17](../../../backend/src/modules/accounts/services/account.service.js#L17) |
| `permission.routes.js` | module | [backend/src/modules/accounts/routes/permission.routes.js#L4](../../../backend/src/modules/accounts/routes/permission.routes.js#L4) |
| `PermissionService` | service | [backend/src/modules/accounts/services/permission.service.js#L18](../../../backend/src/modules/accounts/services/permission.service.js#L18) |
| `PermissionRepository` | repository | [backend/src/modules/accounts/repositories/permission.repository.js#L4](../../../backend/src/modules/accounts/repositories/permission.repository.js#L4) |
| `database.js` | module | [backend/src/config/database.js#L7](../../../backend/src/config/database.js#L7) |

| Bên sử dụng | Đích | Quan hệ | Căn cứ |
|---|---|---|---|
| `auth.js` | `auth.routes.js` | Phụ thuộc | HTTP hoặc tham chiếu giao diện |
| `auth.routes.js` | `auth.controller.js` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `auth.controller.js` | `session.service.js` | Phụ thuộc | import endSession (L2) |
| `auth.controller.js` | `AuthService` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `auth.controller.js` | `AccountRepository` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `auth.controller.js` | `PermissionRepository` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `session.service.js` | `database.js` | Phụ thuộc | import getPool (L3) |
| `AuthService` | `AccountRepository` | Liên kết | this.accountRepository = accountRepository (L19) |
| `AccountRepository` | `database.js` | Phụ thuộc | this.getPool = getPool (L5) |
| `account.routes.js` | `AccountService` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `account.routes.js` | `auth.controller.js` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `AccountService` | `PermissionRepository` | Liên kết | this.repo = repo (L19) |
| `AccountService` | `AuthService` | Liên kết | this.auth = new AuthService(accounts) (L20) |
| `AccountService` | `session.service.js` | Phụ thuộc | import revokeAll (L4) |
| `permission.routes.js` | `PermissionService` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `permission.routes.js` | `auth.controller.js` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `PermissionService` | `PermissionRepository` | Liên kết | this.repository = repository (L20) |
| `PermissionRepository` | `database.js` | Phụ thuộc | this.getPool = getPool (L6) |

## 4.5.3 Quản lý năm học, học kỳ và lớp học (UC03)

[PlantUML](plantuml/4.5.3-school-management.puml) · [SVG](svg/4.5.3-school-management.svg) · [PNG](png/4.5.3-school-management.png)

| Thành phần | Loại | Khai báo |
|---|---|---|
| `academic-years.js` | module | [frontend/src/api/academic-years.js#L20](../../../frontend/src/api/academic-years.js#L20) |
| `academics.routes.js` | module | [backend/src/modules/academics/routes/academics.routes.js#L13](../../../backend/src/modules/academics/routes/academics.routes.js#L13) |
| `academic-year.routes.js` | module | [backend/src/modules/academics/routes/academic-year.routes.js#L11](../../../backend/src/modules/academics/routes/academic-year.routes.js#L11) |
| `academic-year.controller.js` | module | [backend/src/modules/academics/controllers/academic-year.controller.js#L2](../../../backend/src/modules/academics/controllers/academic-year.controller.js#L2) |
| `AcademicYearService` | service | [backend/src/modules/academics/services/academic-year.service.js#L4](../../../backend/src/modules/academics/services/academic-year.service.js#L4) |
| `AcademicYearRepository` | repository | [backend/src/modules/academics/repositories/academic-year.repository.js#L5](../../../backend/src/modules/academics/repositories/academic-year.repository.js#L5) |
| `current-year.routes.js` | module | [backend/src/modules/academics/routes/current-year.routes.js#L6](../../../backend/src/modules/academics/routes/current-year.routes.js#L6) |
| `CurrentYearService` | service | [backend/src/modules/academics/services/current-year.service.js#L13](../../../backend/src/modules/academics/services/current-year.service.js#L13) |
| `PermissionRepository` | repository | [backend/src/modules/accounts/repositories/permission.repository.js#L4](../../../backend/src/modules/accounts/repositories/permission.repository.js#L4) |
| `SemesterService` | service | [backend/src/modules/academics/services/semester.service.js#L5](../../../backend/src/modules/academics/services/semester.service.js#L5) |
| `SemesterRepository` | repository | [backend/src/modules/academics/repositories/semester.repository.js#L5](../../../backend/src/modules/academics/repositories/semester.repository.js#L5) |
| `ClassroomService` | service | [backend/src/modules/academics/services/classroom.service.js#L7](../../../backend/src/modules/academics/services/classroom.service.js#L7) |
| `ClassroomRepository` | repository | [backend/src/modules/academics/repositories/classroom.repository.js#L6](../../../backend/src/modules/academics/repositories/classroom.repository.js#L6) |

| Bên sử dụng | Đích | Quan hệ | Căn cứ |
|---|---|---|---|
| `academic-years.js` | `academic-year.routes.js` | Phụ thuộc | HTTP hoặc tham chiếu giao diện |
| `academics.routes.js` | `academic-year.routes.js` | Phụ thuộc | import academicYearRoutes (L5) |
| `academics.routes.js` | `SemesterService` | Phụ thuộc | import SemesterService (L7) |
| `academics.routes.js` | `ClassroomService` | Phụ thuộc | import ClassroomService (L8) |
| `academics.routes.js` | `ClassroomRepository` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `academic-year.routes.js` | `academic-year.controller.js` | Phụ thuộc | import createAcademicYearController (L4) |
| `academic-year.controller.js` | `AcademicYearService` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `AcademicYearService` | `AcademicYearRepository` | Liên kết | this.repository = repository (L6) |
| `AcademicYearRepository` | `PermissionRepository` | Liên kết | this.admin = new PermissionRepository(getPool) (L7) |
| `AcademicYearRepository` | `CurrentYearService` | Liên kết | this.current = new CurrentYearService(this.admin) (L8) |
| `current-year.routes.js` | `CurrentYearService` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `CurrentYearService` | `PermissionRepository` | Liên kết | this.repo = permissions (L14) |
| `SemesterService` | `SemesterRepository` | Liên kết | this.repository = repository (L7) |
| `ClassroomService` | `ClassroomRepository` | Liên kết | this.repository = repository (L9) |
| `ClassroomRepository` | `PermissionRepository` | Liên kết | this.admin = new PermissionRepository(getPool) (L9) |

## 4.5.4 Quản lý học sinh và xếp lớp (UC04, UC05)

[PlantUML](plantuml/4.5.4-students.puml) · [SVG](svg/4.5.4-students.svg) · [PNG](png/4.5.4-students.png)

| Thành phần | Loại | Khai báo |
|---|---|---|
| `school-records.js` | module | [frontend/src/api/school-records.js#L3](../../../frontend/src/api/school-records.js#L3) |
| `student.routes.js` | module | [backend/src/modules/students/routes/student.routes.js#L14](../../../backend/src/modules/students/routes/student.routes.js#L14) |
| `enrollment.routes.js` | module | [backend/src/modules/students/routes/enrollment.routes.js#L6](../../../backend/src/modules/students/routes/enrollment.routes.js#L6) |
| `StudentService` | service | [backend/src/modules/students/services/student.service.js#L8](../../../backend/src/modules/students/services/student.service.js#L8) |
| `EnrollmentService` | service | [backend/src/modules/students/services/enrollment.service.js#L5](../../../backend/src/modules/students/services/enrollment.service.js#L5) |
| `StudentRepository` | repository | [backend/src/modules/students/repositories/student.repository.js#L3](../../../backend/src/modules/students/repositories/student.repository.js#L3) |
| `EnrollmentRepository` | repository | [backend/src/modules/students/repositories/enrollment.repository.js#L2](../../../backend/src/modules/students/repositories/enrollment.repository.js#L2) |
| `date.validator.js` | module | [backend/src/shared/validators/date.validator.js#L2](../../../backend/src/shared/validators/date.validator.js#L2) |
| `database.js` | module | [backend/src/config/database.js#L7](../../../backend/src/config/database.js#L7) |

| Bên sử dụng | Đích | Quan hệ | Căn cứ |
|---|---|---|---|
| `school-records.js` | `student.routes.js` | Phụ thuộc | HTTP hoặc tham chiếu giao diện |
| `school-records.js` | `enrollment.routes.js` | Phụ thuộc | HTTP hoặc tham chiếu giao diện |
| `student.routes.js` | `StudentService` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `enrollment.routes.js` | `EnrollmentService` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `StudentService` | `StudentRepository` | Liên kết | this.repository = repository (L10) |
| `StudentService` | `date.validator.js` | Phụ thuộc | import isValidDate (L2) |
| `EnrollmentService` | `EnrollmentRepository` | Liên kết | this.repository = repository (L7) |
| `EnrollmentService` | `date.validator.js` | Phụ thuộc | import isValidDate (L2) |
| `StudentRepository` | `database.js` | Phụ thuộc | this.getPool = getPool (L5) |
| `EnrollmentRepository` | `database.js` | Phụ thuộc | this.getPool = getPool (L4) |

## 4.5.5 Quản lý giáo viên và phân công chủ nhiệm (UC06, UC07)

[PlantUML](plantuml/4.5.5-teachers.puml) · [SVG](svg/4.5.5-teachers.svg) · [PNG](png/4.5.5-teachers.png)

| Thành phần | Loại | Khai báo |
|---|---|---|
| `school-records.js` | module | [frontend/src/api/school-records.js#L3](../../../frontend/src/api/school-records.js#L3) |
| `teacher.routes.js` | module | [backend/src/modules/teachers/routes/teacher.routes.js#L11](../../../backend/src/modules/teachers/routes/teacher.routes.js#L11) |
| `homeroom.routes.js` | module | [backend/src/modules/teachers/routes/homeroom.routes.js#L4](../../../backend/src/modules/teachers/routes/homeroom.routes.js#L4) |
| `TeacherService` | service | [backend/src/modules/teachers/services/teacher.service.js#L12](../../../backend/src/modules/teachers/services/teacher.service.js#L12) |
| `TeacherRepository` | repository | [backend/src/modules/teachers/repositories/teacher.repository.js#L8](../../../backend/src/modules/teachers/repositories/teacher.repository.js#L8) |
| `HomeroomService` | service | [backend/src/modules/teachers/services/homeroom.service.js#L7](../../../backend/src/modules/teachers/services/homeroom.service.js#L7) |
| `HomeroomRepository` | repository | [backend/src/modules/teachers/repositories/homeroom.repository.js#L2](../../../backend/src/modules/teachers/repositories/homeroom.repository.js#L2) |
| `management.js` | module | [frontend/src/api/management.js#L3](../../../frontend/src/api/management.js#L3) |
| `management.routes.js` | module | [backend/src/modules/management.routes.js#L11](../../../backend/src/modules/management.routes.js#L11) |
| `export.service.js` | module | [backend/src/modules/excel/services/export.service.js#L6](../../../backend/src/modules/excel/services/export.service.js#L6) |
| `ClassroomRepository` | repository | [backend/src/modules/academics/repositories/classroom.repository.js#L6](../../../backend/src/modules/academics/repositories/classroom.repository.js#L6) |
| `database.js` | module | [backend/src/config/database.js#L7](../../../backend/src/config/database.js#L7) |

| Bên sử dụng | Đích | Quan hệ | Căn cứ |
|---|---|---|---|
| `school-records.js` | `teacher.routes.js` | Phụ thuộc | HTTP hoặc tham chiếu giao diện |
| `teacher.routes.js` | `TeacherService` | Phụ thuộc | import TeacherService (L6) |
| `teacher.routes.js` | `HomeroomService` | Phụ thuộc | import HomeroomService (L8) |
| `teacher.routes.js` | `homeroom.routes.js` | Phụ thuộc | import homeroomRouter (L9) |
| `homeroom.routes.js` | `HomeroomService` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `TeacherService` | `TeacherRepository` | Liên kết | this.repository = repository (L14) |
| `TeacherRepository` | `database.js` | Phụ thuộc | this.getPool = getPool (L10) |
| `HomeroomService` | `HomeroomRepository` | Liên kết | this.repository = repository (L9) |
| `HomeroomRepository` | `database.js` | Phụ thuộc | this.getPool = getPool (L4) |
| `management.js` | `management.routes.js` | Phụ thuộc | HTTP hoặc tham chiếu giao diện |
| `management.routes.js` | `export.service.js` | Phụ thuộc | import exportHomeroom (L3) |
| `management.routes.js` | `ClassroomRepository` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `export.service.js` | `ClassroomRepository` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `ClassroomRepository` | `database.js` | Phụ thuộc | this.getPool = getPool (L8) |

## 4.5.6 Quản lý điểm danh (UC08)

[PlantUML](plantuml/4.5.6-attendance.puml) · [SVG](svg/4.5.6-attendance.svg) · [PNG](png/4.5.6-attendance.png)

| Thành phần | Loại | Khai báo |
|---|---|---|
| `school-records.js` | module | [frontend/src/api/school-records.js#L3](../../../frontend/src/api/school-records.js#L3) |
| `attendance.routes.js` | module | [backend/src/modules/attendance/routes/attendance.routes.js#L5](../../../backend/src/modules/attendance/routes/attendance.routes.js#L5) |
| `auth.controller.js` | module | [backend/src/modules/auth/controllers/auth.controller.js#L9](../../../backend/src/modules/auth/controllers/auth.controller.js#L9) |
| `attendance.controller.js` | module | [backend/src/modules/attendance/controllers/attendance.controller.js#L4](../../../backend/src/modules/attendance/controllers/attendance.controller.js#L4) |
| `input.validator.js` | module | [backend/src/shared/validators/input.validator.js#L4](../../../backend/src/shared/validators/input.validator.js#L4) |
| `AttendanceService` | service | [backend/src/modules/attendance/services/attendance.service.js#L21](../../../backend/src/modules/attendance/services/attendance.service.js#L21) |
| `date.validator.js` | module | [backend/src/shared/validators/date.validator.js#L2](../../../backend/src/shared/validators/date.validator.js#L2) |
| `record-error.js` | module | [backend/src/shared/errors/record-error.js#L1](../../../backend/src/shared/errors/record-error.js#L1) |
| `AttendanceRepository` | repository | [backend/src/modules/attendance/repositories/attendance.repository.js#L2](../../../backend/src/modules/attendance/repositories/attendance.repository.js#L2) |
| `database.js` | module | [backend/src/config/database.js#L7](../../../backend/src/config/database.js#L7) |

| Bên sử dụng | Đích | Quan hệ | Căn cứ |
|---|---|---|---|
| `school-records.js` | `attendance.routes.js` | Phụ thuộc | HTTP hoặc tham chiếu giao diện |
| `attendance.routes.js` | `attendance.controller.js` | Phụ thuộc | import createAttendanceController (L3) |
| `attendance.routes.js` | `auth.controller.js` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `attendance.controller.js` | `input.validator.js` | Phụ thuộc | import readId (L2) |
| `attendance.controller.js` | `AttendanceService` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `input.validator.js` | `record-error.js` | Phụ thuộc | import recordError (L2) |
| `AttendanceService` | `AttendanceRepository` | Liên kết | this.repository = repository (L23) |
| `AttendanceService` | `date.validator.js` | Phụ thuộc | import isValidDate (L2) |
| `AttendanceService` | `record-error.js` | Phụ thuộc | import recordError (L3) |
| `AttendanceRepository` | `database.js` | Phụ thuộc | this.getPool = getPool (L4) |

## 4.5.7 Theo dõi tổng quan, thống kê và báo cáo (UC09)

[PlantUML](plantuml/4.5.7-reports.puml) · [SVG](svg/4.5.7-reports.svg) · [PNG](png/4.5.7-reports.png)

| Thành phần | Loại | Khai báo |
|---|---|---|
| `school-records.js` | module | [frontend/src/api/school-records.js#L3](../../../frontend/src/api/school-records.js#L3) |
| `management.js` | module | [frontend/src/api/management.js#L3](../../../frontend/src/api/management.js#L3) |
| `management.routes.js` | module | [backend/src/modules/management.routes.js#L11](../../../backend/src/modules/management.routes.js#L11) |
| `dashboard.routes.js` | module | [backend/src/modules/dashboard/routes/dashboard.routes.js#L4](../../../backend/src/modules/dashboard/routes/dashboard.routes.js#L4) |
| `DashboardService` | service | [backend/src/modules/dashboard/services/dashboard.service.js#L14](../../../backend/src/modules/dashboard/services/dashboard.service.js#L14) |
| `DashboardRepository` | repository | [backend/src/modules/dashboard/repositories/dashboard.repository.js#L10](../../../backend/src/modules/dashboard/repositories/dashboard.repository.js#L10) |
| `ClassroomRepository` | repository | [backend/src/modules/academics/repositories/classroom.repository.js#L6](../../../backend/src/modules/academics/repositories/classroom.repository.js#L6) |
| `NotificationService` | service | [backend/src/modules/notifications/services/notification.service.js#L4](../../../backend/src/modules/notifications/services/notification.service.js#L4) |
| `NotificationRepository` | repository | [backend/src/modules/notifications/repositories/notification.repository.js#L2](../../../backend/src/modules/notifications/repositories/notification.repository.js#L2) |
| `report.routes.js` | module | [backend/src/modules/reports/routes/report.routes.js#L6](../../../backend/src/modules/reports/routes/report.routes.js#L6) |
| `ReportService` | service | [backend/src/modules/reports/services/report.service.js#L24](../../../backend/src/modules/reports/services/report.service.js#L24) |
| `ReportRepository` | repository | [backend/src/modules/reports/repositories/report.repository.js#L2](../../../backend/src/modules/reports/repositories/report.repository.js#L2) |
| `export.service.js` | module | [backend/src/modules/excel/services/export.service.js#L6](../../../backend/src/modules/excel/services/export.service.js#L6) |
| `database.js` | module | [backend/src/config/database.js#L7](../../../backend/src/config/database.js#L7) |

| Bên sử dụng | Đích | Quan hệ | Căn cứ |
|---|---|---|---|
| `school-records.js` | `dashboard.routes.js` | Phụ thuộc | HTTP hoặc tham chiếu giao diện |
| `management.js` | `management.routes.js` | Phụ thuộc | HTTP hoặc tham chiếu giao diện |
| `management.routes.js` | `export.service.js` | Phụ thuộc | import exportHomeroom (L3) |
| `management.routes.js` | `report.routes.js` | Phụ thuộc | import reportRouter (L6) |
| `dashboard.routes.js` | `DashboardService` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `dashboard.routes.js` | `NotificationService` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `DashboardService` | `DashboardRepository` | Liên kết | this.repository = repository (L16) |
| `DashboardRepository` | `database.js` | Phụ thuộc | this.getPool = getPool (L12) |
| `DashboardRepository` | `ClassroomRepository` | Liên kết | this.classrooms = classrooms (L13) |
| `ClassroomRepository` | `database.js` | Phụ thuộc | this.getPool = getPool (L8) |
| `NotificationService` | `NotificationRepository` | Liên kết | this.repository = repository (L6) |
| `NotificationService` | `DashboardService` | Liên kết | this.dashboard = dashboard (L7) |
| `NotificationRepository` | `database.js` | Phụ thuộc | this.getPool = getPool (L3) |
| `report.routes.js` | `export.service.js` | Phụ thuộc | import exportReport (L4) |
| `report.routes.js` | `ReportService` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `ReportService` | `ReportRepository` | Liên kết | this.repository = repository (L25) |
| `ReportRepository` | `database.js` | Phụ thuộc | this.pool = pool (L3) |

## 4.5.8 Nhật ký thao tác và nhập dữ liệu (UC10, UC11)

[PlantUML](plantuml/4.5.8-utilities.puml) · [SVG](svg/4.5.8-utilities.svg) · [PNG](png/4.5.8-utilities.png)

| Thành phần | Loại | Khai báo |
|---|---|---|
| `management.js` | module | [frontend/src/api/management.js#L3](../../../frontend/src/api/management.js#L3) |
| `management.routes.js` | module | [backend/src/modules/management.routes.js#L11](../../../backend/src/modules/management.routes.js#L11) |
| `auth.controller.js` | module | [backend/src/modules/auth/controllers/auth.controller.js#L9](../../../backend/src/modules/auth/controllers/auth.controller.js#L9) |
| `audit-log.routes.js` | module | [backend/src/modules/audit-logs/routes/audit-log.routes.js#L6](../../../backend/src/modules/audit-logs/routes/audit-log.routes.js#L6) |
| `AuditLogRepository` | repository | [backend/src/modules/audit-logs/repositories/audit-log.repository.js#L2](../../../backend/src/modules/audit-logs/repositories/audit-log.repository.js#L2) |
| `import.routes.js` | module | [backend/src/modules/excel/routes/import.routes.js#L6](../../../backend/src/modules/excel/routes/import.routes.js#L6) |
| `import.service.js` | module | [backend/src/modules/excel/services/import.service.js#L23](../../../backend/src/modules/excel/services/import.service.js#L23) |
| `StudentService` | service | [backend/src/modules/students/services/student.service.js#L8](../../../backend/src/modules/students/services/student.service.js#L8) |
| `TeacherService` | service | [backend/src/modules/teachers/services/teacher.service.js#L12](../../../backend/src/modules/teachers/services/teacher.service.js#L12) |
| `PermissionRepository` | repository | [backend/src/modules/accounts/repositories/permission.repository.js#L4](../../../backend/src/modules/accounts/repositories/permission.repository.js#L4) |
| `database.js` | module | [backend/src/config/database.js#L7](../../../backend/src/config/database.js#L7) |

| Bên sử dụng | Đích | Quan hệ | Căn cứ |
|---|---|---|---|
| `management.js` | `management.routes.js` | Phụ thuộc | HTTP hoặc tham chiếu giao diện |
| `management.routes.js` | `import.routes.js` | Phụ thuộc | import importRouter (L7) |
| `management.routes.js` | `audit-log.routes.js` | Phụ thuộc | import auditRouter (L8) |
| `management.routes.js` | `auth.controller.js` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `auth.controller.js` | `PermissionRepository` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `audit-log.routes.js` | `AuditLogRepository` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `AuditLogRepository` | `database.js` | Phụ thuộc | this.pool = pool (L3) |
| `import.routes.js` | `import.service.js` | Phụ thuộc | import template (L4) |
| `import.service.js` | `StudentService` | Phụ thuộc | import StudentService (L4) |
| `import.service.js` | `TeacherService` | Phụ thuộc | import TeacherService (L5) |
| `import.service.js` | `PermissionRepository` | Phụ thuộc | Truyền đối tượng hoặc hàm gọi lại |
| `PermissionRepository` | `database.js` | Phụ thuộc | this.getPool = getPool (L6) |
