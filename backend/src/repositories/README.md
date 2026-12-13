# Truy cập MySQL

Các file ở đây chứa SQL và giao dịch. Đối chiếu tên bảng, khóa ngoại và ràng buộc với `database/schema.sql`.

| File | Nhiệm vụ | File liên quan |
| --- | --- | --- |
| [report.repository.js](report.repository.js) | Lọc buổi đã chốt và đọc nhật ký. | [Báo cáo](../services/report.service.js) |
| [academic-year.repository.js](academic-year.repository.js) | Đọc, ghi năm học và tạo học kỳ kèm trong giao dịch khi được yêu cầu. | [academic-year.service.js](../services/academic-year.service.js), [schema.sql](../../../database/schema.sql) |
| [account.repository.js](account.repository.js) | Tìm tài khoản đăng nhập và đọc tài khoản đang hoạt động từ TAI_KHOAN. | [auth.service.js](../services/auth.service.js), [auth.controller.js](../controllers/auth.controller.js), [schema.sql](../../../database/schema.sql) |
| [attendance.repository.js](attendance.repository.js) | Lấy danh sách theo ngày, ghi kết quả, đổi trạng thái buổi và đọc/ghi nhật ký trong MySQL. | [attendance.service.js](../services/attendance.service.js), [enrollment.repository.js](enrollment.repository.js), [schema.sql](../../../database/schema.sql) |
| [classroom.repository.js](classroom.repository.js) | Đọc, ghi lớp học và tổng hợp sĩ số/GVCN theo ngày. | [classroom.service.js](../services/classroom.service.js), [dashboard.repository.js](dashboard.repository.js), [schema.sql](../../../database/schema.sql) |
| [dashboard.repository.js](dashboard.repository.js) | Truy vấn số liệu năm hiện hành, điểm danh, khối lớp và các việc cần xử lý. | [dashboard.service.js](../services/dashboard.service.js), [classroom.repository.js](classroom.repository.js), [schema.sql](../../../database/schema.sql) |
| [enrollment.repository.js](enrollment.repository.js) | Đọc lịch sử xếp lớp, khóa dữ liệu khi ghi và kiểm tra ảnh hưởng tới điểm danh. | [enrollment.service.js](../services/enrollment.service.js), [attendance.repository.js](attendance.repository.js), [schema.sql](../../../database/schema.sql) |
| [homeroom.repository.js](homeroom.repository.js) | Đọc lịch sử phân công, ghi phân công/thay GVCN và nhật ký trong giao dịch. | [homeroom.service.js](../services/homeroom.service.js), [schema.sql](../../../database/schema.sql) |
| [semester.repository.js](semester.repository.js) | Truy vấn và lưu học kỳ; phối hợp khóa dòng năm học khi ghi. | [semester.service.js](../services/semester.service.js), [schema.sql](../../../database/schema.sql) |
| [student.repository.js](student.repository.js) | Đọc, thêm, sửa, xóa hồ sơ học sinh; giới hạn danh sách GVCN theo lớp và ngày. | [student.service.js](../services/student.service.js), [schema.sql](../../../database/schema.sql) |
| [teacher.repository.js](teacher.repository.js) | Đọc và ghi hồ sơ giáo viên, gồm thông tin tài khoản liên kết khi tra cứu. | [teacher.service.js](../services/teacher.service.js), [schema.sql](../../../database/schema.sql) |
| [permission.repository.js](permission.repository.js) | Đọc quyền, lưu cấu hình và gán vai trò cùng nhật ký trong giao dịch. | [permission.service.js](../services/permission.service.js), [migration 005](../../../database/migrations/005_role_permissions.sql) |

Quay lại [Mã nguồn backend](../README.md).

