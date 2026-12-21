# Đối chiếu sơ đồ gói với mã nguồn

Các đường dẫn tính từ thư mục gốc dự án. Tên gói ngoài cùng tương ứng với [frontend/src](../../../frontend/src/), [backend/src](../../../backend/src/) và cơ sở dữ liệu MySQL. Mỗi dòng dưới đây tương ứng một thành phần hoặc một tên trong ô nhóm. Phần tử `mysql2/promise` được đối chiếu tại nơi import và [khai báo thư viện](../../../backend/package.json). Tên bảng được đối chiếu theo lệnh `CREATE TABLE` trong lược đồ SQL.

Các mũi tên mô tả phụ thuộc trực tiếp hoặc qua router, dịch vụ hay kết nối được truyền vào. Các nhánh HTTP được nhận diện theo tiền tố trong [app.js](../../../backend/src/app.js) và [management.routes.js](../../../backend/src/modules/management.routes.js). Không suy diễn quan hệ kế thừa hoặc hợp thành từ việc import.

## 4.3.1 Tổng quan kiến trúc hệ thống (UC01–UC11)

[Sơ đồ nguồn](plantuml/4.3.1-overview.puml) · [Ảnh SVG](svg/4.3.1-overview.svg)

`app.js` khởi tạo các đối tượng với `getPool` và gắn router. Các phụ thuộc đi qua đối tượng được truyền vào cũng được tính, kể cả khi tệp gọi không trực tiếp import đối tượng đó.

**Đường dẫn chính** — `/api`, `/api/management`.

| Thành phần | Vai trò trên hình | Tệp hoặc thư mục đối chiếu |
|---|---|---|
| `App.jsx` | module | [frontend/src/App.jsx](../../../frontend/src/App.jsx) |
| `Dashboard.jsx` | module | [frontend/src/Dashboard.jsx](../../../frontend/src/Dashboard.jsx) |
| `navigation.js` | module | [frontend/src/navigation.js](../../../frontend/src/navigation.js) |
| `components` | module | [frontend/src/components](../../../frontend/src/components) |
| `useNavigationGuard.js` | hook | [frontend/src/hooks/useNavigationGuard.js](../../../frontend/src/hooks/useNavigationGuard.js) |
| `api` | module | [frontend/src/api](../../../frontend/src/api) |
| `app.js` | module | [backend/src/app.js](../../../backend/src/app.js) |
| `modules/auth` | module | [backend/src/modules/auth](../../../backend/src/modules/auth) |
| `modules/accounts` | module | [backend/src/modules/accounts](../../../backend/src/modules/accounts) |
| `modules/academics` | module | [backend/src/modules/academics](../../../backend/src/modules/academics) |
| `modules/students` | module | [backend/src/modules/students](../../../backend/src/modules/students) |
| `modules/teachers` | module | [backend/src/modules/teachers](../../../backend/src/modules/teachers) |
| `modules/attendance` | module | [backend/src/modules/attendance](../../../backend/src/modules/attendance) |
| `modules/dashboard` | module | [backend/src/modules/dashboard](../../../backend/src/modules/dashboard) |
| `modules/notifications` | module | [backend/src/modules/notifications](../../../backend/src/modules/notifications) |
| `modules/reports` | module | [backend/src/modules/reports](../../../backend/src/modules/reports) |
| `modules/excel` | module | [backend/src/modules/excel](../../../backend/src/modules/excel) |
| `modules/audit-logs` | module | [backend/src/modules/audit-logs](../../../backend/src/modules/audit-logs) |
| `shared/http` | module | [backend/src/shared/http](../../../backend/src/shared/http) |
| `shared/validators` | module | [backend/src/shared/validators](../../../backend/src/shared/validators) |
| `shared/errors` | module | [backend/src/shared/errors](../../../backend/src/shared/errors) |
| `config/database.js` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) |
| `mysql2/promise` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) |
| `schema.sql` | schema | [database/schema.sql](../../../database/schema.sql) |

## 4.3.2 Xác thực, tài khoản và phân quyền (UC01, UC02)

[Sơ đồ nguồn](plantuml/4.3.2-auth-authorization.puml) · [Ảnh SVG](svg/4.3.2-auth-authorization.svg)

