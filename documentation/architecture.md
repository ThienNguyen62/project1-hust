# Kiến trúc hệ thống

## Từ giao diện đến MySQL

Xem [mục lục module](../backend/src/modules/README.md) và [các hàm dùng chung](../backend/src/shared/README.md). Mỗi module đặt các file cùng nghiệp vụ cạnh nhau.

```mermaid
flowchart LR
    UI["React · Dashboard và hộp thoại"] -->|"Fetch API · JSON"| Route["Express · Route"]
    Route --> Controller["Hàm xử lý HTTP"]
    Controller --> Service["Service · Kiểm tra nghiệp vụ"]
    Service --> Repository["Repository · Truy vấn và giao dịch"]
    Repository -->|"mysql2 connection pool"| DB[("MySQL")]
```

API trao đổi dữ liệu thông thường bằng JSON. ExcelJS xử lý tệp XLSX. Khi tạo năm học kèm học kỳ, backend ghi dữ liệu trong cùng một giao dịch. MySQL dùng InnoDB và `utf8mb4`.

- [navigation.js](../frontend/src/navigation.js) khai báo menu và URL hash. [App.jsx](../frontend/src/App.jsx) chọn trang theo pathname. [Dashboard.jsx](../frontend/src/Dashboard.jsx) đọc hash để chọn màn hình trong Dashboard.
- [app.js](../backend/src/app.js) đăng ký CORS, JSON và route dưới `/api`. [server.js](../backend/src/server.js) lắng nghe cổng backend.
- Năm học có Controller riêng. Học kỳ và lớp dùng handler HTTP trong [record.routes.js](../backend/src/shared/http/record.routes.js). Router này chuẩn hóa ID dương và chuyển lỗi nghiệp vụ thành HTTP với JSON `{ message }`.
- [database.js](../backend/src/config/database.js) khởi tạo pool khi truy vấn lần đầu. `GET /api/health` kiểm tra HTTP và có thể thành công dù DB chưa sẵn sàng.

- Các màn hình quản lý có thể dùng lại [SchoolRecords.jsx](../frontend/src/components/shared/SchoolRecords.jsx) cho danh sách, modal và tải lại sau CRUD. Đặt kiểm tra nghiệp vụ ở Service, truy vấn có tham số ở Repository và các ràng buộc dữ liệu ở schema.

Luồng lưu điểm danh từ [AttendancePanel](../frontend/src/components/teachers/AttendancePanel.jsx) → [Fetch](../frontend/src/api/school-records.js) → [quyền](../backend/src/modules/attendance/routes/attendance.routes.js) → [kiểm tra thay đổi](../backend/src/modules/attendance/services/attendance.service.js) → [giao dịch](../backend/src/modules/attendance/repositories/attendance.repository.js). Tách hiển thị khỏi truy vấn để kiểm tra quyền, lịch sử và tính nhất quán ngay tại máy chủ.

## REST API

[Điểm vào](../backend/src/app.js) gắn các router dưới /api. [Quản trị](../backend/src/modules/management.routes.js) dùng /api/management. Các tuyến được bảo vệ kiểm tra phiên trước khi xử lý nghiệp vụ. Đọc hợp đồng từng nhóm trong [hồ sơ](README.md). Với 401 kiểm tra cookie và phiên, với 403 kiểm tra vai trò, quyền, phân công và Origin.

## Giao diện

Danh sách dùng modal thêm và sửa, tải lại sau lưu. Kiểm tra trạng thái tải, rỗng, lỗi, bàn phím, màn hình nhỏ và dữ liệu chưa lưu khi đổi trang.

## Công nghệ và phiên bản

[Bảng 5.1](report/5.1-technologies.md) trình bày công nghệ và tài liệu tham khảo. Phiên bản phụ thuộc được cố định trong các tệp khóa của [frontend](../frontend/package-lock.json) và [backend](../backend/package-lock.json). Xem [yêu cầu môi trường](start.md) trước khi cài đặt.
