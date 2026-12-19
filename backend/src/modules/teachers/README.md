# Giáo viên và chủ nhiệm

[Danh sách module](../README.md) · [Ghi chú nghiệp vụ](../../../../documentation/features/F4.2-homeroom.md)

## Luồng xử lý

teacher.routes.js giới hạn quản lý hồ sơ cho Admin. homeroom.routes.js cho phép GVCN xem phân công của mình và Admin thay người phụ trách.

- API sau tiền tố `/api` gồm /teachers, /homeroom-assignments.
- Dữ liệu liên quan — GIAO_VIEN, PHAN_CONG_CHU_NHIEM.

## Vai trò từng file

| Thư mục | File | Công việc |
| --- | --- | --- |
| `routes/` | [homeroom.routes.js](routes/homeroom.routes.js) | Định tuyến yêu cầu tra cứu, phân công và thay giáo viên chủ nhiệm theo quyền người dùng. |
| `routes/` | [teacher.routes.js](routes/teacher.routes.js) | Giới hạn quản lý hồ sơ giáo viên cho Admin và gắn các API phân công chủ nhiệm. |
| `services/` | [homeroom.service.js](services/homeroom.service.js) | Kiểm tra thời gian phân công và xử lý thay giáo viên chủ nhiệm để mỗi lớp chỉ có một người phụ trách tại một thời điểm. |
| `services/` | [teacher.service.js](services/teacher.service.js) | Kiểm tra thông tin liên hệ của giáo viên và xử lý ràng buộc khi lưu hoặc xóa hồ sơ. |
| `repositories/` | [homeroom.repository.js](repositories/homeroom.repository.js) | Đọc và cập nhật các khoảng thời gian phụ trách lớp, lưu lịch sử khi thay giáo viên chủ nhiệm. |
| `repositories/` | [teacher.repository.js](repositories/teacher.repository.js) | Đọc hồ sơ giáo viên cùng tài khoản liên kết và thực hiện thêm, sửa, xóa hồ sơ trong MySQL. |
