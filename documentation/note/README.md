# Mục lục ghi chú kỹ thuật

## Bản đồ file để đọc code

| File | Nhiệm vụ | File liên quan |
| --- | --- | --- |
| [note14.md](note14.md) | Tài khoản, năm hiện hành, báo cáo, nhật ký và Excel. | [management.routes.js](../../backend/src/routes/management.routes.js), [giao diện](../../frontend/src/components/management/) |
| [note1.md](note1.md) | Điểm vào ứng dụng, cấu trúc các lớp xử lý và luồng gọi API. | [main.jsx](../../frontend/src/main.jsx), [app.js](../../backend/src/app.js) |
| [note10.md](note10.md) | Luồng phân công, thay GVCN và lịch sử theo quyền. | [HomeroomPage.jsx](../../frontend/src/components/teachers/HomeroomPage.jsx), [homeroom.service.js](../../backend/src/services/homeroom.service.js) |
| [note11.md](note11.md) | Dashboard Admin, thanh bên, chuông nhắc việc và hồ sơ cá nhân. | [AdminOverview.jsx](../../frontend/src/components/dashboard/AdminOverview.jsx), [dashboard.service.js](../../backend/src/services/dashboard.service.js) |
| [note12.md](note12.md) | Luồng chọn buổi, ghi/sửa, chốt/mở khóa và lịch sử điểm danh. | [AttendancePanel.jsx](../../frontend/src/components/teachers/AttendancePanel.jsx), [attendance.service.js](../../backend/src/services/attendance.service.js) |
| [note2.md](note2.md) | Luồng quản lý năm học và các quy tắc liên quan. | [AcademicYearsPage.jsx](../../frontend/src/components/academic-years/AcademicYearsPage.jsx), [academic-year.service.js](../../backend/src/services/academic-year.service.js) |
| [note3.md](note3.md) | Luồng quản lý học kỳ và kiểm tra khoảng ngày. | [Semesters.jsx](../../frontend/src/components/academic-years/Semesters.jsx), [semester.service.js](../../backend/src/services/semester.service.js) |
| [note4.md](note4.md) | Luồng quản lý lớp, bộ lọc và dữ liệu theo ngày. | [ClassroomsPage.jsx](../../frontend/src/components/classrooms/ClassroomsPage.jsx), [classroom.repository.js](../../backend/src/repositories/classroom.repository.js) |
| [note5.md](note5.md) | Cách chạy app và đối chiếu MySQL, migration, seed. | [start.ps1](../../start.ps1), [seed.sql](../../database/seed.sql), [scripts](../../backend/src/scripts/README.md) |
| [note6.md](note6.md) | Luồng đăng nhập, phiên và đăng xuất. | [auth.js](../../frontend/src/api/auth.js), [auth.controller.js](../../backend/src/controllers/auth.controller.js) |
| [note7.md](note7.md) | Luồng CRUD và tra cứu học sinh theo vai trò. | [StudentsPage.jsx](../../frontend/src/components/students/StudentsPage.jsx), [student.repository.js](../../backend/src/repositories/student.repository.js) |
| [note8.md](note8.md) | Luồng xếp/chuyển lớp và giữ lịch sử. | [EnrollmentDialog.jsx](../../frontend/src/components/students/EnrollmentDialog.jsx), [enrollment.service.js](../../backend/src/services/enrollment.service.js) |
| [note9.md](note9.md) | Luồng quản lý hồ sơ giáo viên. | [TeachersPage.jsx](../../frontend/src/components/teachers/TeachersPage.jsx), [teacher.service.js](../../backend/src/services/teacher.service.js) |

Quay lại [Tài liệu dự án](../README.md).


Mở note theo chức năng, sau đó chỉ đối chiếu các file nằm trên luồng cần sửa. Đề cương mô tả nghiệp vụ dự kiến. Các note ghi hiện trạng triển khai và chỉ rõ phần còn thiếu.

| Khi nhắc tới | Đọc trước |
| --- | --- |
| Kiến trúc, route, API, xác thực, thêm màn hình mới | [Note 1 · Kiến trúc và điểm vào](note1.md) |
| F2.1, năm học, ghi chú, năm hiện hành | [Note 2 · Quản lý năm học](note2.md) |
| F2.2, học kỳ I/II, trùng hoặc chồng ngày | [Note 3 · Quản lý học kỳ](note3.md) |
| F2.3, lớp học, mã lớp, tìm kiếm, lọc và phân trang | [Note 4 · Quản lý lớp học](note4.md) |
| Chạy app, MySQL, migration, seed, lỗi 404/500 | [Note 5 · Vận hành và dữ liệu mẫu](note5.md) |
| F1.1, F1.2, đăng nhập, phiên và đăng xuất | [Note 6 · Xác thực](note6.md) |
| F3.1, F3.2, hồ sơ học sinh, tìm mã/tên và lọc năm học/lớp | [Note 7 · Quản lý hồ sơ học sinh](note7.md) |
| F3.3, F3.4, xếp lớp, chuyển lớp, lịch sử và khoảng hiệu lực | [Note 8 · Xếp lớp và chuyển lớp](note8.md) |
| F4.1, hồ sơ giáo viên và tài khoản liên kết | [Note 9 · Quản lý hồ sơ giáo viên](note9.md) |
| F4.2–F4.4, phân công, thay GVCN và tra cứu lịch sử | [Note 10 · Phân công chủ nhiệm](note10.md) |
| Dashboard Admin, năm hiện tại, chỉ số và công việc | [Note 11 · Dashboard Admin](note11.md) |
| F1.3–F1.4, F2.1, F6 và F7 | [Note 14 · Các chức năng MVP và kiểm thử](note14.md) |
| F1.5, cấu hình quyền GVCN và gán vai trò | [Note 13 · Phân quyền người dùng](note13.md) |
| F5.1–F5.5, chọn phạm vi, ghi/sửa, chốt/mở khóa và lịch sử điểm danh | [Note 12 · Quản lý điểm danh](note12.md) |

Khi bổ sung nghiệp vụ, tạo note theo số tiếp theo và cập nhật mục lục. Mỗi note ghi điểm vào, luồng xử lý, hợp đồng API, bảng liên quan, quy tắc, ca kiểm tra và phần còn thiếu. Khi đổi hành vi hoặc tên file, cập nhật note tương ứng.

Xem [tiến độ hiện tại](../status.md) khi bắt đầu phiên mới. Tài liệu gốc gồm [đề cương](../requirements.md), [thiết kế cơ sở dữ liệu](../database.md) và [README dự án](../../README.md). Các note này được đối chiếu với mã nguồn hiện tại, chưa thay thế tài liệu cài đặt.