`createAuthController` nhận `AuthService`, đối tượng tài khoản, quyền và năm hiện hành. `auth.controller.js` vừa cung cấp hàm xử lý đăng nhập vừa cung cấp middleware. `session.service.js` dùng trực tiếp `getPool`.

**Đường dẫn chính** — `/api/auth/login`, `/api/auth/me`, `/api/auth/logout`, `/api/management/password`, `/api/management/accounts`, `/api/permissions/roles/:role`, `/api/permissions/accounts/:id/role`.

| Thành phần | Vai trò trên hình | Tệp hoặc thư mục đối chiếu |
|---|---|---|
| `LoginPage.jsx` | component | [frontend/src/components/login/LoginPage.jsx](../../../frontend/src/components/login/LoginPage.jsx) |
| `ProtectedDashboard.jsx` | component | [frontend/src/components/dashboard/ProtectedDashboard.jsx](../../../frontend/src/components/dashboard/ProtectedDashboard.jsx) |
| `Accounts.jsx` | component | [frontend/src/components/management/Accounts.jsx](../../../frontend/src/components/management/Accounts.jsx) |
| `UserPermissionsPage.jsx` | component | [frontend/src/components/permissions/UserPermissionsPage.jsx](../../../frontend/src/components/permissions/UserPermissionsPage.jsx) |
| `auth.js` | module | [frontend/src/api/auth.js](../../../frontend/src/api/auth.js) |
| `management.js` | module | [frontend/src/api/management.js](../../../frontend/src/api/management.js) |
| `school-records.js` | module | [frontend/src/api/school-records.js](../../../frontend/src/api/school-records.js) |
| `auth.routes.js` | module | [backend/src/modules/auth/routes/auth.routes.js](../../../backend/src/modules/auth/routes/auth.routes.js) |
| `account.routes.js` | module | [backend/src/modules/accounts/routes/account.routes.js](../../../backend/src/modules/accounts/routes/account.routes.js) |
| `permission.routes.js` | module | [backend/src/modules/accounts/routes/permission.routes.js](../../../backend/src/modules/accounts/routes/permission.routes.js) |
| `auth.controller.js` | middleware | [backend/src/modules/auth/controllers/auth.controller.js](../../../backend/src/modules/auth/controllers/auth.controller.js) |
| `account.service.js` | service | [backend/src/modules/accounts/services/account.service.js](../../../backend/src/modules/accounts/services/account.service.js) |
| `permission.service.js` | service | [backend/src/modules/accounts/services/permission.service.js](../../../backend/src/modules/accounts/services/permission.service.js) |
| `auth.service.js` | service | [backend/src/modules/auth/services/auth.service.js](../../../backend/src/modules/auth/services/auth.service.js) |
| `session.service.js` | service | [backend/src/modules/auth/services/session.service.js](../../../backend/src/modules/auth/services/session.service.js) |
| `account.repository.js` | repository | [backend/src/modules/accounts/repositories/account.repository.js](../../../backend/src/modules/accounts/repositories/account.repository.js) |
| `permission.repository.js` | repository | [backend/src/modules/accounts/repositories/permission.repository.js](../../../backend/src/modules/accounts/repositories/permission.repository.js) |
| `database.js` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) |
| `mysql2/promise` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) |
| `TAI_KHOAN` | table | [database/schema.sql](../../../database/schema.sql) |
| `PHIEN_DANG_NHAP` | table | [database/schema.sql](../../../database/schema.sql) |
| `VAI_TRO` | table | [database/schema.sql](../../../database/schema.sql) |
| `VAI_TRO_QUYEN` | table | [database/schema.sql](../../../database/schema.sql) |
| `GIAO_VIEN` | table | [database/schema.sql](../../../database/schema.sql) |

## 4.3.3 Quản lý năm học, học kỳ và lớp học (UC03)

[Sơ đồ nguồn](plantuml/4.3.3-school-management.puml) · [Ảnh SVG](svg/4.3.3-school-management.svg)

`academic-year.routes.js` khởi tạo `AcademicYearService` với `AcademicYearRepository`. `academics.routes.js` truyền `SemesterService` và `ClassroomService` cho `recordRouter`. `current-year.routes.js` được gắn qua `management.routes.js`.

**Đường dẫn chính** — `/api/academic-years`, `/api/academic-years/:yearId/semesters`, `/api/academic-years/:yearId/classes`, `/api/management/current/:id`.

