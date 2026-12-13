# Kiến trúc và điểm vào

## Luồng chung

Xem [mục lục module](../../../backend/src/modules/README.md) và [các hàm dùng chung](../../../backend/src/shared/README.md). Mỗi module đặt các file cùng nghiệp vụ cạnh nhau.

React/Vite → lớp gọi Fetch → Express → handler HTTP → Service → Repository → MySQL qua pool mysql2 → JSON → cập nhật React.

- [navigation.js](../../../frontend/src/navigation.js) khai báo menu và URL hash. [App.jsx](../../../frontend/src/App.jsx) chọn trang theo pathname. [Dashboard.jsx](../../../frontend/src/Dashboard.jsx) đọc hash để chọn màn hình trong Dashboard.
- [app.js](../../../backend/src/app.js) đăng ký CORS, JSON và route dưới `/api`. [server.js](../../../backend/src/server.js) lắng nghe cổng backend.
- Năm học có Controller riêng. Học kỳ và lớp dùng handler HTTP trong [record.routes.js](../../../backend/src/shared/http/record.routes.js). Router này chuẩn hóa ID dương và chuyển lỗi nghiệp vụ thành HTTP với JSON `{ message }`.
- [database.js](../../../backend/src/config/database.js) khởi tạo pool khi truy vấn lần đầu. `GET /api/health` kiểm tra HTTP và có thể thành công dù DB chưa sẵn sàng.

## Phạm vi hiện tại

- MySQL là database đang kết nối. SQL Server từng được nhắc trong yêu cầu, nhưng repo chưa có driver hoặc Repository SQL Server.
- MVP có Admin và GVCN. Đăng nhập và phiên dùng tài khoản MySQL. Các API năm học, học kỳ, lớp học và hồ sơ học sinh yêu cầu Admin. Xem [Note 6](../accounts/login.md).
- Hồ sơ học sinh dùng router quản lý danh sách chung và truy vấn theo ID hồ sơ. Xếp lớp, phân công GVCN, điểm danh và báo cáo có [module riêng](../../../backend/src/modules/README.md). Xem [Note 7](../students/profiles.md).
- Khi thêm màn hình quản lý, kiểm tra khả năng dùng lại [SchoolRecords.jsx](../../../frontend/src/components/shared/SchoolRecords.jsx) cho danh sách, modal và tải lại sau CRUD. Đặt kiểm tra nghiệp vụ ở Service, truy vấn có tham số ở Repository và các ràng buộc dữ liệu ở schema.

[Tra cứu chức năng](../README.md) · [Trang chính](../../../README.md)
