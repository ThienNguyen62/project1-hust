# Đối chiếu thiết kế gói với mã nguồn

Các hình dùng tên thành phần được khai báo trong mã hoặc tên module khi nhiều hàm phối hợp xử lý cùng một trách nhiệm. Tên gói được rút gọn theo thư mục cha. `Frontend` và `Backend` tương ứng với [frontend/src](../../../frontend/src/) và [backend/src](../../../backend/src/). Các bảng thuộc [database/schema.sql](../../../database/schema.sql).

**Cách đọc.** Cột cuối liệt kê đích của đường phụ thuộc đi ra. Với bảng dữ liệu, cột này ghi các bảng liên kết bằng khóa ngoại, không phân biệt hướng vẽ. Dấu gạch ngang chỉ phần chi tiết không khai triển trong hình. Kết nối HTTP được đối chiếu tại [app.js](../../../backend/src/app.js) và [management.routes.js](../../../backend/src/modules/management.routes.js). Một mũi tên có thể lược qua bước đăng ký router hoặc hàm tiện ích. Các kết nối tới MySQL biểu thị phạm vi dữ liệu mà mã sử dụng thông qua nhóm kết nối.

**Căn cứ bổ sung.** [Kiến trúc](../../architecture.md) · [Dữ liệu](../../database.md) · [Thư viện máy chủ](../../../backend/package.json) · [Điểm danh](../../features/F5-attendance.md) · [Cấu trúc API](../../../frontend/src/api/README.md).

## 4.3.1 Tổng quan kiến trúc hệ thống (UC01–UC11)

[PlantUML](plantuml/4.3.1-overview.puml) · [SVG](svg/4.3.1-overview.svg)

`app.js` khởi tạo các đối tượng với `getPool` và gắn router. Các phụ thuộc đi qua đối tượng được truyền vào cũng được tính, kể cả khi tệp gọi không trực tiếp import đối tượng đó. `app.js` truyền DashboardService vào NotificationService, ClassroomRepository vào DashboardRepository và các đối tượng dùng chung cho managementRouter. Các hộp trong hình tổng quan là đại diện của từng gói.

**API** — `/api`, `/api/management`.