| Thành phần | Vai trò trên hình | Tệp hoặc thư mục đối chiếu |
|---|---|---|
| `AcademicYearsPage.jsx` | component | [frontend/src/components/academic-years/AcademicYearsPage.jsx](../../../frontend/src/components/academic-years/AcademicYearsPage.jsx) |
| `Semesters.jsx` | component | [frontend/src/components/academic-years/Semesters.jsx](../../../frontend/src/components/academic-years/Semesters.jsx) |
| `ClassroomsPage.jsx` | component | [frontend/src/components/classrooms/ClassroomsPage.jsx](../../../frontend/src/components/classrooms/ClassroomsPage.jsx) |
| `academic-years.js` | module | [frontend/src/api/academic-years.js](../../../frontend/src/api/academic-years.js) |
| `management.js` | module | [frontend/src/api/management.js](../../../frontend/src/api/management.js) |
| `school-records.js` | module | [frontend/src/api/school-records.js](../../../frontend/src/api/school-records.js) |
| `academics.routes.js` | module | [backend/src/modules/academics/routes/academics.routes.js](../../../backend/src/modules/academics/routes/academics.routes.js) |
| `academic-year.routes.js` | module | [backend/src/modules/academics/routes/academic-year.routes.js](../../../backend/src/modules/academics/routes/academic-year.routes.js) |
| `academic-year.controller.js` | module | [backend/src/modules/academics/controllers/academic-year.controller.js](../../../backend/src/modules/academics/controllers/academic-year.controller.js) |
| `record.routes.js` | module | [backend/src/shared/http/record.routes.js](../../../backend/src/shared/http/record.routes.js) |
| `current-year.routes.js` | module | [backend/src/modules/academics/routes/current-year.routes.js](../../../backend/src/modules/academics/routes/current-year.routes.js) |
| `academic-year.service.js` | service | [backend/src/modules/academics/services/academic-year.service.js](../../../backend/src/modules/academics/services/academic-year.service.js) |
| `semester.service.js` | service | [backend/src/modules/academics/services/semester.service.js](../../../backend/src/modules/academics/services/semester.service.js) |
| `classroom.service.js` | service | [backend/src/modules/academics/services/classroom.service.js](../../../backend/src/modules/academics/services/classroom.service.js) |
| `current-year.service.js` | service | [backend/src/modules/academics/services/current-year.service.js](../../../backend/src/modules/academics/services/current-year.service.js) |
| `academic-year.repository.js` | repository | [backend/src/modules/academics/repositories/academic-year.repository.js](../../../backend/src/modules/academics/repositories/academic-year.repository.js) |
| `semester.repository.js` | repository | [backend/src/modules/academics/repositories/semester.repository.js](../../../backend/src/modules/academics/repositories/semester.repository.js) |
| `classroom.repository.js` | repository | [backend/src/modules/academics/repositories/classroom.repository.js](../../../backend/src/modules/academics/repositories/classroom.repository.js) |
| `permission.repository.js` | repository | [backend/src/modules/accounts/repositories/permission.repository.js](../../../backend/src/modules/accounts/repositories/permission.repository.js) |
| `database.js` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) |
| `mysql2/promise` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) |
| `NAM_HOC` | table | [database/schema.sql](../../../database/schema.sql) |
| `HOC_KY` | table | [database/schema.sql](../../../database/schema.sql) |
| `LOP_HOC` | table | [database/schema.sql](../../../database/schema.sql) |
| `NHAT_KY_THAO_TAC` | table | [database/schema.sql](../../../database/schema.sql) |

## 4.3.4 Quản lý học sinh và xếp lớp (UC04, UC05)

[Sơ đồ nguồn](plantuml/4.3.4-students.puml) · [Ảnh SVG](svg/4.3.4-students.svg)

`app.js` bảo vệ `/api/students` bằng `requireSession` và `requireAdmin`. `student.routes.js` kiểm tra `students.read` riêng cho GVCN. `enrollment.routes.js` gọi dịch vụ chuyển lớp ngoài các thao tác do `recordRouter` cung cấp.

**Đường dẫn chính** — `/api/students`, `/api/homeroom/students`, `/api/students/:studentId/enrollments`, `/api/students/:studentId/enrollments/transfer`.

