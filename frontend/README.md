# Frontend · Giao diện quản lý trường THPT

React hiển thị các màn hình theo phiên đăng nhập và quyền người dùng. Vite phục vụ giao diện khi phát triển và tạo bản dựng.

1. [index.html](index.html) nạp [main.jsx](src/main.jsx). [App.jsx](src/App.jsx) chọn trang theo đường dẫn.
2. [ProtectedDashboard.jsx](src/components/dashboard/ProtectedDashboard.jsx) kiểm tra phiên. [Dashboard.jsx](src/Dashboard.jsx) chọn màn hình theo phần hash của URL và [cấu hình điều hướng](src/navigation.js).
3. [Các thành phần giao diện](src/components/README.md) gọi [lớp API](src/api/README.md) để tải dữ liệu, gửi thay đổi và cập nhật trạng thái.

`VITE_API_URL` là địa chỉ gốc của backend. Khi chạy cục bộ, dùng cổng 5173 cho giao diện và 3000 cho API. Backend kiểm tra quyền trên từng yêu cầu được bảo vệ.

[Mã nguồn](src/README.md) · [Tài nguyên tĩnh](public/README.md) · [Cài đặt và chạy](../documentation/start.md)