| Gói | Thành phần | Vai trò | Tệp nguồn | Phụ thuộc hoặc liên kết |
|---|---|---|---|---|
| frontend/src | `App` | module | [frontend/src/App.jsx](../../../frontend/src/App.jsx) | ProtectedDashboard, LoginPage |
| frontend/src | `ProtectedDashboard` | component | [frontend/src/components/dashboard/ProtectedDashboard.jsx](../../../frontend/src/components/dashboard/ProtectedDashboard.jsx) | Dashboard.jsx |
| frontend/src | `Dashboard.jsx` | module | [frontend/src/Dashboard.jsx](../../../frontend/src/Dashboard.jsx) | navigation.js, useNavigationGuard, StudentsPage, AcademicYearsPage, AttendancePage, TeachersPage |
| frontend/src | `navigation.js` | module | [frontend/src/navigation.js](../../../frontend/src/navigation.js) | — |
| frontend/src | `useNavigationGuard` | hook | [frontend/src/hooks/useNavigationGuard.js](../../../frontend/src/hooks/useNavigationGuard.js) | — |
| components | `LoginPage` | page | [frontend/src/components/login/LoginPage.jsx](../../../frontend/src/components/login/LoginPage.jsx) | auth.js |
| components | `Accounts` | page | [frontend/src/components/management/Accounts.jsx](../../../frontend/src/components/management/Accounts.jsx) | management.js |
| components | `AcademicYearsPage` | page | [frontend/src/components/academic-years/AcademicYearsPage.jsx](../../../frontend/src/components/academic-years/AcademicYearsPage.jsx) | academic-years.js |
| components | `StudentsPage` | page | [frontend/src/components/students/StudentsPage.jsx](../../../frontend/src/components/students/StudentsPage.jsx) | school-records.js |
| components | `TeachersPage` | page | [frontend/src/components/teachers/TeachersPage.jsx](../../../frontend/src/components/teachers/TeachersPage.jsx) | school-records.js |
| components | `AttendancePage` | page | [frontend/src/components/teachers/AttendancePage.jsx](../../../frontend/src/components/teachers/AttendancePage.jsx) | school-records.js |
| components | `Reports` | page | [frontend/src/components/management/Reports.jsx](../../../frontend/src/components/management/Reports.jsx) | management.js |
| components | `ImportPage` | page | [frontend/src/components/management/Utilities.jsx](../../../frontend/src/components/management/Utilities.jsx) | management.js |
| components | `Logs` | page | [frontend/src/components/management/Utilities.jsx](../../../frontend/src/components/management/Utilities.jsx) | management.js |
| api | `auth.js` | api | [frontend/src/api/auth.js](../../../frontend/src/api/auth.js) | app.js |
| api | `management.js` | api | [frontend/src/api/management.js](../../../frontend/src/api/management.js) | app.js |
| api | `school-records.js` | api | [frontend/src/api/school-records.js](../../../frontend/src/api/school-records.js) | app.js |
| api | `academic-years.js` | api | [frontend/src/api/academic-years.js](../../../frontend/src/api/academic-years.js) | app.js |
| backend/src | `app.js` | module | [backend/src/app.js](../../../backend/src/app.js) | teacherRouter, managementRouter, createAuthController, attendanceRouter, NotificationService |
| backend/src | `managementRouter` | router | [backend/src/modules/management.routes.js](../../../backend/src/modules/management.routes.js) | AuditLogRepository, importWorkbook, reportRouter, requireSession |
| modules/auth | `createAuthController` | controller | [backend/src/modules/auth/controllers/auth.controller.js](../../../backend/src/modules/auth/controllers/auth.controller.js) | AuthService, PermissionRepository |
| modules/auth | `requireSession` | middleware | [backend/src/modules/auth/controllers/auth.controller.js](../../../backend/src/modules/auth/controllers/auth.controller.js) | — |
| modules/auth | `AuthService` | service | [backend/src/modules/auth/services/auth.service.js](../../../backend/src/modules/auth/services/auth.service.js) | — |
| modules/accounts | `PermissionService` | service | [backend/src/modules/accounts/services/permission.service.js](../../../backend/src/modules/accounts/services/permission.service.js) | PermissionRepository |
| modules/accounts | `PermissionRepository` | repository | [backend/src/modules/accounts/repositories/permission.repository.js](../../../backend/src/modules/accounts/repositories/permission.repository.js) | getPool |
| modules/academics | `AcademicYearService` | service | [backend/src/modules/academics/services/academic-year.service.js](../../../backend/src/modules/academics/services/academic-year.service.js) | isValidDate |
| modules/academics | `ClassroomRepository` | repository | [backend/src/modules/academics/repositories/classroom.repository.js](../../../backend/src/modules/academics/repositories/classroom.repository.js) | getPool |
| modules/students | `StudentService` | service | [backend/src/modules/students/services/student.service.js](../../../backend/src/modules/students/services/student.service.js) | isValidDate |
| modules/students | `EnrollmentService` | service | [backend/src/modules/students/services/enrollment.service.js](../../../backend/src/modules/students/services/enrollment.service.js) | isValidDate |
| modules/teachers | `teacherRouter` | router | [backend/src/modules/teachers/routes/teacher.routes.js](../../../backend/src/modules/teachers/routes/teacher.routes.js) | TeacherService, HomeroomService, recordRouter |
| modules/teachers | `TeacherService` | service | [backend/src/modules/teachers/services/teacher.service.js](../../../backend/src/modules/teachers/services/teacher.service.js) | — |
| modules/teachers | `HomeroomService` | service | [backend/src/modules/teachers/services/homeroom.service.js](../../../backend/src/modules/teachers/services/homeroom.service.js) | isValidDate |
| modules/attendance | `attendanceRouter` | router | [backend/src/modules/attendance/routes/attendance.routes.js](../../../backend/src/modules/attendance/routes/attendance.routes.js) | AttendanceService |
| modules/attendance | `AttendanceService` | service | [backend/src/modules/attendance/services/attendance.service.js](../../../backend/src/modules/attendance/services/attendance.service.js) | AttendanceRepository |
| modules/attendance | `AttendanceRepository` | repository | [backend/src/modules/attendance/repositories/attendance.repository.js](../../../backend/src/modules/attendance/repositories/attendance.repository.js) | getPool |
| modules/dashboard | `DashboardService` | service | [backend/src/modules/dashboard/services/dashboard.service.js](../../../backend/src/modules/dashboard/services/dashboard.service.js) | DashboardRepository |
| modules/dashboard | `DashboardRepository` | repository | [backend/src/modules/dashboard/repositories/dashboard.repository.js](../../../backend/src/modules/dashboard/repositories/dashboard.repository.js) | ClassroomRepository |
| modules/notifications | `NotificationService` | service | [backend/src/modules/notifications/services/notification.service.js](../../../backend/src/modules/notifications/services/notification.service.js) | DashboardService |
| modules/reports | `reportRouter` | router | [backend/src/modules/reports/routes/report.routes.js](../../../backend/src/modules/reports/routes/report.routes.js) | ReportService, exportReport, handle |
| modules/reports | `ReportService` | service | [backend/src/modules/reports/services/report.service.js](../../../backend/src/modules/reports/services/report.service.js) | ReportRepository |
| modules/reports | `ReportRepository` | repository | [backend/src/modules/reports/repositories/report.repository.js](../../../backend/src/modules/reports/repositories/report.repository.js) | getPool |
| modules/excel | `importWorkbook` | module | [backend/src/modules/excel/services/import.service.js](../../../backend/src/modules/excel/services/import.service.js) | StudentService, TeacherService, PermissionRepository |
| modules/excel | `exportReport` | utility | [backend/src/modules/excel/services/export.service.js](../../../backend/src/modules/excel/services/export.service.js) | — |
| modules/audit-logs | `AuditLogRepository` | repository | [backend/src/modules/audit-logs/repositories/audit-log.repository.js](../../../backend/src/modules/audit-logs/repositories/audit-log.repository.js) | getPool |
| shared | `recordRouter` | router | [backend/src/shared/http/record.routes.js](../../../backend/src/shared/http/record.routes.js) | — |
| shared | `isValidDate` | validator | [backend/src/shared/validators/date.validator.js](../../../backend/src/shared/validators/date.validator.js) | — |
| shared | `handle` | utility | [backend/src/shared/http/response.js](../../../backend/src/shared/http/response.js) | — |
| config | `getPool` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) | mysql2/promise |
| config | `mysql2/promise` | driver | [backend/src/config/database.js](../../../backend/src/config/database.js) | schema.sql |
| MySQL | `schema.sql` | schema | [database/schema.sql](../../../database/schema.sql) | — |

## 4.3.2 Xác thực, tài khoản và phân quyền (UC01, UC02)

[PlantUML](plantuml/4.3.2-auth-authorization.puml) · [SVG](svg/4.3.2-auth-authorization.svg)

`createAuthController` nhận `AuthService`, đối tượng tài khoản, quyền và năm hiện hành. `auth.controller.js` vừa cung cấp hàm xử lý đăng nhập vừa cung cấp middleware. `session.service.js` dùng trực tiếp `getPool`. `PasswordPage` và `Accounts` sử dụng chung `Form`. Điểm cuối `/api/dashboard/header` cung cấp thông tin hồ sơ qua `NotificationService.header` ở hình 4.3.7.

**API** — `/api/auth/login`, `/api/auth/me`, `/api/auth/logout`, `/api/management/password`, `/api/management/accounts`, `/api/permissions/roles/:role`, `/api/permissions/accounts/:id/role`.

