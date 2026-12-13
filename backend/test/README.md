# Kiểm thử tích hợp trên MySQL riêng

[mvp.integration.js](mvp.integration.js) thực hiện yêu cầu HTTP với Express và kiểm tra kết quả trên MySQL. Bộ thử đổi mật khẩu tài khoản mẫu, chuyển lớp, ghi điểm danh, nhập Excel và thay quyền. Chỉ chạy trên bộ dữ liệu thử mới, tách khỏi database đang dùng.

## Chuẩn bị

1. Dùng một MySQL thử trên 127.0.0.1 với cổng riêng khác 3306. Tên thư mục dữ liệu phải là `school-mvp-` kèm 32 ký tự hex theo điều kiện trong script.
2. Nạp [schema.sql](../../database/schema.sql) và [seed.sql](../../database/seed.sql) trên máy chủ thử. Cấu hình DB_HOST, DB_PORT, DB_USER, DB_PASSWORD và DB_NAME cho phiên PowerShell thử nghiệm. Đặt MVP_TEST_DIR bằng giá trị @@datadir bỏ dấu phân cách cuối.
3. Đọc [điều kiện ngày của tài khoản GVCN mẫu](../../documentation/note/management/accounts-reports-excel.md) trước khi chạy. Ca ghi phụ thuộc ngày hệ thống và năm học 2026–2027.

Từ thư mục gốc chạy `node backend/test/mvp.integration.js`. Dòng cuối `Passed HTTP checks` cho biết số yêu cầu đã kiểm tra. Các thao tác trên trình duyệt được nghiệm thu riêng.

[Kiểm thử dự án](../../documentation/testing/README.md) · [Backend](../README.md)
