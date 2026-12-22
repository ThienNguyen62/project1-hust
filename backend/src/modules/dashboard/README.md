# Tổng quan trường

[Danh sách module](../README.md) · [Ghi chú nghiệp vụ](../../../../documentation/features/F7-dashboard.md)

## Luồng xử lý

dashboard.routes.js nhận yêu cầu. DashboardService tổng hợp số liệu cho Admin. Phần header gọi NotificationService để lấy hồ sơ và nhắc việc.

- API sau tiền tố `/api` gồm /dashboard/overview, /dashboard/header.
- Dữ liệu liên quan — NAM_HOC, LOP_HOC, BUOI_DIEM_DANH, CHI_TIET_DIEM_DANH.

## Vai trò từng file

| Thư mục | File | Công việc |
| --- | --- | --- |
| `routes/` | [dashboard.routes.js](routes/dashboard.routes.js) | Trả thông tin thanh công cụ cho người đã đăng nhập và giới hạn tổng quan toàn trường cho Admin. |
| `services/` | [dashboard.service.js](services/dashboard.service.js) | Tổng hợp sĩ số, tỷ lệ chuyên cần và các việc cần xử lý trên trang chủ Admin. |
| `repositories/` | [dashboard.repository.js](repositories/dashboard.repository.js) | Đọc năm học, lớp, học sinh và buổi điểm danh cho trang tổng quan Admin. |