| Thành phần | Vai trò trên hình | Tệp hoặc thư mục đối chiếu |
|---|---|---|
| `StudentsPage.jsx` | component | [frontend/src/components/students/StudentsPage.jsx](../../../frontend/src/components/students/StudentsPage.jsx) |
| `SchoolRecords.jsx` | component | [frontend/src/components/shared/SchoolRecords.jsx](../../../frontend/src/components/shared/SchoolRecords.jsx) |
| `HomeroomPage.jsx` | component | [frontend/src/components/teachers/HomeroomPage.jsx](../../../frontend/src/components/teachers/HomeroomPage.jsx) |
| `EnrollmentDialog.jsx` | component | [frontend/src/components/students/EnrollmentDialog.jsx](../../../frontend/src/components/students/EnrollmentDialog.jsx) |
| `school-records.js` | module | [frontend/src/api/school-records.js](../../../frontend/src/api/school-records.js) |
| `student.routes.js` | module | [backend/src/modules/students/routes/student.routes.js](../../../backend/src/modules/students/routes/student.routes.js) |
| `enrollment.routes.js` | module | [backend/src/modules/students/routes/enrollment.routes.js](../../../backend/src/modules/students/routes/enrollment.routes.js) |
| `record.routes.js` | module | [backend/src/shared/http/record.routes.js](../../../backend/src/shared/http/record.routes.js) |
| `student.service.js` | service | [backend/src/modules/students/services/student.service.js](../../../backend/src/modules/students/services/student.service.js) |
| `enrollment.service.js` | service | [backend/src/modules/students/services/enrollment.service.js](../../../backend/src/modules/students/services/enrollment.service.js) |
| `date.validator.js` | module | [backend/src/shared/validators/date.validator.js](../../../backend/src/shared/validators/date.validator.js) |
| `student.repository.js` | repository | [backend/src/modules/students/repositories/student.repository.js](../../../backend/src/modules/students/repositories/student.repository.js) |
| `enrollment.repository.js` | repository | [backend/src/modules/students/repositories/enrollment.repository.js](../../../backend/src/modules/students/repositories/enrollment.repository.js) |
| `database.js` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) |
| `mysql2/promise` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) |
| `HOC_SINH` | table | [database/schema.sql](../../../database/schema.sql) |
| `XEP_LOP` | table | [database/schema.sql](../../../database/schema.sql) |
| `LOP_HOC` | table | [database/schema.sql](../../../database/schema.sql) |
| `NAM_HOC` | table | [database/schema.sql](../../../database/schema.sql) |
| `PHAN_CONG_CHU_NHIEM` | table | [database/schema.sql](../../../database/schema.sql) |
| `BUOI_DIEM_DANH` | table | [database/schema.sql](../../../database/schema.sql) |
| `CHI_TIET_DIEM_DANH` | table | [database/schema.sql](../../../database/schema.sql) |
| `NHAT_KY_THAO_TAC` | table | [database/schema.sql](../../../database/schema.sql) |

## 4.3.5 Quản lý giáo viên và phân công chủ nhiệm (UC06, UC07)

[Sơ đồ nguồn](plantuml/4.3.5-teachers.puml) · [Ảnh SVG](svg/4.3.5-teachers.svg)

`teacher.routes.js` tạo hai dịch vụ với repository tương ứng. `homeroomRouter` xử lý việc thay giáo viên. `exportHomeroom` sử dụng `classrooms.list` từ đối tượng do `app.js` truyền vào.

**Đường dẫn chính** — `/api/teachers`, `/api/homeroom-assignments`, `/api/homeroom-assignments/:id/replacement`, `/api/management/homeroom/excel`.

