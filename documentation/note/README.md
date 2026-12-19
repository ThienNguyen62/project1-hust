# Tra cứu mã nguồn theo chức năng

[Trang chính](../../README.md) · [Tài liệu](../README.md) · [Tiến độ](../status.md) · [Ví dụ đọc code](../development/read-code.md)

Xem [bản đồ module backend](../../backend/src/modules/README.md) để tìm các file cùng chức năng. Chọn nghiệp vụ ở cột đầu để đọc luồng xử lý và ca thử. Cột cuối dẫn thẳng đến mã nguồn.

## Nền tảng và giao diện

| Chức năng | Nội dung | Mã nguồn |
| --- | --- | --- |
| [Kiến trúc và điểm vào](core.md#architecture) | Điểm vào ứng dụng, cấu trúc các lớp xử lý và luồng gọi API. | [main.jsx](../../frontend/src/main.jsx), [app.js](../../backend/src/app.js) |
| [Khởi chạy và seed](core.md#local-data) | Cách chạy app và đối chiếu MySQL, migration, seed. | [start.ps1](../../start.ps1), [seed.sql](../../database/seed.sql), [scripts](../../backend/src/scripts/README.md) |
| [Dashboard và điều hướng](core.md#dashboard) | Dashboard Admin, thanh bên, chuông nhắc việc và hồ sơ cá nhân. | [AdminOverview.jsx](../../frontend/src/components/dashboard/AdminOverview.jsx), [dashboard.service.js](../../backend/src/modules/dashboard/services/dashboard.service.js) |

## Tài khoản và quyền

| Chức năng | Nội dung | Mã nguồn |
| --- | --- | --- |
| [F1.1–F1.2 · Xác thực](accounts.md#login) | Luồng đăng nhập, phiên và đăng xuất. | [auth.js](../../frontend/src/api/auth.js), [auth.controller.js](../../backend/src/modules/auth/controllers/auth.controller.js) |
| [F1.5 · Phân quyền](accounts.md#permissions) | Cấu hình quyền GVCN và gán vai trò. | [UserPermissionsPage.jsx](../../frontend/src/components/permissions/UserPermissionsPage.jsx), [permission.service.js](../../backend/src/modules/accounts/services/permission.service.js) |

## Năm học và lớp

| Chức năng | Nội dung | Mã nguồn |
| --- | --- | --- |
| [F2.1 · Năm học](../features/F2.1-school-years/README.md) | [Quy tắc F2.1](../features/F2.1-school-years/business-rules.md) và [kiểm thử](../features/F2.1-school-years/test-cases.md). | [AcademicYearsPage.jsx](../../frontend/src/components/academic-years/AcademicYearsPage.jsx), [academic-year.service.js](../../backend/src/modules/academics/services/academic-year.service.js) |
| [F2.2 · Học kỳ](school.md#semesters) | Luồng quản lý học kỳ và kiểm tra khoảng ngày. | [Semesters.jsx](../../frontend/src/components/academic-years/Semesters.jsx), [semester.service.js](../../backend/src/modules/academics/services/semester.service.js) |
| [F2.3 · Lớp học](../features/F2.3-classrooms/README.md) | Luồng quản lý lớp, bộ lọc và dữ liệu theo ngày. | [ClassroomsPage.jsx](../../frontend/src/components/classrooms/ClassroomsPage.jsx), [classroom.repository.js](../../backend/src/modules/academics/repositories/classroom.repository.js) |

## Học sinh

| Chức năng | Nội dung | Mã nguồn |
| --- | --- | --- |
| [F3.1–F3.2 · Hồ sơ học sinh](../features/F3.1-students/README.md) | Luồng CRUD và tra cứu học sinh theo vai trò. | [StudentsPage.jsx](../../frontend/src/components/students/StudentsPage.jsx), [student.repository.js](../../backend/src/modules/students/repositories/student.repository.js) |
| [F3.3–F3.4 · Xếp và chuyển lớp](../features/F3.1-students/user-guide.md) | Luồng xếp/chuyển lớp và giữ lịch sử. | [EnrollmentDialog.jsx](../../frontend/src/components/students/EnrollmentDialog.jsx), [enrollment.service.js](../../backend/src/modules/students/services/enrollment.service.js) |

## Giáo viên

| Chức năng | Nội dung | Mã nguồn |
| --- | --- | --- |
| [F4.1 · Hồ sơ giáo viên](../features/F4.1-teachers/README.md) | Luồng quản lý hồ sơ giáo viên. | [TeachersPage.jsx](../../frontend/src/components/teachers/TeachersPage.jsx), [teacher.service.js](../../backend/src/modules/teachers/services/teacher.service.js) |
| [F4.2–F4.4 · Phân công chủ nhiệm](../features/F4.2-homeroom/README.md) | Luồng phân công, thay GVCN và lịch sử theo quyền. | [HomeroomPage.jsx](../../frontend/src/components/teachers/HomeroomPage.jsx), [homeroom.service.js](../../backend/src/modules/teachers/services/homeroom.service.js) |

## Điểm danh, báo cáo và tiện ích

| Chức năng | Nội dung | Mã nguồn |
| --- | --- | --- |
| [F5 · Điểm danh](../features/F5.1-attendance/README.md) | Chọn phạm vi, C/K/P, điền tự động, lưu, chốt và lịch sử. | [AttendancePage.jsx](../../frontend/src/components/teachers/AttendancePage.jsx), [AttendancePanel.jsx](../../frontend/src/components/teachers/AttendancePanel.jsx), [attendance.service.js](../../backend/src/modules/attendance/services/attendance.service.js) |
| [F1.3–F1.4, F2.1, F6 và F7 · Tài khoản, báo cáo và tiện ích](management.md) | Tài khoản, năm hiện hành, báo cáo, nhật ký và Excel. | [management.routes.js](../../backend/src/modules/management.routes.js), [giao diện](../../frontend/src/components/management/) |

Khi thay đổi chức năng, cập nhật mục tương ứng trong bảy tài liệu trên, ghi rõ quyền, đường dẫn, API, dữ liệu và ca thử. Cập nhật bảng tra cứu và [tiến độ](../status.md) khi luồng xử lý thay đổi.
