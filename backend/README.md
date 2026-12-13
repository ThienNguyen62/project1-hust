# School Management API

[Kiểm thử tích hợp](test/README.md) · [Tra cứu API](../documentation/development/api.md)

## Bản đồ file để đọc code

| File | Nhiệm vụ | File liên quan |
| --- | --- | --- |
| [package-lock.json](package-lock.json) | Khóa phiên bản dependency để npm ci cài nhất quán. | [package.json](package.json) |
| [package.json](package.json) | Khai báo thư viện và lệnh chạy API, kiểm tra MySQL, nạp seed. | [server.js](src/server.js), [scripts](src/scripts/README.md) |

### Thư mục con

- [src](src/README.md) · Mã nguồn backend.

Quay lại [Project I](../README.md).


Database được chọn hiện tại là **MySQL**, driver `mysql2` 3.24.6. Xem [hướng dẫn database](../documentation/setup/setup_database.md) để tạo database, tài khoản và điền DB_* vào .env. Chạy `npm run db:check` để kiểm tra SELECT 1. Những ghi chú SQL Server phía dưới là phạm vi bước thiết lập backend trước đây, không phải database được chọn hiện tại.

## 1. Cài đặt lần đầu

Cần Node.js 24 và npm. Từ thư mục gốc repository:

```powershell
cd backend
npm ci
Copy-Item .env.example .env
```

Nếu đã ở backend thì bỏ qua lệnh cd. Chỉ copy khi chưa có .env, không ghi đè cấu hình cá nhân.

Kết quả: có node_modules và .env chứa:

```env
PORT=3000
CLIENT_ORIGIN=http://localhost:5173
```

## 2. Chạy

```powershell
npm run dev
```

Kết quả: API chạy ở http://localhost:3000. Node watch mode tự khởi động lại khi sửa source. Đổi .env thì dừng rồi chạy lại.

Chạy thông thường bằng `npm start`. Dừng bằng Ctrl+C. Không chạy dev và start cùng lúc trên cùng cổng.

## 3. Kiểm tra

Trong Postman hoặc trình duyệt, gửi GET tới http://localhost:3000/api/health.

Kết quả: HTTP 200 và JSON:

```json
{ "status": "ok", "message": "School Management API is running" }
```

Hoặc trong terminal thứ hai:

```powershell
Invoke-RestMethod http://localhost:3000/api/health
```

Route không tồn tại trả 404 JSON, JSON request không hợp lệ trả 400, lỗi nội bộ trả 500 với thông báo chung.

CORS cho phép trình duyệt đọc API từ CLIENT_ORIGIN. Giữ Vite trên cổng 5173 và API trên cổng 3000. CORS không phải authentication; Postman vẫn gọi được API.

## Cấu trúc theo nghiệp vụ

- [Danh sách 12 module](src/modules/README.md) cho biết chức năng, API và vị trí mã xử lý.
- [Mã nguồn backend](src/README.md) giải thích luồng từ server.js đến MySQL.
- [shared](src/shared/README.md) chứa kiểm tra đầu vào, lỗi và hàm xử lý HTTP dùng chung.
- [Ví dụ điểm danh](src/modules/attendance/README.md) minh họa thứ tự đọc route, controller, service và repository.

## Nhật ký thiết lập và kiểm tra

- Kiểm tra repository, Node v24.19.0, npm 11.17.0; giữ nguyên frontend.
- Chạy npm init -y và npm install express@5 cors dotenv, kèm tùy chọn online, cache trong repository.
- npm pkg set tạo scripts; đối số type=module với --json gặp lỗi parse, đã sửa trực tiếp package.json thành ES Modules.
- Chuyển nội dung từ server/ sang backend/ theo yêu cầu, bỏ thư mục server rỗng.
- Chạy npm install --package-lock-only --offline --ignore-scripts để đồng bộ lockfile, audit báo 0 vulnerabilities.
- npm start khởi động thành công. Node fetch/assert kiểm tra: health 200 và JSON chính xác, CORS origin, preflight 204, route lạ 404, JSON sai 400 đều đạt.
- npm run dev ban đầu bị sandbox chặn tạo tiến trình con (spawn EPERM). Chạy ngoài giới hạn đó thành công; health trả 200 trong watch mode. Đã dừng server sau kiểm tra. Đây là giới hạn môi trường kiểm tra, không phải lỗi source.
- git check-ignore xác nhận .env và node_modules bị bỏ qua. Không sửa frontend, commit hoặc push.

Nếu cổng 3000 bận, kiểm tra tiến trình đang sử dụng cổng theo [hướng dẫn khởi chạy](../documentation/start.md).
