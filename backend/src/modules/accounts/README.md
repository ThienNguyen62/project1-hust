# Tài khoản và phân quyền

[Danh sách module](../README.md) · [Ghi chú nghiệp vụ](../../../../documentation/note/accounts.md#permissions)

## Luồng xử lý

Đọc account.routes.js khi cấp, khóa hoặc đặt lại mật khẩu. Đọc permission.routes.js khi gán vai trò. Quyền Admin được kiểm tra lại trong giao dịch trước khi ghi.

- API sau tiền tố `/api` gồm /management/accounts, /management/password, /permissions.
- Dữ liệu liên quan — TAI_KHOAN, GIAO_VIEN, VAI_TRO, VAI_TRO_QUYEN, NHAT_KY_THAO_TAC.

## Vai trò từng file

| Thư mục | File | Công việc |
| --- | --- | --- |
| `routes/` | [account.routes.js](routes/account.routes.js) | Đổi mật khẩu cá nhân và quản lý tài khoản giáo viên theo quyền Admin. |
| `routes/` | [permission.routes.js](routes/permission.routes.js) | Chỉ cho Admin tra cứu vai trò, cấu hình quyền và gán vai trò cho tài khoản. |
| `services/` | [account.service.js](services/account.service.js) | Cấp và quản lý tài khoản, xử lý đổi hoặc đặt lại mật khẩu. |
| `services/` | [permission.service.js](services/permission.service.js) | Kiểm tra các quyền được phép cấp cho GVCN và ngăn thay đổi vai trò làm mất Admin hoạt động cuối cùng. |
| `repositories/` | [account.repository.js](repositories/account.repository.js) | Tìm tài khoản theo tên đăng nhập hoặc kiểm tra tài khoản còn hoạt động khi xác thực phiên. |
| `repositories/` | [permission.repository.js](repositories/permission.repository.js) | Truy vấn vai trò và quyền, lưu thay đổi phân quyền cùng nhật ký thao tác. |
