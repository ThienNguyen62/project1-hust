# Thiết kế F2.3

## Giao diện

[Dashboard](../../../frontend/src/Dashboard.jsx) mở [trang lớp](../../../frontend/src/components/classrooms/ClassroomsPage.jsx) tại #/tac-vu/2. ClassDetail dùng dialog gốc và kiểu academic-years-dialog. Mở chi tiết không đổi URL hay dựng lại bảng lớp. Khi đóng, component hủy yêu cầu đang tải. [PaginatedTable](../../../frontend/src/components/shared/PaginatedTable.jsx) trong vùng cuộn có trạng thái trang riêng. [SchoolRecords](../../../frontend/src/components/shared/SchoolRecords.jsx) quản lý hộp thoại và tải lại sau ghi.

## REST API và quyền

[Router Admin](../../../backend/src/modules/academics/routes/academics.routes.js) dùng [CRUD chung](../../../backend/src/shared/http/record.routes.js) dưới `/api/academic-years/:yearId/classes`.

| Phương thức và phần nối | Dữ liệu và phản hồi |
|---|---|
| GET | date dạng YYYY-MM-DD. Trả id, code, name, grade, effectiveDate, size, teacher, teacherCode và thông tin khóa |
| GET /:id | Cùng ngày xem và danh sách students gồm id, code, name |
| GET /excel | date, search, grade, teacher. Giá trị none lọc chưa phân công. [ExcelJS](../../../backend/src/modules/excel/services/classroom-export.service.js) xuất STT, mã, tên, khối, năm, sĩ số và GVCN |
| POST, PUT /:id | code, name và grade dạng số. Trả lớp đã lưu |
| DELETE /:id | Trả id đã xóa |

## Dữ liệu và giao dịch

[Service](../../../backend/src/modules/academics/services/classroom.service.js) kiểm tra đầu vào. [Repository](../../../backend/src/modules/academics/repositories/classroom.repository.js) nối NAM_HOC với LOP_HOC, đếm học sinh phân biệt từ XEP_LOP và chọn PHAN_CONG_CHU_NHIEM hiệu lực mới nhất. Chi tiết đọc thêm HOC_SINH. Sắp theo khối rồi mã.

Khi ghi, giao dịch kiểm tra Admin, khóa năm và lớp để tuần tự hóa kiểm tra trùng trong năm. Kiểm tra cả BUOI_DIEM_DANH và lịch sử trước khi ghi lớp cùng NHAT_KY_THAO_TAC. Lỗi ghi nhật ký hủy giao dịch. Không cần migration. Mã 400 báo đầu vào sai, 401 thiếu phiên, 403 sai quyền, 404 lớp không thuộc năm, 409 xung đột nghiệp vụ.

Các cờ gradeLocked, hasAssignment và lý do deleteReason được tính từ lịch sử. Khi ghi, backend kiểm tra lại dữ liệu phụ thuộc và lưu CLASS_CREATE, CLASS_UPDATE hoặc CLASS_DELETE vào NHAT_KY_THAO_TAC cùng thay đổi LOP_HOC.
