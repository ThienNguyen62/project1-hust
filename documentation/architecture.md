# Kiến trúc và phát triển

## Từ giao diện đến MySQL

Xem [mục lục module](../backend/src/modules/README.md) và [các hàm dùng chung](../backend/src/shared/README.md). Mỗi module đặt các file cùng nghiệp vụ cạnh nhau.

React/Vite → lớp gọi Fetch → Express → handler HTTP → Service → Repository → MySQL qua pool mysql2 → JSON → cập nhật React.

- [navigation.js](../frontend/src/navigation.js) khai báo menu và URL hash. [App.jsx](../frontend/src/App.jsx) chọn trang theo pathname. [Dashboard.jsx](../frontend/src/Dashboard.jsx) đọc hash để chọn màn hình trong Dashboard.
- [app.js](../backend/src/app.js) đăng ký CORS, JSON và route dưới `/api`. [server.js](../backend/src/server.js) lắng nghe cổng backend.
- Năm học có Controller riêng. Học kỳ và lớp dùng handler HTTP trong [record.routes.js](../backend/src/shared/http/record.routes.js). Router này chuẩn hóa ID dương và chuyển lỗi nghiệp vụ thành HTTP với JSON `{ message }`.
- [database.js](../backend/src/config/database.js) khởi tạo pool khi truy vấn lần đầu. `GET /api/health` kiểm tra HTTP và có thể thành công dù DB chưa sẵn sàng.

- Khi thêm màn hình quản lý, kiểm tra khả năng dùng lại [SchoolRecords.jsx](../frontend/src/components/shared/SchoolRecords.jsx) cho danh sách, modal và tải lại sau CRUD. Đặt kiểm tra nghiệp vụ ở Service, truy vấn có tham số ở Repository và các ràng buộc dữ liệu ở schema.

Ví dụ lưu điểm danh · [AttendancePanel](../frontend/src/components/teachers/AttendancePanel.jsx) → [Fetch](../frontend/src/api/school-records.js) → [quyền](../backend/src/modules/attendance/routes/attendance.routes.js) → [kiểm tra thay đổi](../backend/src/modules/attendance/services/attendance.service.js) → [giao dịch](../backend/src/modules/attendance/repositories/attendance.repository.js). Tách hiển thị khỏi truy vấn để kiểm tra quyền, lịch sử và tính nhất quán ngay tại máy chủ.

## REST API

[Điểm vào](../backend/src/app.js) gắn các router dưới /api. [Quản trị](../backend/src/modules/management.routes.js) dùng /api/management. Kiểm tra phiên trước nghiệp vụ. Đọc hợp đồng từng nhóm trong [hồ sơ](README.md). Với 401 kiểm tra cookie và phiên, với 403 kiểm tra vai trò, quyền, phân công và Origin.

## Giao diện

Danh sách dùng modal thêm và sửa, tải lại sau lưu. Kiểm tra trạng thái tải, rỗng, lỗi, bàn phím, màn hình nhỏ và dữ liệu chưa lưu khi đổi trang.

## Công nghệ

| STT | Mục đích | Công nghệ | Địa chỉ tài liệu |
| ---: | --- | --- | --- |
| 1 | Viết logic frontend và backend | JavaScript (ES modules) | [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) |
| 2 | Xây dựng các màn hình quản lý, biểu mẫu và dashboard | React 19, React DOM | [React Docs](https://react.dev/learn) |
| 3 | Định nghĩa cấu trúc trang, bố cục và giao diện responsive | HTML, CSS | [MDN HTML](https://developer.mozilla.org/en-US/docs/Web/HTML) · [MDN CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) |
| 4 | Chạy frontend khi phát triển và tạo bản build | Vite 8 | [Vite Guide](https://vite.dev/guide/) |
| 5 | Gửi yêu cầu HTTP, dữ liệu JSON và cookie phiên từ trình duyệt | Fetch API | [MDN Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) |
| 6 | Chạy backend và các script kiểm tra, nạp dữ liệu | Node.js | [Node.js Docs](https://nodejs.org/docs/latest/api/) |
| 7 | Cung cấp REST API theo tài nguyên, dùng các phương thức HTTP như GET, POST, PUT và DELETE. Express xử lý định tuyến, xác thực và phân quyền. | REST API trên HTTP, Express 5 | [Express Routing](https://expressjs.com/en/guide/routing/) |
| 8 | Cho phép frontend gọi API từ origin đã cấu hình | Middleware `cors` | [Express CORS Middleware](https://expressjs.com/en/resources/middleware/cors/) |
| 9 | Nạp cấu hình môi trường từ tệp `.env` | dotenv | [Kho chính thức của dotenv](https://github.com/motdotla/dotenv) |
| 10 | Lưu dữ liệu nghiệp vụ, thực thi ràng buộc và giao dịch | MySQL 8.0, InnoDB | [MySQL 8.0 Reference Manual](https://dev.mysql.com/doc/refman/8.0/en/) |
| 11 | Kết nối Node.js với MySQL, quản lý pool và chạy truy vấn có tham số | MySQL2 | [MySQL2 Docs](https://sidorares.github.io/node-mysql2/docs) |
| 12 | Cài gói phụ thuộc và chạy các lệnh của dự án | npm | [npm Docs](https://docs.npmjs.com/) |
| 13 | Kiểm tra mã nguồn frontend | Oxlint | [Oxlint Docs](https://oxc.rs/docs/guide/usage/linter) |
| 14 | Khởi động frontend và backend trên Windows bằng script | PowerShell | [Microsoft PowerShell Docs](https://learn.microsoft.com/en-us/powershell/) |
| 15 | Kết nối MySQL, chạy script SQL và kiểm tra dữ liệu bằng giao diện | MySQL Workbench | [MySQL Workbench Manual](https://dev.mysql.com/doc/workbench/en/) |

Các công nghệ được đối chiếu với [cấu hình frontend](../frontend/package.json), [cấu hình backend](../backend/package.json), [lược đồ cơ sở dữ liệu](../database/schema.sql) và [hướng dẫn khởi chạy](../README.md).

## Git

Mở terminal tại thư mục chứa README.md và start.ps1.

```powershell
git status -sb
git branch --show-current
git remote -v
git fetch origin
git diff --stat
```

Xem đúng nhánh và các thay đổi đang làm trước khi cập nhật. Với nhánh đã có upstream, dùng `git pull --ff-only` khi muốn lấy phiên bản mới. Chỉ dùng `git pull origin main` khi chủ đích là cập nhật từ main vào nhánh đang đứng.
