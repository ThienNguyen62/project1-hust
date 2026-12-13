# Mã nguồn backend

[server.js](server.js) mở cổng HTTP. [app.js](app.js) tạo ứng dụng Express, cấu hình CORS, gắn quyền và kết nối các router.

| Thư mục | Khi nào cần đọc |
| --- | --- |
| [modules](modules/README.md) | Tìm API, quy tắc nghiệp vụ và truy vấn theo từng chức năng |
| [shared](shared/README.md) | Tìm cách kiểm tra đầu vào, tạo lỗi và trả phản hồi dùng chung |
| [config](config/README.md) | Xem cách kết nối MySQL |
| [scripts](scripts/README.md) | Kiểm tra database hoặc nạp dữ liệu mẫu |

Mỗi module có README ở cấp đầu và chỉ tạo thư mục cho những phần thực sự có mã nguồn. Cấu hình kết nối và script quản trị tiếp tục dùng chung ở cấp src.

## Ví dụ đọc một yêu cầu lưu điểm danh

1. [Route](modules/attendance/routes/attendance.routes.js) nhận PUT /api/attendance/results và kiểm tra quyền.
2. [Controller](modules/attendance/controllers/attendance.controller.js) lấy dữ liệu từ yêu cầu HTTP.
3. [Service](modules/attendance/services/attendance.service.js) kiểm tra phân công, danh sách học sinh và trạng thái buổi.
4. [Repository](modules/attendance/repositories/attendance.repository.js) ghi dữ liệu và nhật ký trong giao dịch.

Các màn hình danh sách đơn giản dùng chung [recordRouter](shared/http/record.routes.js) để gọi service trực tiếp.

[Backend](../README.md) · [Kiểm thử](../test/README.md)
