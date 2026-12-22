# Backend · REST API

Node.js và Express xử lý phiên đăng nhập, phân quyền, nghiệp vụ và truy cập MySQL. [server.js](src/server.js) mở cổng HTTP. [app.js](src/app.js) cấu hình CORS, JSON, khởi tạo các dịch vụ và đăng ký tuyến dưới `/api`.

| Thành phần | Trách nhiệm |
|---|---|
| [Các module](src/modules/README.md) | Định tuyến, kiểm tra quyền, xử lý nghiệp vụ và truy vấn theo chức năng |
| [Mã dùng chung](src/shared/README.md) | Xử lý HTTP và quy tắc dùng lại giữa các module |
| [Cấu hình](src/config/README.md) | Quản lý kết nối MySQL |
| [Script](src/scripts/README.md) | Kiểm tra kết nối và nạp dữ liệu mẫu |

Yêu cầu đi qua router và hàm xử lý HTTP tới service, sau đó tới repository. Nhóm quản trị dùng tiền tố `/api/management`. CORS cho phép gửi cookie từ `CLIENT_ORIGIN`.

`GET /api/health` kiểm tra máy chủ HTTP. Dùng `npm.cmd run db:check` trong thư mục backend để kiểm tra MySQL.

[Cài đặt và chạy](../documentation/start.md) · [Kiến trúc](../documentation/architecture.md) · [Kiểm thử](../tests/README.md) · [Bộ HTTP cũ có ghi dữ liệu](test/README.md)