| Gói | Thành phần | Vai trò | Tệp nguồn | Phụ thuộc hoặc liên kết |
|---|---|---|---|---|
| Frontend · components | `LoginPage` | page | [frontend/src/components/login/LoginPage.jsx](../../../frontend/src/components/login/LoginPage.jsx) | auth.js |
| Frontend · components | `ProtectedDashboard` | component | [frontend/src/components/dashboard/ProtectedDashboard.jsx](../../../frontend/src/components/dashboard/ProtectedDashboard.jsx) | auth.js |
| Frontend · components | `HeaderActions` | component | [frontend/src/components/dashboard/HeaderActions.jsx](../../../frontend/src/components/dashboard/HeaderActions.jsx) | school-records.js |
| Frontend · components | `PasswordPage` | page | [frontend/src/components/management/Accounts.jsx](../../../frontend/src/components/management/Accounts.jsx) | Form |
| Frontend · components | `Accounts` | page | [frontend/src/components/management/Accounts.jsx](../../../frontend/src/components/management/Accounts.jsx) | Form, management.js |
| Frontend · components | `UserPermissionsPage` | page | [frontend/src/components/permissions/UserPermissionsPage.jsx](../../../frontend/src/components/permissions/UserPermissionsPage.jsx) | RoleSettings, school-records.js |
| Frontend · components | `RoleSettings` | component | [frontend/src/components/permissions/UserPermissionsPage.jsx](../../../frontend/src/components/permissions/UserPermissionsPage.jsx) | — |
| Frontend · components | `Form` | component | [frontend/src/components/management/Accounts.jsx](../../../frontend/src/components/management/Accounts.jsx) | management.js |
| api | `auth.js` | api | [frontend/src/api/auth.js](../../../frontend/src/api/auth.js) | createAuthRouter |
| api | `school-records.js` | api | [frontend/src/api/school-records.js](../../../frontend/src/api/school-records.js) | permissionRouter, dashboardRouter |
| api | `management.js` | api | [frontend/src/api/management.js](../../../frontend/src/api/management.js) | accountRouter |
| Backend · modules/auth | `createAuthRouter` | router | [backend/src/modules/auth/routes/auth.routes.js](../../../backend/src/modules/auth/routes/auth.routes.js) | createAuthController, requireSession |
| Backend · modules/auth | `createAuthController` | controller | [backend/src/modules/auth/controllers/auth.controller.js](../../../backend/src/modules/auth/controllers/auth.controller.js) | AuthService, session.service.js |
| Backend · modules/auth | `requireSession` | middleware | [backend/src/modules/auth/controllers/auth.controller.js](../../../backend/src/modules/auth/controllers/auth.controller.js) | PermissionRepository, session.service.js, AccountRepository |
| Backend · modules/auth | `requireAdmin` | middleware | [backend/src/modules/auth/controllers/auth.controller.js](../../../backend/src/modules/auth/controllers/auth.controller.js) | — |
| Backend · modules/auth | `AuthService` | service | [backend/src/modules/auth/services/auth.service.js](../../../backend/src/modules/auth/services/auth.service.js) | AccountRepository |
| Backend · modules/auth | `session.service.js` | module | [backend/src/modules/auth/services/session.service.js](../../../backend/src/modules/auth/services/session.service.js) | getPool |
| modules/dashboard | `dashboardRouter` | router | [backend/src/modules/dashboard/routes/dashboard.routes.js](../../../backend/src/modules/dashboard/routes/dashboard.routes.js) | — |
| modules/accounts | `accountRouter` | router | [backend/src/modules/accounts/routes/account.routes.js](../../../backend/src/modules/accounts/routes/account.routes.js) | AccountService, requireAdmin |
| modules/accounts | `permissionRouter` | router | [backend/src/modules/accounts/routes/permission.routes.js](../../../backend/src/modules/accounts/routes/permission.routes.js) | PermissionService |
| modules/accounts | `AccountService` | service | [backend/src/modules/accounts/services/account.service.js](../../../backend/src/modules/accounts/services/account.service.js) | AuthService, PermissionRepository |
| modules/accounts | `PermissionService` | service | [backend/src/modules/accounts/services/permission.service.js](../../../backend/src/modules/accounts/services/permission.service.js) | PermissionRepository |
| modules/accounts | `AccountRepository` | repository | [backend/src/modules/accounts/repositories/account.repository.js](../../../backend/src/modules/accounts/repositories/account.repository.js) | getPool |
| modules/accounts | `PermissionRepository` | repository | [backend/src/modules/accounts/repositories/permission.repository.js](../../../backend/src/modules/accounts/repositories/permission.repository.js) | getPool |
| config | `getPool` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) | mysql2/promise |
| config | `mysql2/promise` | driver | [backend/src/config/database.js](../../../backend/src/config/database.js) | TAI_KHOAN |
| MySQL | `PHIEN_DANG_NHAP` | table | [database/schema.sql](../../../database/schema.sql) | TAI_KHOAN |
| MySQL | `TAI_KHOAN` | table | [database/schema.sql](../../../database/schema.sql) | VAI_TRO, PHIEN_DANG_NHAP, GIAO_VIEN |
| MySQL | `VAI_TRO` | table | [database/schema.sql](../../../database/schema.sql) | TAI_KHOAN, VAI_TRO_QUYEN |
| MySQL | `VAI_TRO_QUYEN` | table | [database/schema.sql](../../../database/schema.sql) | VAI_TRO |
| MySQL | `GIAO_VIEN` | table | [database/schema.sql](../../../database/schema.sql) | TAI_KHOAN |

## 4.3.3 Quản lý năm học, học kỳ và lớp học (UC03)

[PlantUML](plantuml/4.3.3-school-management.puml) · [SVG](svg/4.3.3-school-management.svg)

`academic-year.routes.js` khởi tạo `AcademicYearService` với `AcademicYearRepository`. `academics.routes.js` truyền `SemesterService` và `ClassroomService` cho `recordRouter`. `current-year.routes.js` được gắn qua `management.routes.js`. `AcademicYearService.save` tạo danh sách kỳ. `AcademicYearRepository.save` ghi các kỳ và sao chép lớp bằng INSERT … SELECT khi có yêu cầu. `ClassroomsPage` tải tệp qua `/api/academic-years/:yearId/classes/excel`.

**API** — `/api/academic-years`, `/api/academic-years/:yearId/semesters`, `/api/academic-years/:yearId/classes`, `/api/management/current/:id`.

