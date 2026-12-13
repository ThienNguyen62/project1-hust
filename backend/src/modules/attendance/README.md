# Điểm danh

[Danh sách module](../README.md) · [Ghi chú nghiệp vụ](../../../../documentation/note/attendance/attendance.md)

## Luồng xử lý

Theo luồng lưu từ attendance.routes.js đến controller, phương thức save của service rồi writeResult của repository. Buổi đã chốt phải được Admin mở lại trước khi sửa.

- API sau tiền tố `/api` gồm /attendance/scope, /attendance/results, /attendance/lock, /attendance/unlock, /attendance/history.
- Dữ liệu liên quan — BUOI_DIEM_DANH, CHI_TIET_DIEM_DANH, XEP_LOP, NHAT_KY_THAO_TAC.

## Vai trò từng file

| Thư mục | File | Công việc |
| --- | --- | --- |
| `routes/` | [attendance.routes.js](routes/attendance.routes.js) | Kiểm tra quyền xem, ghi, chốt, mở khóa và tra cứu lịch sử điểm danh. |
| `controllers/` | [attendance.controller.js](controllers/attendance.controller.js) | Đọc lớp, ngày, buổi và trả kết quả điểm danh kèm các thao tác người dùng được phép thực hiện. |
| `services/` | [attendance.service.js](services/attendance.service.js) | Kiểm tra quyền và danh sách học sinh trước khi ghi, sửa, chốt hoặc mở khóa buổi điểm danh. |
| `repositories/` | [attendance.repository.js](repositories/attendance.repository.js) | Lấy danh sách học sinh đúng ngày, lưu kết quả điểm danh và ghi lịch sử thay đổi của từng buổi. |
