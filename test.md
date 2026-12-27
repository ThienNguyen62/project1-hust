# Buổi 1 · Các file cài đặt và khởi động dự án

Hôm nay bạn chỉ cần biết **mỗi file phụ trách việc gì và khi nào cần mở nó**. Mình sẽ bắt đầu từ `database/schema.sql` vì đây là file bạn đang mở trong VS Code.

## 1. Nhóm file chuẩn bị cơ sở dữ liệu

| File | Tác dụng |
|---|---|
| [database/schema.sql](database/schema.sql) | Tạo cơ sở dữ liệu `school_management`, các bảng, quan hệ giữa bảng và các quy tắc ràng buộc dữ liệu. File này cũng tạo vai trò và quyền mặc định. |
| [database/setup-user.sql](database/setup-user.sql) | Tạo tài khoản MySQL `school_app` và cấp quyền đọc, thêm, sửa, xóa dữ liệu cho backend. Tài khoản này dùng để ứng dụng kết nối MySQL. |
| [database/seed.sql](database/seed.sql) | Chứa các câu lệnh thêm dữ liệu mẫu để bạn có sẵn dữ liệu khi chạy thử website. |
| [database/migrations/](database/migrations) | Chứa các file SQL cập nhật cơ sở dữ liệu đã có từ phiên bản trước. Ví dụ, `002_login_sessions.sql` bổ sung phần lưu phiên đăng nhập. |
| [database/README.md](database/README.md) | Hướng dẫn thứ tự chạy các file SQL khi cài mới hoặc cập nhật hệ thống đang dùng. |

Trong `schema.sql`, bạn thử nhìn ba bảng `HOC_SINH`, `LOP_HOC` và `XEP_LOP`. Hai bảng đầu lưu hồ sơ học sinh và thông tin lớp. Bảng `XEP_LOP` ghi nhận **học sinh nào thuộc lớp nào trong khoảng thời gian nào**. Đây là một ví dụ về cách đọc các bảng có liên quan với nhau.

## 2. Nhóm file cài thư viện và cấu hình

Frontend là phần giao diện chạy trên trình duyệt. Backend là máy chủ nhận yêu cầu từ giao diện và làm việc với MySQL. Mỗi bên có bộ thư viện và cấu hình riêng.

| File | Tác dụng |
|---|---|
| [frontend/package.json](frontend/package.json) | Khai báo các thư viện giao diện như React, Vite và các lệnh để chạy, kiểm tra, đóng gói giao diện. |
| [backend/package.json](backend/package.json) | Khai báo các thư viện máy chủ như Express, `mysql2`, ExcelJS và các lệnh chạy backend, kiểm tra MySQL, nạp dữ liệu mẫu. |
| [frontend/package-lock.json](frontend/package-lock.json) và [backend/package-lock.json](backend/package-lock.json) | Ghi phiên bản cụ thể của các thư viện để `npm ci` có thể cài lại đúng bộ thư viện của dự án. Bạn có thể bỏ qua nội dung chi tiết khi học buổi đầu. |
| [frontend/.env.example](frontend/.env.example) | Mẫu cấu hình cho giao diện. Biến `VITE_API_URL` cho biết frontend cần gửi yêu cầu đến máy chủ nào. |
| [backend/.env.example](backend/.env.example) | Mẫu cấu hình cho backend, gồm cổng máy chủ, địa chỉ frontend được phép kết nối và thông tin truy cập MySQL. |
| [frontend/vite.config.js](frontend/vite.config.js) | Cấu hình Vite, công cụ giúp chạy giao diện khi lập trình và đóng gói giao diện. Dự án dùng file này để bật hỗ trợ React. |

Đuôi `.example` cho biết đây là **file mẫu**. Khi đọc cách backend lấy cấu hình thực tế, bạn sẽ gặp `backend/.env`. Nếu muốn hỏi về các biến cấu hình, bạn có thể tag bản `.env.example` để tránh gửi mật khẩu thật.

## 3. Nhóm file khởi động và dừng website

| File | Tác dụng |
|---|---|
| [start.ps1](start.ps1) | Điều phối quá trình khởi động trên Windows. File này kiểm tra thư viện, kiểm tra MySQL, chạy backend và frontend, kiểm tra phản hồi rồi mở trình duyệt. |
| [stop.ps1](stop.ps1) | Tìm và dừng các tiến trình của dự án đang chạy ở cổng `3000` và `5173`. |
| [backend/src/server.js](backend/src/server.js) | Mở cổng để backend bắt đầu nhận yêu cầu từ trình duyệt. Cổng mặc định là `3000`. |
| [backend/src/app.js](backend/src/app.js) | Ghép các chức năng vào ứng dụng Express. Ví dụ, khi trình duyệt gọi `/api/students`, file này xác định bước kiểm tra quyền và phần code xử lý học sinh. |
| [frontend/index.html](frontend/index.html) | Trang HTML đầu tiên trình duyệt nhận được. Trong đó có vị trí để React hiển thị giao diện và đường dẫn đến `main.jsx`. |
| [frontend/src/main.jsx](frontend/src/main.jsx) | Khởi động React và đưa thành phần `App` vào trang HTML. |
| [frontend/src/App.jsx](frontend/src/App.jsx) | Đọc địa chỉ trang để chọn giao diện trang chủ, đăng nhập hoặc Dashboard. |

## 4. Nhóm file kết nối và kiểm tra MySQL

| File | Tác dụng |
|---|---|
| [database.js](backend/src/config/database.js) | Đọc cấu hình từ `backend/.env` và cung cấp `getPool()`. Hàm này tạo một nhóm kết nối để nhiều chức năng có thể dùng lại khi truy vấn MySQL. |
| [check-database.js](backend/src/scripts/check-database.js) | Chạy thử một câu SQL đơn giản để kiểm tra backend có kết nối được MySQL và đang dùng cơ sở dữ liệu nào. |
| [seed-database.js](backend/src/scripts/seed-database.js) | Đọc file SQL mẫu, chuẩn bị dữ liệu như mật khẩu đã băm và thực hiện việc nạp dữ liệu vào MySQL. Đây là file chạy khi gọi `npm run db:seed` trong thư mục `backend`. |
| [health.routes.js](backend/src/modules/health/routes/health.routes.js) và [health.controller.js](backend/src/modules/health/controllers/health.controller.js) | File đầu khai báo đường dẫn `/health`, file sau trả về `ok`. Khi mở `/api/health`, bạn biết máy chủ đang phản hồi. Muốn biết MySQL có truy vấn được hay không, bạn xem `check-database.js`. |

**Bạn có thể bắt đầu ngay với `database/schema.sql` đang mở.** Phần đầu từ `CREATE DATABASE` đến hết bảng `VAI_TRO` là một đoạn vừa sức để làm quen. Khi bạn tag file, mình sẽ giải thích từng câu lệnh trong đoạn bạn chọn rồi dừng để bạn hỏi tiếp.