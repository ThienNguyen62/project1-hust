# Thiết kế F3.1–F3.4 · Quản lý học sinh

## Luồng dữ liệu

Tại #/tac-vu/3, [StudentsPage.jsx](../../../frontend/src/components/students/StudentsPage.jsx) dùng [SchoolRecords.jsx](../../../frontend/src/components/shared/SchoolRecords.jsx) cho CRUD và [EnrollmentDialog.jsx](../../../frontend/src/components/students/EnrollmentDialog.jsx) cho lịch sử. Khi lưu xếp lớp thành công, trang tải lại danh sách. React lọc từ khóa và trạng thái trước phân trang.

## REST API

Nhánh /students yêu cầu phiên Admin. ID trong URL xác định đối tượng cần sửa.

| Phương thức và đường dẫn dưới /api | Đầu vào và hành vi |
| --- | --- |
| GET /students | yearId và classroomId tùy chọn. Trả hồ sơ và enrollmentStatus |
| POST /students · PUT /students/:id | code, name, birthDate, gender, address |
| DELETE /students/:id | Xóa hồ sơ chưa được tham chiếu |
| GET /students/excel | Thêm search và status vào bộ lọc. Trả workbook |
| GET /students/:studentId/enrollments | Lịch sử mới nhất trước |
| POST /students/:studentId/enrollments | yearId, classroomId, startDate |
| POST /students/:studentId/enrollments/transfer | Thêm sourceId của lần xếp cũ |

## Dữ liệu và giao dịch

- [student.routes.js](../../../backend/src/modules/students/routes/student.routes.js) → [student.service.js](../../../backend/src/modules/students/services/student.service.js) → [student.repository.js](../../../backend/src/modules/students/repositories/student.repository.js). Từ HOC_SINH, hai điều kiện EXISTS độc lập kiểm tra lịch sử và hiệu lực hôm nay qua XEP_LOP, LOP_HOC, NAM_HOC. [export.service.js](../../../backend/src/modules/excel/services/export.service.js) lọc lại từ khóa và trạng thái trên máy chủ.
- [enrollment.routes.js](../../../backend/src/modules/students/routes/enrollment.routes.js) → [enrollment.service.js](../../../backend/src/modules/students/services/enrollment.service.js) → [enrollment.repository.js](../../../backend/src/modules/students/repositories/enrollment.repository.js). Khóa năm, học sinh và lớp đích. Đọc BUOI_DIEM_DANH và CHI_TIET_DIEM_DANH trước khi sửa XEP_LOP. Ghi ENROLL_CREATE hoặc ENROLL_TRANSFER vào NHAT_KY_THAO_TAC cùng giao dịch. Xung đột trả 409.

[Điểm gắn router](../../../backend/src/app.js) · [Schema MySQL](../../../database/schema.sql) · [Hồ sơ](README.md)
