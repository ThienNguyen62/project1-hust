# Tra cứu REST API

## Tìm nơi xử lý yêu cầu

Đường dẫn trong bảng đều bắt đầu bằng `/api`. [app.js](../../backend/src/app.js) ghép các router và kiểm tra quyền. Xem [mã gọi API từ React](../../frontend/src/api/README.md) khi cần biết giao diện gửi dữ liệu gì.

| Nhóm | Ví dụ | Xem mã |
| --- | --- | --- |
| Phiên | POST /auth/login, GET /auth/me, POST /auth/logout | [Xác thực](../../backend/src/modules/auth/routes/auth.routes.js) |
| Vai trò | GET /permissions/roles, GET /permissions/accounts | [Phân quyền](../../backend/src/modules/accounts/routes/permission.routes.js) |
| Học sinh và giáo viên | GET /students, GET /teachers, GET /homeroom/students | [Hồ sơ](../../backend/src/modules/students/routes/student.routes.js) |
| Chủ nhiệm | POST /homeroom-assignments, POST /homeroom-assignments/:id/replacement | [Phân công](../../backend/src/modules/teachers/routes/homeroom.routes.js) |
| Điểm danh | GET /attendance/scope, PUT /attendance/results, POST /attendance/lock, POST /attendance/unlock | [Điểm danh](../../backend/src/modules/attendance/routes/attendance.routes.js) |
| Trang chủ | GET /dashboard/header, GET /dashboard/overview | [Dashboard](../../backend/src/app.js) |
| Tài khoản và năm hiện hành | POST /management/password, GET /management/accounts, PUT /management/current/:id | [Quản lý](../../backend/src/modules/management.routes.js) |
| Báo cáo và tiện ích | GET /management/report, GET /management/excel, POST /management/import/:kind, GET /management/logs | [Báo cáo và Excel](../note/management.md) |

Ngoài health và đăng nhập, các màn hình quản lý cần phiên hợp lệ. Khi xem tab Network trong trình duyệt, mã 401 thường yêu cầu đăng nhập lại. Với 403, kiểm tra vai trò, quyền, phạm vi phân công và Origin của yêu cầu ghi.

## Ví dụ quản lý năm học

[Thiết kế F2.1](../features/F2.1-school-years/technical-design.md) tập hợp các phương thức, đường dẫn, ví dụ JSON, phản hồi và lỗi khi lưu. Xem thêm [luồng xác thực](../note/accounts.md#login).

[Trang chính](../../README.md)