| Gói | Thành phần | Vai trò | Tệp nguồn | Phụ thuộc hoặc liên kết |
|---|---|---|---|---|
| Frontend · components | `AcademicYearsPage` | page | [frontend/src/components/academic-years/AcademicYearsPage.jsx](../../../frontend/src/components/academic-years/AcademicYearsPage.jsx) | Semesters, academic-years.js, management.js |
| Frontend · components | `Semesters` | component | [frontend/src/components/academic-years/Semesters.jsx](../../../frontend/src/components/academic-years/Semesters.jsx) | SchoolRecords |
| Frontend · components | `SchoolRecords` | component | [frontend/src/components/shared/SchoolRecords.jsx](../../../frontend/src/components/shared/SchoolRecords.jsx) | school-records.js |
| Frontend · components | `ClassroomsPage` | page | [frontend/src/components/classrooms/ClassroomsPage.jsx](../../../frontend/src/components/classrooms/ClassroomsPage.jsx) | school-records.js, academic-years.js |
| api | `academic-years.js` | api | [frontend/src/api/academic-years.js](../../../frontend/src/api/academic-years.js) | academicsRouter |
| api | `management.js` | api | [frontend/src/api/management.js](../../../frontend/src/api/management.js) | currentYearRouter |
| api | `school-records.js` | api | [frontend/src/api/school-records.js](../../../frontend/src/api/school-records.js) | academicsRouter |
| Backend · academics | `academicsRouter` | router | [backend/src/modules/academics/routes/academics.routes.js](../../../backend/src/modules/academics/routes/academics.routes.js) | academic-year.routes.js, recordRouter, SemesterService, ClassroomService, exportClasses |
| Backend · academics | `academic-year.routes.js` | router | [backend/src/modules/academics/routes/academic-year.routes.js](../../../backend/src/modules/academics/routes/academic-year.routes.js) | createAcademicYearController |
| Backend · academics | `createAcademicYearController` | controller | [backend/src/modules/academics/controllers/academic-year.controller.js](../../../backend/src/modules/academics/controllers/academic-year.controller.js) | AcademicYearService |
| Backend · academics | `currentYearRouter` | router | [backend/src/modules/academics/routes/current-year.routes.js](../../../backend/src/modules/academics/routes/current-year.routes.js) | CurrentYearService |
| Backend · academics | `AcademicYearService`<br>save() | service | [backend/src/modules/academics/services/academic-year.service.js](../../../backend/src/modules/academics/services/academic-year.service.js) | AcademicYearRepository |
| Backend · academics | `CurrentYearService`<br>sync() | service | [backend/src/modules/academics/services/current-year.service.js](../../../backend/src/modules/academics/services/current-year.service.js) | PermissionRepository |
| Backend · academics | `SemesterService` | service | [backend/src/modules/academics/services/semester.service.js](../../../backend/src/modules/academics/services/semester.service.js) | SemesterRepository |
| Backend · academics | `ClassroomService` | service | [backend/src/modules/academics/services/classroom.service.js](../../../backend/src/modules/academics/services/classroom.service.js) | ClassroomRepository |
| Backend · academics | `AcademicYearRepository`<br>save() | repository | [backend/src/modules/academics/repositories/academic-year.repository.js](../../../backend/src/modules/academics/repositories/academic-year.repository.js) | CurrentYearService, PermissionRepository |
| Backend · academics | `SemesterRepository` | repository | [backend/src/modules/academics/repositories/semester.repository.js](../../../backend/src/modules/academics/repositories/semester.repository.js) | getPool |
| Backend · academics | `ClassroomRepository`<br>list(), detail() | repository | [backend/src/modules/academics/repositories/classroom.repository.js](../../../backend/src/modules/academics/repositories/classroom.repository.js) | getPool |
| shared/http | `recordRouter` | router | [backend/src/shared/http/record.routes.js](../../../backend/src/shared/http/record.routes.js) | — |
| excel | `exportClasses` | utility | [backend/src/modules/excel/services/classroom-export.service.js](../../../backend/src/modules/excel/services/classroom-export.service.js) | ClassroomService |
| modules/accounts | `PermissionRepository` | repository | [backend/src/modules/accounts/repositories/permission.repository.js](../../../backend/src/modules/accounts/repositories/permission.repository.js) | getPool |
| config | `getPool` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) | NAM_HOC, LOP_HOC |
| MySQL | `NAM_HOC` | table | [database/schema.sql](../../../database/schema.sql) | HOC_KY, LOP_HOC |
| MySQL | `HOC_KY` | table | [database/schema.sql](../../../database/schema.sql) | NAM_HOC |
| MySQL | `LOP_HOC` | table | [database/schema.sql](../../../database/schema.sql) | NAM_HOC, XEP_LOP, PHAN_CONG_CHU_NHIEM |
| MySQL | `XEP_LOP` | table | [database/schema.sql](../../../database/schema.sql) | LOP_HOC |
| MySQL | `PHAN_CONG_CHU_NHIEM` | table | [database/schema.sql](../../../database/schema.sql) | LOP_HOC |

## 4.3.4 Quản lý học sinh và xếp lớp (UC04, UC05)

[PlantUML](plantuml/4.3.4-students.puml) · [SVG](svg/4.3.4-students.svg)

`app.js` bảo vệ `/api/students` bằng `requireSession` và `requireAdmin`. `student.routes.js` kiểm tra `students.read` riêng cho GVCN. `enrollment.routes.js` gọi dịch vụ chuyển lớp ngoài các thao tác do `recordRouter` cung cấp. `listForHomeroom` chỉ phục vụ đúng lớp và ngày. `hasAffectedAttendance` và `hasLockedAttendance` kiểm tra tác động tới dữ liệu đã phát sinh.

**API** — `/api/students`, `/api/homeroom/students`, `/api/students/:studentId/enrollments`, `/api/students/:studentId/enrollments/transfer`.