| Thành phần | Vai trò trên hình | Tệp hoặc thư mục đối chiếu |
|---|---|---|
| `TeachersPage.jsx` | component | [frontend/src/components/teachers/TeachersPage.jsx](../../../frontend/src/components/teachers/TeachersPage.jsx) |
| `SchoolRecords.jsx` | component | [frontend/src/components/shared/SchoolRecords.jsx](../../../frontend/src/components/shared/SchoolRecords.jsx) |
| `HomeroomPage.jsx` | component | [frontend/src/components/teachers/HomeroomPage.jsx](../../../frontend/src/components/teachers/HomeroomPage.jsx) |
| `HomeroomDialog.jsx` | component | [frontend/src/components/teachers/HomeroomDialog.jsx](../../../frontend/src/components/teachers/HomeroomDialog.jsx) |
| `ClassSelection.jsx` | component | [frontend/src/components/teachers/ClassSelection.jsx](../../../frontend/src/components/teachers/ClassSelection.jsx) |
| `school-records.js` | module | [frontend/src/api/school-records.js](../../../frontend/src/api/school-records.js) |
| `management.js` | module | [frontend/src/api/management.js](../../../frontend/src/api/management.js) |
| `teacher.routes.js` | module | [backend/src/modules/teachers/routes/teacher.routes.js](../../../backend/src/modules/teachers/routes/teacher.routes.js) |
| `record.routes.js` | module | [backend/src/shared/http/record.routes.js](../../../backend/src/shared/http/record.routes.js) |
| `homeroom.routes.js` | module | [backend/src/modules/teachers/routes/homeroom.routes.js](../../../backend/src/modules/teachers/routes/homeroom.routes.js) |
| `teacher.service.js` | service | [backend/src/modules/teachers/services/teacher.service.js](../../../backend/src/modules/teachers/services/teacher.service.js) |
| `homeroom.service.js` | service | [backend/src/modules/teachers/services/homeroom.service.js](../../../backend/src/modules/teachers/services/homeroom.service.js) |
| `management.routes.js` | module | [backend/src/modules/management.routes.js](../../../backend/src/modules/management.routes.js) |
| `export.service.js` | module | [backend/src/modules/excel/services/export.service.js](../../../backend/src/modules/excel/services/export.service.js) |
| `teacher.repository.js` | repository | [backend/src/modules/teachers/repositories/teacher.repository.js](../../../backend/src/modules/teachers/repositories/teacher.repository.js) |
| `homeroom.repository.js` | repository | [backend/src/modules/teachers/repositories/homeroom.repository.js](../../../backend/src/modules/teachers/repositories/homeroom.repository.js) |
| `classroom.repository.js` | repository | [backend/src/modules/academics/repositories/classroom.repository.js](../../../backend/src/modules/academics/repositories/classroom.repository.js) |
| `database.js` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) |
| `mysql2/promise` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) |
| `GIAO_VIEN` | table | [database/schema.sql](../../../database/schema.sql) |
| `TAI_KHOAN` | table | [database/schema.sql](../../../database/schema.sql) |
| `PHAN_CONG_CHU_NHIEM` | table | [database/schema.sql](../../../database/schema.sql) |
| `NAM_HOC` | table | [database/schema.sql](../../../database/schema.sql) |
| `LOP_HOC` | table | [database/schema.sql](../../../database/schema.sql) |
| `NHAT_KY_THAO_TAC` | table | [database/schema.sql](../../../database/schema.sql) |

## 4.3.6 Quản lý điểm danh (UC08)

[Sơ đồ nguồn](plantuml/4.3.6-attendance.puml) · [Ảnh SVG](svg/4.3.6-attendance.svg)

`attendanceRouter` gắn `findScope`, `listHistory`, `save`, `lock`, `unlock` qua `createAttendanceController`. Các quyền ghi, chốt và lịch sử được kiểm tra riêng. Mở khóa yêu cầu `requireAdmin`.

**Đường dẫn chính** — `/api/attendance/scope`, `/api/attendance/history`, `/api/attendance/results`, `/api/attendance/lock`, `/api/attendance/unlock`.

