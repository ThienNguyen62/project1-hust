# Project I · Quản lý trường THPT

Ứng dụng dành cho **Admin** và **giáo viên chủ nhiệm (GVCN)**. Admin quản lý tài khoản, năm học, lớp, học sinh và giáo viên. GVCN tra cứu lớp phụ trách, điểm danh và xem chuyên cần theo phạm vi phân công.

## Bắt đầu từ đâu?

| Bạn muốn | Mở tài liệu |
| --- | --- |
| Cài dự án trên máy mới | [Cài đặt, cấu hình .env và MySQL](documentation/development/local.md) |
| [Quản lý điểm danh](documentation/note/attendance/attendance.md) | Chọn lớp, ngày, buổi, đánh dấu C/K/P, lưu và chốt |
| Hiểu một thao tác trên web chạy qua những file nào | [Đọc mã nguồn qua ví dụ điểm danh](documentation/development/read-code.md) |
| Tìm file theo chức năng | [Mục lục nghiệp vụ F1–F7](documentation/note/README.md) |
| Xem phần đã làm và phần còn thiếu | [Tiến độ](documentation/status.md) · [Đối chiếu đề cương](documentation/testing/coverage.md) |
| Chuẩn bị báo cáo | [Đề cương](documentation/requirements.md) · [Kiến trúc](documentation/design/architecture-report.md) · [Thiết kế dữ liệu](documentation/database.md) |
| Chạy kiểm tra | [Hướng dẫn kiểm thử](documentation/testing/README.md) |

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

Khi đóng góp, xem [hướng dẫn Git](documentation/development/git.md) và [quy tắc làm việc của dự án](.agents/AGENTS.md).
