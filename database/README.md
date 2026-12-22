# Cơ sở dữ liệu MySQL

MySQL lưu hồ sơ, phân quyền, phiên đăng nhập và lịch sử nghiệp vụ. Xem [mô hình 14 bảng](../documentation/database.md) và [phụ thuộc giữa các chức năng](../documentation/dependencies.md).

## Khởi tạo hệ thống mới

1. Dùng tài khoản quản trị chạy [schema.sql](schema.sql) để tạo `school_management`, các bảng, vai trò và quyền mặc định.
2. Mở [setup-user.sql](setup-user.sql) trong MySQL Workbench. Thay mật khẩu mẫu trong cửa sổ soạn thảo, chạy lệnh và đóng mà không lưu mật khẩu vào tệp. Nếu `school_app`@`localhost` đã tồn tại, chạy từ `GRANT`. Kiểm tra quyền SELECT, INSERT, UPDATE, DELETE bằng `SHOW GRANTS`.
3. Cập nhật [cấu hình backend](../documentation/start.md) và chạy `npm.cmd --prefix backend run db:check` từ thư mục gốc.
4. Với môi trường thử trống, [script nạp mẫu](../backend/src/scripts/seed-database.js) sử dụng [seed.sql](seed.sql). Xem [dữ liệu thử](../documentation/testing/seed.md).

## Cập nhật hệ thống đang dùng

[Sao lưu và kiểm tra khả năng phục hồi](../documentation/features/F8-utilities.md) trước khi thay đổi. Đối chiếu cấu trúc thực tế với [migration 001–005](migrations/README.md) để chọn bản cập nhật cần thiết. Lệnh `CREATE TABLE IF NOT EXISTS` trong schema không cập nhật cấu trúc bảng đã tồn tại.