| Gói | Thành phần | Vai trò | Tệp nguồn | Phụ thuộc hoặc liên kết |
|---|---|---|---|---|
| Frontend · components | `StudentsPage` | page | [frontend/src/components/students/StudentsPage.jsx](../../../frontend/src/components/students/StudentsPage.jsx) | SchoolRecords, EnrollmentDialog |
| Frontend · components | `SchoolRecords` | component | [frontend/src/components/shared/SchoolRecords.jsx](../../../frontend/src/components/shared/SchoolRecords.jsx) | requestSchoolRecords |
| Frontend · components | `EnrollmentDialog` | component | [frontend/src/components/students/EnrollmentDialog.jsx](../../../frontend/src/components/students/EnrollmentDialog.jsx) | requestSchoolRecords |
| Frontend · components | `HomeroomPage` | page | [frontend/src/components/teachers/HomeroomPage.jsx](../../../frontend/src/components/teachers/HomeroomPage.jsx) | listHomeroomStudents |
| api | `listHomeroomStudents` | api | [frontend/src/api/school-records.js](../../../frontend/src/api/school-records.js) | requestSchoolRecords |
| api | `requestSchoolRecords` | api | [frontend/src/api/school-records.js](../../../frontend/src/api/school-records.js) | studentRouter, enrollmentRouter |
| Backend · modules/students | `studentRouter` | router | [backend/src/modules/students/routes/student.routes.js](../../../backend/src/modules/students/routes/student.routes.js) | requirePermission, StudentService, recordRouter |
| Backend · modules/students | `enrollmentRouter` | router | [backend/src/modules/students/routes/enrollment.routes.js](../../../backend/src/modules/students/routes/enrollment.routes.js) | EnrollmentService, recordRouter |
| Backend · modules/students | `StudentService`<br>list(), listForHomeroom() | service | [backend/src/modules/students/services/student.service.js](../../../backend/src/modules/students/services/student.service.js) | StudentRepository, isValidDate |
| Backend · modules/students | `EnrollmentService`<br>list(), save() | service | [backend/src/modules/students/services/enrollment.service.js](../../../backend/src/modules/students/services/enrollment.service.js) | EnrollmentRepository, isValidDate |
| Backend · modules/students | `StudentRepository`<br>listForHomeroom() | repository | [backend/src/modules/students/repositories/student.repository.js](../../../backend/src/modules/students/repositories/student.repository.js) | getPool |
| Backend · modules/students | `EnrollmentRepository`<br>withEnrollmentContext(), overlaps(), hasAffectedAttendance(), hasLockedAttendance() | repository | [backend/src/modules/students/repositories/enrollment.repository.js](../../../backend/src/modules/students/repositories/enrollment.repository.js) | getPool |
| shared | `recordRouter` | router | [backend/src/shared/http/record.routes.js](../../../backend/src/shared/http/record.routes.js) | — |
| shared | `isValidDate` | validator | [backend/src/shared/validators/date.validator.js](../../../backend/src/shared/validators/date.validator.js) | — |
| modules/auth | `requirePermission` | middleware | [backend/src/modules/auth/controllers/auth.controller.js](../../../backend/src/modules/auth/controllers/auth.controller.js) | — |
| config | `getPool` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) | XEP_LOP, CHI_TIET_DIEM_DANH |
| MySQL | `HOC_SINH` | table | [database/schema.sql](../../../database/schema.sql) | XEP_LOP |
| MySQL | `XEP_LOP` | table | [database/schema.sql](../../../database/schema.sql) | HOC_SINH, LOP_HOC, CHI_TIET_DIEM_DANH |
| MySQL | `LOP_HOC` | table | [database/schema.sql](../../../database/schema.sql) | XEP_LOP, PHAN_CONG_CHU_NHIEM, BUOI_DIEM_DANH |
| MySQL | `PHAN_CONG_CHU_NHIEM` | table | [database/schema.sql](../../../database/schema.sql) | LOP_HOC |
| MySQL | `CHI_TIET_DIEM_DANH` | table | [database/schema.sql](../../../database/schema.sql) | XEP_LOP, BUOI_DIEM_DANH |
| MySQL | `BUOI_DIEM_DANH` | table | [database/schema.sql](../../../database/schema.sql) | LOP_HOC, CHI_TIET_DIEM_DANH |

## 4.3.5 Quản lý giáo viên và phân công chủ nhiệm (UC06, UC07)

[PlantUML](plantuml/4.3.5-teachers.puml) · [SVG](svg/4.3.5-teachers.svg)

`teacher.routes.js` tạo hai dịch vụ với repository tương ứng. `homeroomRouter` xử lý việc thay giáo viên. `exportHomeroom` sử dụng `classrooms.list` từ đối tượng do `app.js` truyền vào. `History` ở đây là thành phần xuất từ `ClassSelection.jsx`. `withClassroom` khóa dữ liệu phục vụ kiểm tra khoảng hiệu lực.

**API** — `/api/teachers`, `/api/homeroom-assignments`, `/api/homeroom-assignments/:id/replacement`, `/api/management/homeroom/excel`.

| Gói | Thành phần | Vai trò | Tệp nguồn | Phụ thuộc hoặc liên kết |
|---|---|---|---|---|
| Frontend · components | `TeachersPage` | page | [frontend/src/components/teachers/TeachersPage.jsx](../../../frontend/src/components/teachers/TeachersPage.jsx) | SchoolRecords |
| Frontend · components | `SchoolRecords` | component | [frontend/src/components/shared/SchoolRecords.jsx](../../../frontend/src/components/shared/SchoolRecords.jsx) | school-records.js |
| Frontend · components | `HomeroomPage` | page | [frontend/src/components/teachers/HomeroomPage.jsx](../../../frontend/src/components/teachers/HomeroomPage.jsx) | ClassSelection, History, HomeroomDialog |
| Frontend · components | `ClassSelection` | component | [frontend/src/components/teachers/ClassSelection.jsx](../../../frontend/src/components/teachers/ClassSelection.jsx) | management.js, school-records.js |
| Frontend · components | `HomeroomDialog` | component | [frontend/src/components/teachers/HomeroomDialog.jsx](../../../frontend/src/components/teachers/HomeroomDialog.jsx) | school-records.js |
| Frontend · components | `History` | component | [frontend/src/components/teachers/ClassSelection.jsx](../../../frontend/src/components/teachers/ClassSelection.jsx) | — |
| api | `school-records.js` | api | [frontend/src/api/school-records.js](../../../frontend/src/api/school-records.js) | teacherRouter |
| api | `management.js` | api | [frontend/src/api/management.js](../../../frontend/src/api/management.js) | managementRouter |
| Backend · modules/teachers | `teacherRouter` | router | [backend/src/modules/teachers/routes/teacher.routes.js](../../../backend/src/modules/teachers/routes/teacher.routes.js) | recordRouter, homeroomRouter, TeacherService |
| Backend · modules/teachers | `homeroomRouter` | router | [backend/src/modules/teachers/routes/homeroom.routes.js](../../../backend/src/modules/teachers/routes/homeroom.routes.js) | HomeroomService |
| Backend · modules/teachers | `TeacherService` | service | [backend/src/modules/teachers/services/teacher.service.js](../../../backend/src/modules/teachers/services/teacher.service.js) | TeacherRepository |
| Backend · modules/teachers | `HomeroomService`<br>list(), save() | service | [backend/src/modules/teachers/services/homeroom.service.js](../../../backend/src/modules/teachers/services/homeroom.service.js) | HomeroomRepository |
| Backend · modules/teachers | `TeacherRepository` | repository | [backend/src/modules/teachers/repositories/teacher.repository.js](../../../backend/src/modules/teachers/repositories/teacher.repository.js) | getPool |
| Backend · modules/teachers | `HomeroomRepository`<br>listPeriods(), withClassroom(), save() | repository | [backend/src/modules/teachers/repositories/homeroom.repository.js](../../../backend/src/modules/teachers/repositories/homeroom.repository.js) | getPool |
| shared/http | `recordRouter` | router | [backend/src/shared/http/record.routes.js](../../../backend/src/shared/http/record.routes.js) | — |
| modules | `managementRouter` | router | [backend/src/modules/management.routes.js](../../../backend/src/modules/management.routes.js) | exportHomeroom |
| excel | `exportHomeroom` | utility | [backend/src/modules/excel/services/export.service.js](../../../backend/src/modules/excel/services/export.service.js) | ClassroomRepository |
| academics | `ClassroomRepository`<br>list() | repository | [backend/src/modules/academics/repositories/classroom.repository.js](../../../backend/src/modules/academics/repositories/classroom.repository.js) | getPool |
| config | `getPool` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) | GIAO_VIEN, PHAN_CONG_CHU_NHIEM |
| MySQL | `GIAO_VIEN` | table | [database/schema.sql](../../../database/schema.sql) | TAI_KHOAN, PHAN_CONG_CHU_NHIEM |
| MySQL | `TAI_KHOAN` | table | [database/schema.sql](../../../database/schema.sql) | GIAO_VIEN |
| MySQL | `PHAN_CONG_CHU_NHIEM` | table | [database/schema.sql](../../../database/schema.sql) | GIAO_VIEN, LOP_HOC |
| MySQL | `LOP_HOC` | table | [database/schema.sql](../../../database/schema.sql) | PHAN_CONG_CHU_NHIEM, NAM_HOC |
| MySQL | `NAM_HOC` | table | [database/schema.sql](../../../database/schema.sql) | LOP_HOC |

