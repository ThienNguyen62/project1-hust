# Tra cứu module backend

[Backend](../../README.md) · [Đăng ký API](../app.js) · [Mã dùng chung](../shared/README.md)

Chọn nghiệp vụ từ bảng. Trong từng module, các file được chia vào `routes/` (đường dẫn API), `controllers/` (xử lý HTTP), `services/` (nghiệp vụ) và `repositories/` (truy vấn dữ liệu). Chỉ những nhóm có file mới xuất hiện. Trong mỗi thư mục, mở README để xem chức năng từng file. Các đường dẫn bên dưới đều có tiền tố `/api`.

| Module | Nghiệp vụ | API tiêu biểu |
| --- | --- | --- |
| [auth](auth/README.md) | Đăng nhập và phiên | POST /auth/login |
| [accounts](accounts/README.md) | Tài khoản và phân quyền | /management/accounts |
| [academics](academics/README.md) | Năm học, học kỳ và lớp | /academic-years |
| [students](students/README.md) | Học sinh và xếp lớp | /students |
| [teachers](teachers/README.md) | Giáo viên và chủ nhiệm | /teachers |
| [attendance](attendance/README.md) | Điểm danh | /attendance/scope |
| [reports](reports/README.md) | Thống kê chuyên cần | /management/options |
| [excel](excel/README.md) | Nhập và xuất Excel | /management/template/:kind |
| [dashboard](dashboard/README.md) | Tổng quan trường | /dashboard/overview |
| [notifications](notifications/README.md) | Thông báo và hồ sơ | /dashboard/header |
| [audit-logs](audit-logs/README.md) | Nhật ký thao tác | /management/logs |
| [health](health/README.md) | Trạng thái API | /health |

[management.routes.js](management.routes.js) giữ đường dẫn /api/management mà frontend đang dùng. Router này ghép tài khoản, báo cáo, năm hiện hành, nhật ký và Excel. Đổi mật khẩu cá nhân và xem báo cáo được xử lý trước bước giới hạn các thao tác còn lại cho Admin.

Ví dụ đọc theo chiều từ web xuống MySQL trong [hướng dẫn điểm danh](../../../documentation/development/read-code.md).
