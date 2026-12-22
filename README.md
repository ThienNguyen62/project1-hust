# Project I V1.0 · Quản lý trường THPT

Ứng dụng dành cho **Admin** và **giáo viên chủ nhiệm (GVCN)**. Admin quản lý tài khoản, năm học, lớp, học sinh và giáo viên. GVCN tra cứu lớp phụ trách, điểm danh và xem chuyên cần theo phạm vi phân công.

**[Bắt đầu với tài liệu dự án](documentation/README.md)** · [Trạng thái bàn giao](documentation/status.md)

## Phạm vi V1.0

Năm học và học kỳ → lớp → hồ sơ → xếp lớp và phân công → điểm danh thủ công → báo cáo, Excel và nhật ký. Dashboard dùng dữ liệu theo quyền. Việc sao lưu và phục hồi thực hiện qua công cụ MySQL.

- **Chạy thử** · [Cài đặt và demo](documentation/start.md) · [Dữ liệu mẫu](documentation/testing/seed.md)
- **Vận hành** · [Sao lưu và phục hồi](documentation/features/F8-utilities.md) · [Tài khoản và quyền](documentation/features/F1-accounts.md)
- **Nghiệm thu** · [Kết quả V1.0](documentation/testing/test-matrix.md) · [Chạy lại kiểm thử](tests/README.md)

[Phụ thuộc](documentation/dependencies.md) · [Kiểm thử](documentation/testing/README.md) · [Backlog sau V1.0](documentation/roadmap.md)

## Cài đặt và khởi chạy

1. Chuẩn bị Node.js 24, npm, PowerShell và MySQL 8.0.16 trở lên. Chạy `npm.cmd --prefix backend ci` và `npm.cmd --prefix frontend ci` tại thư mục gốc.
2. Tạo cấu hình từ các tệp mẫu theo [hướng dẫn cài đặt](documentation/start.md). Với hệ thống mới, tạo lược đồ và cấp quyền theo [hướng dẫn MySQL](database/README.md).
3. Để chạy thử trên cơ sở dữ liệu trống, dùng `.\start.ps1 -Seed` và xem [cách lấy tài khoản mẫu](documentation/testing/seed.md).

Khi đã có dữ liệu, chạy từ thư mục gốc trong PowerShell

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
| [documentation](documentation/README.md) | Nghiệp vụ, kiến trúc, vận hành và báo cáo | [Toàn bộ tài liệu](documentation/README.md) |
| [tests](tests/README.md) | Kiểm thử tự động bằng Node.js và Playwright | [Cấu hình trình duyệt](tests/playwright.config.js) |

## Kiểm thử

Sau khi cài phụ thuộc ứng dụng, chạy từ thư mục gốc với Node.js 24.

```powershell
npm.cmd --prefix tests ci
node --test --test-isolation=none tests/unit/*.test.js
```

Xem [cách chạy kiểm thử tích hợp và trình duyệt](tests/README.md) cùng [đặc tả và bằng chứng nghiệm thu](documentation/testing/README.md).
