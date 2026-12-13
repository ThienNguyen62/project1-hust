# Trạng thái API

[Danh sách module](../README.md) · [Ghi chú nghiệp vụ](../../../../documentation/note/core/local-data.md)

## Luồng xử lý

Gọi GET /api/health để kiểm tra Express. Để kiểm tra MySQL, chạy npm.cmd run db:check từ backend.

- API sau tiền tố `/api` gồm /health.
- Dữ liệu liên quan — Không truy vấn MySQL.

## Vai trò từng file

| Thư mục | File | Công việc |
| --- | --- | --- |
| `routes/` | [health.routes.js](routes/health.routes.js) | Khai báo GET /health. |
| `controllers/` | [health.controller.js](controllers/health.controller.js) | Trả HTTP 200 và thông báo API đang chạy. |