| Thành phần | Vai trò trên hình | Tệp hoặc thư mục đối chiếu |
|---|---|---|
| `AttendancePage.jsx` | component | [frontend/src/components/teachers/AttendancePage.jsx](../../../frontend/src/components/teachers/AttendancePage.jsx) |
| `AttendancePanel.jsx` | component | [frontend/src/components/teachers/AttendancePanel.jsx](../../../frontend/src/components/teachers/AttendancePanel.jsx) |
| `school-records.js` | module | [frontend/src/api/school-records.js](../../../frontend/src/api/school-records.js) |
| `attendance.routes.js` | module | [backend/src/modules/attendance/routes/attendance.routes.js](../../../backend/src/modules/attendance/routes/attendance.routes.js) |
| `auth.controller.js` | middleware | [backend/src/modules/auth/controllers/auth.controller.js](../../../backend/src/modules/auth/controllers/auth.controller.js) |
| `attendance.controller.js` | controller | [backend/src/modules/attendance/controllers/attendance.controller.js](../../../backend/src/modules/attendance/controllers/attendance.controller.js) |
| `input.validator.js` | module | [backend/src/shared/validators/input.validator.js](../../../backend/src/shared/validators/input.validator.js) |
| `attendance.service.js` | service | [backend/src/modules/attendance/services/attendance.service.js](../../../backend/src/modules/attendance/services/attendance.service.js) |
| `date.validator.js` | module | [backend/src/shared/validators/date.validator.js](../../../backend/src/shared/validators/date.validator.js) |
| `record-error.js` | module | [backend/src/shared/errors/record-error.js](../../../backend/src/shared/errors/record-error.js) |
| `attendance.repository.js` | repository | [backend/src/modules/attendance/repositories/attendance.repository.js](../../../backend/src/modules/attendance/repositories/attendance.repository.js) |
| `database.js` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) |
| `mysql2/promise` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) |
| `BUOI_DIEM_DANH` | table | [database/schema.sql](../../../database/schema.sql) |
| `CHI_TIET_DIEM_DANH` | table | [database/schema.sql](../../../database/schema.sql) |
| `NHAT_KY_THAO_TAC` | table | [database/schema.sql](../../../database/schema.sql) |
| `LOP_HOC` | table | [database/schema.sql](../../../database/schema.sql) |
| `HOC_SINH` | table | [database/schema.sql](../../../database/schema.sql) |
| `XEP_LOP` | table | [database/schema.sql](../../../database/schema.sql) |
| `PHAN_CONG_CHU_NHIEM` | table | [database/schema.sql](../../../database/schema.sql) |

## 4.3.7 Theo dõi tổng quan, thống kê và báo cáo (UC09)

[Sơ đồ nguồn](plantuml/4.3.7-reports.puml) · [Ảnh SVG](svg/4.3.7-reports.svg)

`dashboardRouter` nhận hai dịch vụ. `NotificationService.header` gọi `dashboard.overview` cho Admin. `reportRouter` dùng `reports.report` cho cả JSON và `exportReport`.

**Đường dẫn chính** — `/api/dashboard/overview`, `/api/dashboard/header`, `/api/management/options`, `/api/management/report`, `/api/management/excel`.

| Thành phần | Vai trò trên hình | Tệp hoặc thư mục đối chiếu |
|---|---|---|
| `AdminOverview.jsx` | component | [frontend/src/components/dashboard/AdminOverview.jsx](../../../frontend/src/components/dashboard/AdminOverview.jsx) |
| `OverviewCharts.jsx` | component | [frontend/src/components/dashboard/OverviewCharts.jsx](../../../frontend/src/components/dashboard/OverviewCharts.jsx) |
| `HeaderActions.jsx` | component | [frontend/src/components/dashboard/HeaderActions.jsx](../../../frontend/src/components/dashboard/HeaderActions.jsx) |
| `Reports.jsx` | component | [frontend/src/components/management/Reports.jsx](../../../frontend/src/components/management/Reports.jsx) |
| `Common.jsx` | component | [frontend/src/components/management/Common.jsx](../../../frontend/src/components/management/Common.jsx) |
| `school-records.js` | module | [frontend/src/api/school-records.js](../../../frontend/src/api/school-records.js) |
| `management.js` | module | [frontend/src/api/management.js](../../../frontend/src/api/management.js) |
| `dashboard.routes.js` | module | [backend/src/modules/dashboard/routes/dashboard.routes.js](../../../backend/src/modules/dashboard/routes/dashboard.routes.js) |
| `report.routes.js` | module | [backend/src/modules/reports/routes/report.routes.js](../../../backend/src/modules/reports/routes/report.routes.js) |
| `dashboard.service.js` | service | [backend/src/modules/dashboard/services/dashboard.service.js](../../../backend/src/modules/dashboard/services/dashboard.service.js) |
| `notification.service.js` | service | [backend/src/modules/notifications/services/notification.service.js](../../../backend/src/modules/notifications/services/notification.service.js) |
| `report.service.js` | service | [backend/src/modules/reports/services/report.service.js](../../../backend/src/modules/reports/services/report.service.js) |
| `export.service.js` | module | [backend/src/modules/excel/services/export.service.js](../../../backend/src/modules/excel/services/export.service.js) |
| `dashboard.repository.js` | repository | [backend/src/modules/dashboard/repositories/dashboard.repository.js](../../../backend/src/modules/dashboard/repositories/dashboard.repository.js) |
| `notification.repository.js` | repository | [backend/src/modules/notifications/repositories/notification.repository.js](../../../backend/src/modules/notifications/repositories/notification.repository.js) |
| `report.repository.js` | repository | [backend/src/modules/reports/repositories/report.repository.js](../../../backend/src/modules/reports/repositories/report.repository.js) |
| `database.js` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) |
| `mysql2/promise` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) |
| `LOP_HOC` | table | [database/schema.sql](../../../database/schema.sql) |
| `HOC_SINH` | table | [database/schema.sql](../../../database/schema.sql) |
| `XEP_LOP` | table | [database/schema.sql](../../../database/schema.sql) |
| `NAM_HOC` | table | [database/schema.sql](../../../database/schema.sql) |
| `HOC_KY` | table | [database/schema.sql](../../../database/schema.sql) |
| `BUOI_DIEM_DANH` | table | [database/schema.sql](../../../database/schema.sql) |
| `CHI_TIET_DIEM_DANH` | table | [database/schema.sql](../../../database/schema.sql) |
| `PHAN_CONG_CHU_NHIEM` | table | [database/schema.sql](../../../database/schema.sql) |

