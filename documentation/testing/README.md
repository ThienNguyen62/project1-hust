# Kiểm thử Project I

## Kiểm tra môi trường và năm học

| Thư mục | Lệnh | Nội dung kiểm tra |
| --- | --- | --- |
| `backend` | `npm.cmd run db:check` | Kết nối được tới MySQL và đọc được tên schema |
| `frontend` | `npm.cmd run lint` | Kiểm tra mã nguồn bằng Oxlint |
| `frontend` | `npm.cmd run build` | Tạo bản build trong `frontend/dist/` |

Khi hệ thống đang chạy, kiểm tra health từ PowerShell:

```powershell
Invoke-RestMethod http://localhost:3000/api/health
```

Đăng nhập Admin và kiểm thử thủ công trên trang **Quản lý năm học**:

1. Tạo năm học bằng mã chưa tồn tại và bật tạo học kỳ. Sau khi tải lại trang, xác nhận ghi chú và số học kỳ vẫn đúng.
2. Thử mã trùng và ngày kết thúc bằng hoặc trước ngày bắt đầu. Giao diện phải báo lỗi và giữ dữ liệu đã nhập.
3. Sửa ghi chú và xác nhận danh sách tự làm mới. Thử đổi ngày của năm đã có học kỳ để kiểm tra quy tắc bảo vệ khoảng ngày.
4. Xóa bản ghi kiểm thử chưa có lớp. Nếu đã nạp seed trên database mới, thử xóa năm `2028-2029` và xác nhận lớp mẫu khiến yêu cầu bị từ chối.

## Kiểm thử tích hợp và nghiệm thu

Xem [điều kiện chạy trên MySQL thử riêng](../../backend/test/README.md). Bộ kiểm thử thay đổi dữ liệu mẫu. Không trỏ vào database đang sử dụng.

| Kịch bản trên web | Kết quả cần thấy |
| --- | --- |
| [Điểm danh](../note/attendance/attendance.md) thiếu một học sinh rồi chốt | Buổi vẫn mở, báo mã học sinh còn thiếu |
| [Chuyển lớp](../note/students/enrollment.md) và xem ngày trước khi chuyển | Kết quả cũ vẫn thuộc lớp cũ |
| [Báo cáo](../note/management/accounts-reports-excel.md) sau khi Admin mở khóa buổi | Tỷ lệ tạm loại buổi vừa mở khóa |
| [Phân quyền](../note/accounts/permissions.md) với tài khoản GVCN | Chỉ xem được dữ liệu thuộc phạm vi được cấp |
| Nhập Excel có mã trùng | Báo dòng lỗi và không lưu một phần danh sách |

Xem [các yêu cầu chưa nghiệm thu](coverage.md) và [nhật ký](../status.md).

[Trang chính](../../README.md)