## 4.3.6 Quản lý điểm danh (UC08)

[PlantUML](plantuml/4.3.6-attendance.puml) · [SVG](svg/4.3.6-attendance.svg)

`attendanceRouter` gắn `findScope`, `listHistory`, `save`, `lock`, `unlock` qua `createAttendanceController`. Các quyền ghi, chốt và lịch sử được kiểm tra riêng. Mở khóa yêu cầu `requireAdmin`. `useRows` gọi thêm `/api/academic-years`, `/api/academic-years/:yearId/classes` và `/api/homeroom-assignments` để chuẩn bị phạm vi. `History` ở đây được định nghĩa trong `AttendancePanel.jsx`. `withScope` điều phối beginTransaction, commit và rollback. `NHAT_KY_THAO_TAC` tham chiếu tài khoản, không có khóa ngoại trực tiếp tới buổi.

**API** — `/api/attendance/scope`, `/api/attendance/history`, `/api/attendance/results`, `/api/attendance/lock`, `/api/attendance/unlock`.

| Gói | Thành phần | Vai trò | Tệp nguồn | Phụ thuộc hoặc liên kết |
|---|---|---|---|---|
| Frontend · src | `Dashboard.jsx` | module | [frontend/src/Dashboard.jsx](../../../frontend/src/Dashboard.jsx) | useNavigationGuard, AttendancePage |
| Frontend · src | `useNavigationGuard` | hook | [frontend/src/hooks/useNavigationGuard.js](../../../frontend/src/hooks/useNavigationGuard.js) | AttendancePanel |
| teachers | `AttendancePage` | page | [frontend/src/components/teachers/AttendancePage.jsx](../../../frontend/src/components/teachers/AttendancePage.jsx) | useRows, assigned, AttendancePanel |
| teachers | `useRows` | hook | [frontend/src/components/teachers/AttendancePage.jsx](../../../frontend/src/components/teachers/AttendancePage.jsx) | requestSchoolRecords |
| teachers | `assigned` | utility | [frontend/src/components/teachers/AttendancePage.jsx](../../../frontend/src/components/teachers/AttendancePage.jsx) | — |
| teachers | `AttendancePanel`<br>allowChange(), submit() | component | [frontend/src/components/teachers/AttendancePanel.jsx](../../../frontend/src/components/teachers/AttendancePanel.jsx) | fillPresent, History, getAttendanceScope, updateAttendance |
| teachers | `History` | component | [frontend/src/components/teachers/AttendancePanel.jsx](../../../frontend/src/components/teachers/AttendancePanel.jsx) | getAttendanceHistory |
| teachers | `fillPresent` | utility | [frontend/src/components/teachers/AttendancePanel.jsx](../../../frontend/src/components/teachers/AttendancePanel.jsx) | — |
| api/school-records.js | `getAttendanceScope` | api | [frontend/src/api/school-records.js](../../../frontend/src/api/school-records.js) | requestSchoolRecords |
| api/school-records.js | `getAttendanceHistory` | api | [frontend/src/api/school-records.js](../../../frontend/src/api/school-records.js) | requestSchoolRecords |
| api/school-records.js | `updateAttendance` | api | [frontend/src/api/school-records.js](../../../frontend/src/api/school-records.js) | requestSchoolRecords |
| api/school-records.js | `requestSchoolRecords` | api | [frontend/src/api/school-records.js](../../../frontend/src/api/school-records.js) | attendanceRouter |
| Backend · modules/attendance | `attendanceRouter` | router | [backend/src/modules/attendance/routes/attendance.routes.js](../../../backend/src/modules/attendance/routes/attendance.routes.js) | requireSession, requirePermission, requireAdmin, createAttendanceController |
| Backend · modules/attendance | `createAttendanceController` | controller | [backend/src/modules/attendance/controllers/attendance.controller.js](../../../backend/src/modules/attendance/controllers/attendance.controller.js) | readId, AttendanceService |
| Backend · modules/attendance | `AttendanceService`<br>findScope(), save(), lock(), unlock(), listHistory() | service | [backend/src/modules/attendance/services/attendance.service.js](../../../backend/src/modules/attendance/services/attendance.service.js) | isValidDate, recordError, AttendanceRepository |
| Backend · modules/attendance | `AttendanceRepository`<br>withScope(), writeResult(), log() | repository | [backend/src/modules/attendance/repositories/attendance.repository.js](../../../backend/src/modules/attendance/repositories/attendance.repository.js) | getPool |
| auth | `requireSession` | middleware | [backend/src/modules/auth/controllers/auth.controller.js](../../../backend/src/modules/auth/controllers/auth.controller.js) | — |
| auth | `requirePermission` | middleware | [backend/src/modules/auth/controllers/auth.controller.js](../../../backend/src/modules/auth/controllers/auth.controller.js) | — |
| auth | `requireAdmin` | middleware | [backend/src/modules/auth/controllers/auth.controller.js](../../../backend/src/modules/auth/controllers/auth.controller.js) | — |
| shared | `readId` | validator | [backend/src/shared/validators/input.validator.js](../../../backend/src/shared/validators/input.validator.js) | — |
| shared | `isValidDate` | validator | [backend/src/shared/validators/date.validator.js](../../../backend/src/shared/validators/date.validator.js) | — |
| shared | `recordError` | utility | [backend/src/shared/errors/record-error.js](../../../backend/src/shared/errors/record-error.js) | — |
| config | `getPool` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) | mysql2/promise |
| config | `mysql2/promise` | driver | [backend/src/config/database.js](../../../backend/src/config/database.js) | BUOI_DIEM_DANH, XEP_LOP, NHAT_KY_THAO_TAC, PHAN_CONG_CHU_NHIEM |
| MySQL | `BUOI_DIEM_DANH` | table | [database/schema.sql](../../../database/schema.sql) | LOP_HOC, CHI_TIET_DIEM_DANH |
| MySQL | `CHI_TIET_DIEM_DANH` | table | [database/schema.sql](../../../database/schema.sql) | BUOI_DIEM_DANH, XEP_LOP |
| MySQL | `XEP_LOP` | table | [database/schema.sql](../../../database/schema.sql) | CHI_TIET_DIEM_DANH, LOP_HOC, HOC_SINH |
| MySQL | `HOC_SINH` | table | [database/schema.sql](../../../database/schema.sql) | XEP_LOP |
| MySQL | `LOP_HOC` | table | [database/schema.sql](../../../database/schema.sql) | BUOI_DIEM_DANH, XEP_LOP, PHAN_CONG_CHU_NHIEM |
| MySQL | `PHAN_CONG_CHU_NHIEM` | table | [database/schema.sql](../../../database/schema.sql) | LOP_HOC |
| MySQL | `NHAT_KY_THAO_TAC` | table | [database/schema.sql](../../../database/schema.sql) | TAI_KHOAN |
| MySQL | `TAI_KHOAN` | table | [database/schema.sql](../../../database/schema.sql) | NHAT_KY_THAO_TAC |

