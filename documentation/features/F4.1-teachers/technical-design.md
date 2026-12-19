# Thiết kế F4.1 · Quản lý giáo viên

## Giao diện và quyền

[TeachersPage.jsx](../../../frontend/src/components/teachers/TeachersPage.jsx) tại #/tac-vu/4 khai báo bốn trường ghi và cột username chỉ đọc. [SchoolRecords.jsx](../../../frontend/src/components/shared/SchoolRecords.jsx) lọc trên dữ liệu đã tải, phân trang và mở hộp thoại. Router yêu cầu phiên và Admin cho toàn bộ /teachers.

## REST API

| Phương thức và đường dẫn dưới /api | Đầu vào và hành vi |
| --- | --- |
| GET /teachers | Danh sách gồm id, code, name, email, phone và username |
| POST /teachers | Tạo từ code, name, email, phone. Trả 201 |
| PUT /teachers/:id | Cập nhật bốn trường của hồ sơ |
| DELETE /teachers/:id | Trả id đã xóa |

## Truy vấn và lỗi

[teacher.routes.js](../../../backend/src/modules/teachers/routes/teacher.routes.js) → [teacher.service.js](../../../backend/src/modules/teachers/services/teacher.service.js) → [teacher.repository.js](../../../backend/src/modules/teachers/repositories/teacher.repository.js). [Router CRUD](../../../backend/src/shared/http/record.routes.js) chuyển ID và nội dung yêu cầu tới service. Repository đọc GIAO_VIEN cùng TAI_KHOAN theo TaiKhoanID. Câu lệnh xóa chỉ áp dụng khi TaiKhoanID rỗng. Khóa ngoại từ PHAN_CONG_CHU_NHIEM bảo vệ lịch sử.

Dữ liệu sai trả 400, ID không tồn tại trả 404, mã trùng hoặc xóa hồ sơ có liên kết trả 409.

[Điểm gắn router](../../../backend/src/app.js) · [Schema MySQL](../../../database/schema.sql) · [Hồ sơ](README.md)
