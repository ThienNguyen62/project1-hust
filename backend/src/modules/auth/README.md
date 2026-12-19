# Đăng nhập và phiên

[Danh sách module](../README.md) · [Ghi chú nghiệp vụ](../../../../documentation/features/F1-accounts.md)

## Luồng xử lý

Bắt đầu ở auth.routes.js. Controller nhận cookie và kiểm tra quyền. AuthService xác minh mật khẩu qua AccountRepository của module accounts. session.service.js quản lý phiên MySQL.

- API sau tiền tố `/api` gồm POST /auth/login, GET /auth/me, POST /auth/logout.
- Dữ liệu liên quan — TAI_KHOAN, PHIEN_DANG_NHAP.

## Vai trò từng file

| Thư mục | File | Công việc |
| --- | --- | --- |
| `routes/` | [auth.routes.js](routes/auth.routes.js) | Khai báo các API đăng nhập, đăng xuất và lấy thông tin người đang đăng nhập. |
| `controllers/` | [auth.controller.js](controllers/auth.controller.js) | Xử lý đăng nhập, đăng xuất và kiểm tra phiên, vai trò, quyền truy cập trước khi cho phép thao tác. |
| `services/` | [auth.service.js](services/auth.service.js) | Băm mật khẩu và xác minh thông tin đăng nhập của tài khoản đang hoạt động. |
| `services/` | [session.service.js](services/session.service.js) | Tạo, tra cứu và thu hồi phiên đăng nhập trong MySQL bằng mã phiên đã băm. |