## 4.3.7 Theo dõi tổng quan, thống kê và báo cáo (UC09)

[PlantUML](plantuml/4.3.7-reports.puml) · [SVG](svg/4.3.7-reports.svg)

`dashboardRouter` nhận hai dịch vụ. `NotificationService.header` gọi `dashboard.overview` cho Admin. `reportRouter` dùng `reports.report` cho cả JSON và `exportReport`. `DashboardRepository.findOverview` gọi `classrooms.list` với kết nối hiện hành. `Dashboard.jsx` sử dụng `Reports` ở chế độ compact cho trang chủ GVCN.

**API** — `/api/dashboard/overview`, `/api/dashboard/header`, `/api/management/options`, `/api/management/report`, `/api/management/excel`.

| Gói | Thành phần | Vai trò | Tệp nguồn | Phụ thuộc hoặc liên kết |
|---|---|---|---|---|
| Frontend · components | `AdminOverview` | component | [frontend/src/components/dashboard/AdminOverview.jsx](../../../frontend/src/components/dashboard/AdminOverview.jsx) | OverviewCharts, school-records.js |
| Frontend · components | `OverviewCharts` | component | [frontend/src/components/dashboard/OverviewCharts.jsx](../../../frontend/src/components/dashboard/OverviewCharts.jsx) | — |
| Frontend · components | `HeaderActions` | component | [frontend/src/components/dashboard/HeaderActions.jsx](../../../frontend/src/components/dashboard/HeaderActions.jsx) | school-records.js |
| Frontend · components | `Reports` | page | [frontend/src/components/management/Reports.jsx](../../../frontend/src/components/management/Reports.jsx) | Filters, Load |
| Frontend · components | `Filters` | component | [frontend/src/components/management/Reports.jsx](../../../frontend/src/components/management/Reports.jsx) | Results, Load |
| Frontend · components | `Results` | component | [frontend/src/components/management/Reports.jsx](../../../frontend/src/components/management/Reports.jsx) | Download |
| Frontend · components | `Load` | component | [frontend/src/components/management/Common.jsx](../../../frontend/src/components/management/Common.jsx) | management.js |
| Frontend · components | `Download` | component | [frontend/src/components/management/Common.jsx](../../../frontend/src/components/management/Common.jsx) | management.js |
| api | `school-records.js` | api | [frontend/src/api/school-records.js](../../../frontend/src/api/school-records.js) | dashboardRouter |
| api | `management.js` | api | [frontend/src/api/management.js](../../../frontend/src/api/management.js) | reportRouter |
| Backend · dashboard | `dashboardRouter` | router | [backend/src/modules/dashboard/routes/dashboard.routes.js](../../../backend/src/modules/dashboard/routes/dashboard.routes.js) | NotificationService, DashboardService |
| Backend · dashboard | `DashboardService`<br>overview() | service | [backend/src/modules/dashboard/services/dashboard.service.js](../../../backend/src/modules/dashboard/services/dashboard.service.js) | DashboardRepository |
| Backend · dashboard | `DashboardRepository`<br>findOverview() | repository | [backend/src/modules/dashboard/repositories/dashboard.repository.js](../../../backend/src/modules/dashboard/repositories/dashboard.repository.js) | ClassroomRepository, getPool |
| notifications | `NotificationService`<br>header() | service | [backend/src/modules/notifications/services/notification.service.js](../../../backend/src/modules/notifications/services/notification.service.js) | DashboardService, NotificationRepository |
| notifications | `NotificationRepository`<br>profile(), reminders() | repository | [backend/src/modules/notifications/repositories/notification.repository.js](../../../backend/src/modules/notifications/repositories/notification.repository.js) | getPool |
| reports | `reportRouter` | router | [backend/src/modules/reports/routes/report.routes.js](../../../backend/src/modules/reports/routes/report.routes.js) | ReportService, exportReport |
| reports | `ReportService`<br>options(), report() | service | [backend/src/modules/reports/services/report.service.js](../../../backend/src/modules/reports/services/report.service.js) | ReportRepository |
| reports | `ReportRepository`<br>options(), records() | repository | [backend/src/modules/reports/repositories/report.repository.js](../../../backend/src/modules/reports/repositories/report.repository.js) | getPool |
| excel | `exportReport` | utility | [backend/src/modules/excel/services/export.service.js](../../../backend/src/modules/excel/services/export.service.js) | — |
| academics | `ClassroomRepository`<br>list() | repository | [backend/src/modules/academics/repositories/classroom.repository.js](../../../backend/src/modules/academics/repositories/classroom.repository.js) | getPool |
| config | `getPool` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) | LOP_HOC, CHI_TIET_DIEM_DANH |
| MySQL | `NAM_HOC` | table | [database/schema.sql](../../../database/schema.sql) | LOP_HOC, HOC_KY |
| MySQL | `HOC_KY` | table | [database/schema.sql](../../../database/schema.sql) | NAM_HOC |
| MySQL | `LOP_HOC` | table | [database/schema.sql](../../../database/schema.sql) | NAM_HOC, PHAN_CONG_CHU_NHIEM, XEP_LOP, BUOI_DIEM_DANH |
| MySQL | `XEP_LOP` | table | [database/schema.sql](../../../database/schema.sql) | LOP_HOC, CHI_TIET_DIEM_DANH |
| MySQL | `BUOI_DIEM_DANH` | table | [database/schema.sql](../../../database/schema.sql) | LOP_HOC, CHI_TIET_DIEM_DANH |
| MySQL | `CHI_TIET_DIEM_DANH` | table | [database/schema.sql](../../../database/schema.sql) | BUOI_DIEM_DANH, XEP_LOP |
| MySQL | `PHAN_CONG_CHU_NHIEM` | table | [database/schema.sql](../../../database/schema.sql) | LOP_HOC |

