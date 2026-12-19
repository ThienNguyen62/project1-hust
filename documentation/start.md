# Chuẩn bị và chạy Project I

## Cài đặt

```powershell
git clone https://github.com/ThienNguyen62/project1-hust.git
Set-Location project1-hust
```

### Yêu cầu môi trường

- Node.js `^20.19.0 || >=22.12.0` theo yêu cầu của công cụ frontend. Môi trường đã kiểm tra dùng Node.js 24.19.0 và npm 11.17.0.
- MySQL Server 8.0.16 trở lên, đang chạy. Cần tài khoản quản trị để tạo schema, cấp quyền và chạy migration. Có thể dùng MySQL Workbench cho các bước SQL.
- PowerShell trên Windows để dùng launcher `start.ps1`.

### Cài dependencies

Từ thư mục gốc repository, chạy:

```powershell
Set-Location backend
npm.cmd ci
Set-Location ../frontend
npm.cmd ci
Set-Location ..
```

### Cấu hình môi trường

Nếu chưa có file `.env`, sao chép các file mẫu từ thư mục gốc:

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

| File | Biến | Giá trị mẫu | Mục đích |
| --- | --- | --- | --- |
| `backend/.env` | `PORT` | `3000` | Cổng API |
| `backend/.env` | `CLIENT_ORIGIN` | `http://localhost:5173` | Origin frontend được CORS cho phép |
| `backend/.env` | `DB_HOST` | `127.0.0.1` | Máy chủ MySQL |
| `backend/.env` | `DB_PORT` | `3306` | Cổng MySQL |
| `backend/.env` | `DB_USER` | `school_app` | Tài khoản MySQL của ứng dụng |
| `backend/.env` | `DB_PASSWORD` | `<mật khẩu của school_app>` | Điền giá trị thật trong file cục bộ |
| `backend/.env` | `DB_NAME` | `school_management` | Tên schema |
| `frontend/.env` | `VITE_API_URL` | `http://localhost:3000` | Địa chỉ gốc của API |

Giữ `.env` ngoài Git. Các biến `VITE_*` có thể xuất hiện trong mã JavaScript phía trình duyệt, nên chỉ đặt cấu hình công khai ở đó.

### Thiết lập MySQL

1. Chạy [database/schema.sql](../database/schema.sql) bằng tài khoản quản trị để tạo schema `school_management`, 14 bảng và hai vai trò `ADMIN`, `GVCN`.
2. Chạy [database/setup-user.sql](../database/setup-user.sql) theo [hướng dẫn MySQL](../database/README.md) để cấp quyền đọc và ghi dữ liệu cho `school_app`. Cập nhật mật khẩu tương ứng trong `backend/.env`.
3. Với database đã có, kiểm tra [toàn bộ migration 001–005](../database/migrations/README.md) trước khi cập nhật. Nếu database đã được tạo từ schema cũ và bảng `NAM_HOC` chưa có cột `GhiChu`, chạy một lần [migration 001](../database/migrations/001_academic_year_note.sql). Schema hiện tại đã bao gồm cột này khi tạo mới.

[Dữ liệu mẫu Version 1.0](testing/seed.md). Trong backend, lệnh `npm.cmd run db:seed` chỉ nạp khi chưa có tài khoản và dữ liệu nghiệp vụ.

## Khởi chạy

Chạy từ thư mục gốc:

```powershell
.\start.ps1
```

Launcher kiểm tra kết nối MySQL, API và frontend rồi mở `http://localhost:5173`. Thêm `-Seed` để nạp dữ liệu mẫu hoặc `-NoBrowser` để giữ trình duyệt đóng. Nhấn **Ctrl+C** để dừng các server do launcher khởi động. Trên web, chọn **Nhà trường → Quản lý năm học**.

Vite tự cập nhật giao diện khi lưu mã frontend. Khi launcher khởi động backend, Node chạy ở chế độ theo dõi và tự khởi động lại khi mã backend thay đổi. Phiên đăng nhập lưu trong MySQL và có thời hạn 8 giờ. Xem [các chức năng MVP](README.md) và [sao lưu MySQL](features/F7-utilities.md). Nếu launcher đang tái sử dụng một backend được mở trước đó, hãy dừng lượt chạy cũ rồi chạy lại `start.ps1` để bật chế độ theo dõi.

Có thể chạy thủ công từ hai terminal ở thư mục gốc:

```powershell
# Terminal 1
Set-Location backend
npm.cmd start
```

```powershell
# Terminal 2
Set-Location frontend
npm.cmd run dev -- --port 5173 --strictPort
```

`npm.cmd run dev` ở backend bật Node watch mode. Frontend có thể tạo bản build bằng `npm.cmd run build`. Khi chạy Project I theo quy tắc cổng local, dùng frontend 5173 và backend 3000.

[Trang chính](../README.md)

## Kiểm tra khi gặp lỗi

1. Chạy `npm.cmd --prefix backend run db:check` để kiểm tra cấu hình MySQL.
2. Mở [API health](http://localhost:3000/api/health). Phản hồi thành công chỉ xác nhận HTTP server hoạt động.
3. Mở [giao diện](http://localhost:5173). Nếu không tải được, kiểm tra cổng bằng lệnh dưới đây.

```powershell
Get-NetTCPConnection -LocalPort 5173,3000 -State Listen
```

Giữ frontend ở **5173** và backend ở **3000**. Kiểm tra tiến trình theo OwningProcess trước khi quyết định dừng. Nhấn Ctrl+C trong terminal chạy launcher để dừng các server do launcher tạo.
