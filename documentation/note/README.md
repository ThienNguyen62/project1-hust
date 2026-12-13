# Tra cứu mã nguồn theo chức năng

[Trang chính](../../README.md) · [Tài liệu](../README.md) · [Tiến độ](../status.md) · [Ví dụ đọc code](../development/read-code.md)

Chọn nghiệp vụ ở cột đầu để đọc luồng xử lý và ca thử. Cột cuối dẫn thẳng đến mã nguồn.

## Nền tảng và giao diện

| Chức năng | Nội dung | Mã nguồn |
| --- | --- | --- |
| [Kiến trúc và điểm vào](core/architecture.md) | Điểm vào ứng dụng, cấu trúc các lớp xử lý và luồng gọi API. | [main.jsx](../../frontend/src/main.jsx), [app.js](../../backend/src/app.js) |
| [Khởi chạy và seed](core/local-data.md) | Cách chạy app và đối chiếu MySQL, migration, seed. | [start.ps1](../../start.ps1), [seed.sql](../../database/seed.sql), [scripts](../../backend/src/scripts/README.md) |
| [Dashboard và điều hướng](core/dashboard.md) | Dashboard Admin, thanh bên, chuông nhắc việc và hồ sơ cá nhân. | [AdminOverview.jsx](../../frontend/src/components/dashboard/AdminOverview.jsx), [dashboard.service.js](../../backend/src/services/dashboard.service.js) |

## Tài khoản và quyền

| Chức năng | Nội dung | Mã nguồn |
| --- | --- | --- |
| [F1.1–F1.2 · Xác thực](accounts/login.md) | Luồng đăng nhập, phiên và đăng xuất. | [auth.js](../../frontend/src/api/auth.js), [auth.controller.js](../../backend/src/controllers/auth.controller.js) |
| [F1.5 · Phân quyền](accounts/permissions.md) | Cấu hình quyền GVCN và gán vai trò. | [UserPermissionsPage.jsx](../../frontend/src/components/permissions/UserPermissionsPage.jsx), [permission.service.js](../../backend/src/services/permission.service.js) |

## Năm học và lớp

| Chức năng | Nội dung | Mã nguồn |
| --- | --- | --- |
| [F2.1 · Năm học](school/academic-years.md) | Luồng quản lý năm học và các quy tắc liên quan. | [AcademicYearsPage.jsx](../../frontend/src/components/academic-years/AcademicYearsPage.jsx), [academic-year.service.js](../../backend/src/services/academic-year.service.js) |
| [F2.2 · Học kỳ](school/semesters.md) | Luồng quản lý học kỳ và kiểm tra khoảng ngày. | [Semesters.jsx](../../frontend/src/components/academic-years/Semesters.jsx), [semester.service.js](../../backend/src/services/semester.service.js) |
| [F2.3 · Lớp học](school/classrooms.md) | Luồng quản lý lớp, bộ lọc và dữ liệu theo ngày. | [ClassroomsPage.jsx](../../frontend/src/components/classrooms/ClassroomsPage.jsx), [classroom.repository.js](../../backend/src/repositories/classroom.repository.js) |

## Học sinh

| Chức năng | Nội dung | Mã nguồn |
| --- | --- | --- |
| [F3.1–F3.2 · Hồ sơ học sinh](students/profiles.md) | Luồng CRUD và tra cứu học sinh theo vai trò. | [StudentsPage.jsx](../../frontend/src/components/students/StudentsPage.jsx), [student.repository.js](../../backend/src/repositories/student.repository.js) |
| [F3.3–F3.4 · Xếp và chuyển lớp](students/enrollment.md) | Luồng xếp/chuyển lớp và giữ lịch sử. | [EnrollmentDialog.jsx](../../frontend/src/components/students/EnrollmentDialog.jsx), [enrollment.service.js](../../backend/src/services/enrollment.service.js) |

## Giáo viên

| Chức năng | Nội dung | Mã nguồn |
| --- | --- | --- |
| [F4.1 · Hồ sơ giáo viên](teachers/profiles.md) | Luồng quản lý hồ sơ giáo viên. | [TeachersPage.jsx](../../frontend/src/components/teachers/TeachersPage.jsx), [teacher.service.js](../../backend/src/services/teacher.service.js) |
| [F4.2–F4.4 · Phân công chủ nhiệm](teachers/homeroom.md) | Luồng phân công, thay GVCN và lịch sử theo quyền. | [HomeroomPage.jsx](../../frontend/src/components/teachers/HomeroomPage.jsx), [homeroom.service.js](../../backend/src/services/homeroom.service.js) |

## Điểm danh, báo cáo và tiện ích

| Chức năng | Nội dung | Mã nguồn |
| --- | --- | --- |
| [F5 · Điểm danh](attendance/attendance.md) | Luồng chọn buổi, ghi/sửa, chốt/mở khóa và lịch sử điểm danh. | [AttendancePanel.jsx](../../frontend/src/components/teachers/AttendancePanel.jsx), [attendance.service.js](../../backend/src/services/attendance.service.js) |
| [F1.3–F1.4, F2.1, F6 và F7 · Tài khoản, báo cáo và tiện ích](management/accounts-reports-excel.md) | Tài khoản, năm hiện hành, báo cáo, nhật ký và Excel. | [management.routes.js](../../backend/src/routes/management.routes.js), [giao diện](../../frontend/src/components/management/) |

Khi bổ sung chức năng, đặt tên file theo nghiệp vụ trong thư mục tương ứng. Ghi rõ vai trò, điểm vào trên web, API, bảng dữ liệu, quy tắc, ca thử và kết quả. Cập nhật mục lục cùng nhật ký khi thay đổi luồng xử lý.