## 4.3.8 Nhật ký thao tác và nhập dữ liệu (UC10, UC11)

[Sơ đồ nguồn](plantuml/4.3.8-utilities.puml) · [Ảnh SVG](svg/4.3.8-utilities.svg)

`auditRouter` nhận `AuditLogRepository`. `importRouter` nhận `PermissionRepository`. `importWorkbook` chọn dịch vụ kiểm tra theo loại tệp, dùng `runAsAdmin` để truy cập MySQL và `log` để ghi nhật ký.

**Đường dẫn chính** — `/api/management/logs`, `/api/management/template/:kind`, `/api/management/import/:kind`.

| Thành phần | Vai trò trên hình | Tệp hoặc thư mục đối chiếu |
|---|---|---|
| `Utilities.jsx` | component | [frontend/src/components/management/Utilities.jsx](../../../frontend/src/components/management/Utilities.jsx) |
| `Common.jsx` | component | [frontend/src/components/management/Common.jsx](../../../frontend/src/components/management/Common.jsx) |
| `management.js` | module | [frontend/src/api/management.js](../../../frontend/src/api/management.js) |
| `management.routes.js` | module | [backend/src/modules/management.routes.js](../../../backend/src/modules/management.routes.js) |
| `auth.controller.js` | middleware | [backend/src/modules/auth/controllers/auth.controller.js](../../../backend/src/modules/auth/controllers/auth.controller.js) |
| `audit-log.routes.js` | module | [backend/src/modules/audit-logs/routes/audit-log.routes.js](../../../backend/src/modules/audit-logs/routes/audit-log.routes.js) |
| `import.routes.js` | module | [backend/src/modules/excel/routes/import.routes.js](../../../backend/src/modules/excel/routes/import.routes.js) |
| `import.service.js` | service | [backend/src/modules/excel/services/import.service.js](../../../backend/src/modules/excel/services/import.service.js) |
| `student.service.js` | service | [backend/src/modules/students/services/student.service.js](../../../backend/src/modules/students/services/student.service.js) |
| `teacher.service.js` | service | [backend/src/modules/teachers/services/teacher.service.js](../../../backend/src/modules/teachers/services/teacher.service.js) |
| `permission.repository.js` | repository | [backend/src/modules/accounts/repositories/permission.repository.js](../../../backend/src/modules/accounts/repositories/permission.repository.js) |
| `audit-log.repository.js` | repository | [backend/src/modules/audit-logs/repositories/audit-log.repository.js](../../../backend/src/modules/audit-logs/repositories/audit-log.repository.js) |
| `database.js` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) |
| `mysql2/promise` | module | [backend/src/config/database.js](../../../backend/src/config/database.js) |
| `NHAT_KY_THAO_TAC` | table | [database/schema.sql](../../../database/schema.sql) |
| `TAI_KHOAN` | table | [database/schema.sql](../../../database/schema.sql) |
| `HOC_SINH` | table | [database/schema.sql](../../../database/schema.sql) |
| `GIAO_VIEN` | table | [database/schema.sql](../../../database/schema.sql) |
