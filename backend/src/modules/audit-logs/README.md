# Nhật ký thao tác

[Danh sách module](../README.md) · [Ghi chú nghiệp vụ](../../../../documentation/note/management/accounts-reports-excel.md)

## Luồng xử lý

Admin tìm nhật ký bằng từ khóa và số trang. Các module ghi lịch sử ngay trong giao dịch nghiệp vụ. Module này chỉ đọc lịch sử.

- API sau tiền tố `/api` gồm /management/logs.
- Dữ liệu liên quan — NHAT_KY_THAO_TAC, TAI_KHOAN.

## Vai trò từng file

| Thư mục | File | Công việc |
| --- | --- | --- |
| `routes/` | [audit-log.routes.js](routes/audit-log.routes.js) | Đọc từ khóa và số trang khi Admin tra cứu nhật ký. |
| `repositories/` | [audit-log.repository.js](repositories/audit-log.repository.js) | Tìm kiếm nhật ký theo tài khoản, hành động hoặc đối tượng và phân trang kết quả. |
