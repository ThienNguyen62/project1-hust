# Project I V1.0 · Quản lý trường THPT

Ứng dụng dành cho **Admin** và **giáo viên chủ nhiệm (GVCN)**. Admin quản lý tài khoản, năm học, lớp, học sinh và giáo viên. GVCN tra cứu lớp phụ trách, điểm danh và xem chuyên cần theo phạm vi phân công.

**[Bắt đầu với tài liệu dự án](documentation/README.md)** · [Release Notes V1.0 và tiến độ](documentation/status.md)

## Phạm vi V1.0

Năm học và học kỳ → lớp → hồ sơ → xếp lớp và phân công → điểm danh thủ công → báo cáo, Excel và nhật ký. Dashboard dùng dữ liệu theo quyền. Việc sao lưu và phục hồi thực hiện qua công cụ MySQL.

- **Chạy thử** · [Cài đặt và demo](documentation/start.md) · [Dữ liệu mẫu](documentation/testing/seed.md)
- **Vận hành** · [Sao lưu và phục hồi](documentation/features/F7-utilities.md) · [Tài khoản và quyền](documentation/features/F1-accounts.md)
- **Nghiệm thu** · [Kết quả V1.0](documentation/testing/test-matrix.md) · [Chạy lại kiểm thử](tests/README.md)

[Phụ thuộc](documentation/dependencies.md) · [Kiểm thử](documentation/testing/README.md) · [Backlog sau V1.0](documentation/roadmap.md)

## Khởi chạy

Sau khi cài đặt, mở PowerShell tại thư mục chứa [start.ps1](start.ps1) và chạy

```powershell
.\start.ps1
```

Mở [website trên cổng 5173](http://localhost:5173). [API trên cổng 3000](http://localhost:3000/api/health) trả trạng thái máy chủ. Nhấn **Ctrl+C** để dừng các tiến trình do launcher tạo. Xem [cách xử lý lỗi khởi động](documentation/start.md).

## Cấu trúc dự án

| Thư mục | Vai trò | Điểm vào |
| --- | --- | --- |
| [frontend](frontend/README.md) | React và Vite hiển thị giao diện | [App.jsx](frontend/src/App.jsx) · [Dashboard.jsx](frontend/src/Dashboard.jsx) |
| [backend](backend/README.md) | Node.js và Express xử lý REST API, quyền và nghiệp vụ | [Module nghiệp vụ](backend/src/modules/README.md) · [app.js](backend/src/app.js) |
| [database](database/README.md) | MySQL lưu dữ liệu, ràng buộc và lịch sử | [schema.sql](database/schema.sql) · [seed.sql](database/seed.sql) · [Migration](database/migrations/README.md) |
| [documentation](documentation/README.md) | Tài liệu học, phát triển và vận hành | [Toàn bộ tài liệu](documentation/README.md) |

Khi đóng góp, xem [hướng dẫn Git](documentation/architecture.md) và [quy tắc làm việc của dự án](.agents/AGENTS.md).
