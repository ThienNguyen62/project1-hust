# Thông báo và hồ sơ

[Danh sách module](../README.md) · [Ghi chú nghiệp vụ](../../../../documentation/features/F7-dashboard.md)

## Luồng xử lý

Đường dẫn được khai báo trong dashboard.routes.js. NotificationService đọc hồ sơ theo tài khoản và lọc việc cần xử lý theo quyền. Admin nhận thêm các nhóm việc từ DashboardService.

- API sau tiền tố `/api` gồm /dashboard/header.
- Dữ liệu liên quan — GIAO_VIEN, PHAN_CONG_CHU_NHIEM, BUOI_DIEM_DANH.

## Vai trò từng file

| Thư mục | File | Công việc |
| --- | --- | --- |
| `services/` | [notification.service.js](services/notification.service.js) | Tạo nội dung chuông nhắc việc và hồ sơ trên thanh công cụ theo quyền người dùng. |
| `repositories/` | [notification.repository.js](repositories/notification.repository.js) | Lấy hồ sơ liên kết và buổi chưa hoàn tất trong phạm vi lớp người dùng phụ trách. |