## 4.3.8 Nhật ký thao tác và nhập dữ liệu (UC10, UC11)

[PlantUML](plantuml/4.3.8-utilities.puml) · [SVG](svg/4.3.8-utilities.svg)

`auditRouter` nhận `AuditLogRepository`. `importRouter` nhận `PermissionRepository`. `importWorkbook` chọn dịch vụ kiểm tra theo loại tệp, dùng `runAsAdmin` để truy cập MySQL và `log` để ghi nhật ký. `readRows` dùng đối tượng thay thế Repository chỉ trả về dòng đã kiểm tra. Câu lệnh chèn nằm trong `import.service.js`, thực hiện trên kết nối do `runAsAdmin` cấp.

**API** — `/api/management/logs`, `/api/management/template/:kind`, `/api/management/import/:kind`.

| Gói | Thành phần | Vai trò | Tệp nguồn | Phụ thuộc hoặc liên kết |
|---|---|---|---|---|
| Frontend · management | `Logs` | page | [frontend/src/components/management/Utilities.jsx](../../../frontend/src/components/management/Utilities.jsx) | Load |
| Frontend · management | `ImportPage` | page | [frontend/src/components/management/Utilities.jsx](../../../frontend/src/components/management/Utilities.jsx) | Download, management.js |
| Frontend · management | `Load` | component | [frontend/src/components/management/Common.jsx](../../../frontend/src/components/management/Common.jsx) | management.js |
| Frontend · management | `Download` | component | [frontend/src/components/management/Common.jsx](../../../frontend/src/components/management/Common.jsx) | management.js |
| api | `management.js` | api | [frontend/src/api/management.js](../../../frontend/src/api/management.js) | managementRouter |
| Backend · modules | `managementRouter` | router | [backend/src/modules/management.routes.js](../../../backend/src/modules/management.routes.js) | requireSession, requireAdmin, auditRouter, importRouter |
| auth | `requireSession` | middleware | [backend/src/modules/auth/controllers/auth.controller.js](../../../backend/src/modules/auth/controllers/auth.controller.js) | — |
| auth | `requireAdmin` | middleware | [backend/src/modules/auth/controllers/auth.controller.js](../../../backend/src/modules/auth/controllers/auth.controller.js) | — |
| audit-logs | `auditRouter` | router | [backend/src/modules/audit-logs/routes/audit-log.routes.js](../../../backend/src/modules/audit-logs/routes/audit-log.routes.js) | AuditLogRepository |
| audit-logs | `AuditLogRepository`<br>logs() | repository | [backend/src/modules/audit-logs/repositories/audit-log.repository.js](../../../backend/src/modules/audit-logs/repositories/audit-log.repository.js) | getPool |
| excel | `importRouter` | router | [backend/src/modules/excel/routes/import.routes.js](../../../backend/src/modules/excel/routes/import.routes.js) | template, importWorkbook |
| excel | `template` | utility | [backend/src/modules/excel/services/import.service.js](../../../backend/src/modules/excel/services/import.service.js) | ExcelJS |
| excel | `importWorkbook` | module | [backend/src/modules/excel/services/import.service.js](../../../backend/src/modules/excel/services/import.service.js) | readRows, PermissionRepository, HOC_SINH, GIAO_VIEN |
| excel | `readRows` | validator | [backend/src/modules/excel/services/import.service.js](../../../backend/src/modules/excel/services/import.service.js) | ExcelJS, StudentService, TeacherService |
| excel | `ExcelJS` | library | [backend/src/modules/excel/services/import.service.js](../../../backend/src/modules/excel/services/import.service.js) | — |
| students | `StudentService`<br>save() | service | [backend/src/modules/students/services/student.service.js](../../../backend/src/modules/students/services/student.service.js) | — |
| teachers | `TeacherService`<br>save() | service | [backend/src/modules/teachers/services/teacher.service.js](../../../backend/src/modules/teachers/services/teacher.service.js) | — |
| accounts | `PermissionRepository`<br>runAsAdmin(), log() | repository | [backend/src/modules/accounts/repositories/permission.repository.js](../../../backend/src/modules/accounts/repositories/permission.repository.js) | getPool |
| config | `getPool` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) | NHAT_KY_THAO_TAC |
| MySQL | `NHAT_KY_THAO_TAC` | table | [database/schema.sql](../../../database/schema.sql) | TAI_KHOAN |
| MySQL | `TAI_KHOAN` | table | [database/schema.sql](../../../database/schema.sql) | NHAT_KY_THAO_TAC, GIAO_VIEN |
| MySQL | `HOC_SINH` | table | [database/schema.sql](../../../database/schema.sql) | — |
| MySQL | `GIAO_VIEN` | table | [database/schema.sql](../../../database/schema.sql) | TAI_KHOAN |
