# Migration MySQL

Các file đánh số dùng để cập nhật database đã có từ trước. Xem hướng dẫn database khi chọn giữa cài schema mới và cập nhật database đang dùng.

| File | Nhiệm vụ | File liên quan |
| --- | --- | --- |
| [001_academic_year_note.sql](001_academic_year_note.sql) | Bổ sung cột ghi chú năm học cho database cũ. | [schema.sql](../schema.sql), [academic-year.repository.js](../../backend/src/modules/academics/repositories/academic-year.repository.js) |
| [002_login_sessions.sql](002_login_sessions.sql) | Tạo bảng PHIEN_DANG_NHAP để lưu mã phiên đã băm, thời hạn và thời điểm thu hồi. | [schema.sql](../schema.sql), [session.service.js](../../backend/src/modules/auth/services/session.service.js) |
| [003_attendance_detail_keys.sql](003_attendance_detail_keys.sql) | Bổ sung khóa ghép để chi tiết điểm danh khớp lớp và bản ghi xếp lớp. | [schema.sql](../schema.sql), [attendance.repository.js](../../backend/src/modules/attendance/repositories/attendance.repository.js) |
| [004_student_code_format.sql](004_student_code_format.sql) | Cập nhật ràng buộc định dạng mã học sinh cho database cũ. | [schema.sql](../schema.sql), [student.service.js](../../backend/src/modules/students/services/student.service.js) |
| [005_role_permissions.sql](005_role_permissions.sql) | Tạo bảng cấu hình quyền và khởi tạo các quyền GVCN hiện có. | [schema.sql](../schema.sql), [permission.repository.js](../../backend/src/modules/accounts/repositories/permission.repository.js) |

Quay lại [Cơ sở dữ liệu](../README.md).

