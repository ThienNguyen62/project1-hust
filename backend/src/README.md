# Mã nguồn backend

Đọc `server.js` để biết cách chạy HTTP server, rồi mở `app.js` để tìm nơi gắn route và cung cấp service/repository.

| File | Nhiệm vụ | File liên quan |
| --- | --- | --- |
| [app.js](app.js) | Tạo Express app, đăng ký route, middleware phiên, CORS và xử lý lỗi. | [server.js](server.js), [routes](routes/README.md), [auth.controller.js](controllers/auth.controller.js), [database.js](config/database.js) |
| [server.js](server.js) | Khởi động HTTP server bằng Express app. | [app.js](app.js), [package.json](../package.json) |

### Thư mục con

- [config](config/README.md) · Cấu hình backend.
- [controllers](controllers/README.md) · Controller HTTP.
- [repositories](repositories/README.md) · Truy cập MySQL.
- [routes](routes/README.md) · Định tuyến API.
- [scripts](scripts/README.md) · Lệnh kiểm tra và nạp dữ liệu.
- [services](services/README.md) · Xử lý nghiệp vụ.

Quay lại [Backend](../README.md).

