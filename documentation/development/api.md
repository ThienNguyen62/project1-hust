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
| Báo cáo và tiện ích | GET /management/report, GET /management/excel, POST /management/import/:kind, GET /management/logs | [Báo cáo và Excel](../note/management/accounts-reports-excel.md) |

Ngoài health và đăng nhập, các màn hình quản lý cần phiên hợp lệ. Khi xem tab Network trong trình duyệt, mã 401 thường yêu cầu đăng nhập lại. Với 403, kiểm tra vai trò, quyền, phạm vi phân công và Origin của yêu cầu ghi.

## Ví dụ quản lý năm học

API chạy tại `http://localhost:3000`. Các route dưới `/api/academic-years` yêu cầu phiên Admin. Xem [luồng xác thực](../note/accounts/login.md).

| Phương thức | Đường dẫn | Kết quả thành công |
| --- | --- | --- |
| `GET` | `/api/health` | `200` và trạng thái API. Route này không truy vấn MySQL. |
| `GET` | `/api/academic-years` | `200` và danh sách năm học trong `data` |
| `POST` | `/api/academic-years` | `201` và bản ghi vừa tạo trong `data` |
| `PUT` | `/api/academic-years/:id` | `200` và bản ghi vừa cập nhật trong `data` |
| `DELETE` | `/api/academic-years/:id` | `200` và ID đã xóa trong `data.id` |

Ví dụ JSON cho yêu cầu tạo:

```json
{
  "code": "2026-2027",
  "startDate": "2026-09-05",
  "endDate": "2027-05-31",
  "note": "Năm học mẫu",
  "createSemesters": true
}
```

Khi sửa, gửi `code`, `startDate`, `endDate` và `note` nếu cần giữ hoặc cập nhật ghi chú. Chức năng tạo học kỳ áp dụng khi tạo năm học. Bản ghi trả về gồm `id`, `code`, `startDate`, `endDate`, `note` và `semesterCount`. Những lỗi thường gặp gồm `400` khi dữ liệu sai, `404` khi năm học không tồn tại và `409` khi trùng mã hoặc xung đột dữ liệu liên quan.

[Trang chính](../../README.md)
