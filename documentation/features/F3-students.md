# F3.1–F3.4 · Quản lý học sinh

Admin quản lý một hồ sơ cho mỗi học sinh. Lịch sử lớp được lưu riêng để tra lại danh sách tại từng ngày. GVCN xem học sinh qua lớp phụ trách.

## Thao tác

Mở **Học sinh → Quản lý học sinh** bằng tài khoản Admin.

### Tra cứu và tải tệp

1. Nhập mã hoặc một phần họ tên. Chọn năm để tải các lớp, sau đó chọn lớp và trạng thái. Chọn **Tất cả trạng thái** để bỏ lọc này.
2. Đọc STT liên tục qua các trang 10 dòng. Cuộn ngang trong bảng để thấy địa chỉ, trạng thái và thao tác. Nếu thiếu học sinh, bỏ lọc lớp và năm để xem cả hồ sơ chưa xếp.
3. Chọn **Xuất Excel** để tải hoc-sinh.xlsx. Tệp gồm STT, mã, tên, ngày sinh, giới tính, địa chỉ và trạng thái. Nếu tải lỗi, kiểm tra phiên và kết nối rồi thử lại.

### Hồ sơ

Chọn **Thêm học sinh**, nhập ví dụ HS-2026-0123, Nguyễn An, 12/03/2011, Nam và địa chỉ nếu có. Nhấn **Lưu**. Nếu trùng mã, tìm hồ sơ trước khi tạo lại. Chọn **Sửa** trên dòng để cập nhật. Chọn **Xóa** rồi xác nhận khi hồ sơ chưa từng xếp lớp.

### Xếp và chuyển lớp

1. Mở **Xếp lớp**, xem lịch sử trong hộp thoại. Chọn năm, lớp và ngày vào rồi lưu. Kiểm tra lần xếp mới trong lịch sử.
2. Khi cần đổi lớp, chọn **Chuyển lớp**, năm, lần học cũ, lớp đích và ngày chuyển. Lưu rồi kiểm tra hai mốc tiếp giáp.
3. Nếu bị từ chối, kiểm tra ngày và lịch sử điểm danh trước khi chọn lại. Ngày vào ở tương lai chưa làm đổi trạng thái hôm nay.

## Quy tắc nghiệp vụ

| Mã | Quy tắc |
| --- | --- |
| HS-BR-01 | Đang học khi hôm nay theo giờ Việt Nam nằm trong năm học và một giai đoạn xếp lớp bất kỳ. Tính cả ngày vào, loại ngày kết thúc. Nếu không có thì hiển thị Chưa xếp lớp, kể cả khi đã có lịch vào lớp trong tương lai (DEC-02). Dashboard tính riêng số học sinh chưa từng có bản ghi xếp lớp trong năm được chọn. Học sinh có lịch tương lai trong năm không thuộc số này. |
| HS-BR-02 | Bảng và Excel áp dụng đồng thời từ khóa mã hoặc tên, năm, lớp và trạng thái. Năm và lớp xét lịch sử. Trạng thái vẫn tính hôm nay. Excel xuất mọi trang, không có thao tác. |
| HS-BR-03 | Mã duy nhất, chuẩn hóa chữ hoa, dạng HS-YYYY-NNNN với bốn chữ số cuối từ 0001 đến 9999. Họ tên bắt buộc, tối đa 100 ký tự. |
| HS-BR-04 | Ngày sinh hợp lệ, không sau hôm nay. Giới tính Nam, Nữ hoặc Khác. Địa chỉ tùy chọn tối đa 250 ký tự. |
| HS-BR-05 | Chỉ xóa hồ sơ không bị dữ liệu xếp lớp tham chiếu. Sửa hồ sơ không thay đổi giai đoạn học. |
| HS-BR-06 | Ngày vào phải thuộc năm của lớp. Không cho hai giai đoạn học trùng nhau. Không xếp mới nếu làm đổi danh sách buổi đã chốt. |
| HS-BR-07 | Chuyển từ đúng một giai đoạn đang hiệu lực, sang lớp khác cùng năm và sau ngày vào. Lớp mới kế thừa mốc kết thúc cũ. |
| HS-BR-08 | Chặn chuyển khi khoảng bị ảnh hưởng có buổi đã chốt ở lớp nguồn hoặc đích, hoặc kết quả điểm danh gắn lần xếp cũ. |

### Luồng chuyển lớp

Chọn học sinh → xác định lần xếp cũ tại ngày chuyển → kiểm tra điểm danh → đóng lần cũ → kiểm tra trùng → thêm lần mới và nhật ký. Nếu ghi thất bại, giao dịch khôi phục cả lần cũ.

Ví dụ chuyển từ 10A1 sang 10A2 ngày 15/10. Ngày 14/10 học sinh thuộc 10A1, ngày 15/10 thuộc 10A2. Tìm theo lịch sử cả hai lớp đều có thể thấy cùng hồ sơ.

## Thiết kế và xử lý

### Luồng dữ liệu

Tại #/tac-vu/3, [StudentsPage.jsx](../../frontend/src/components/students/StudentsPage.jsx) dùng [SchoolRecords.jsx](../../frontend/src/components/shared/SchoolRecords.jsx) cho CRUD và [EnrollmentDialog.jsx](../../frontend/src/components/students/EnrollmentDialog.jsx) cho lịch sử. Khi lưu xếp lớp thành công, trang tải lại danh sách. React lọc từ khóa và trạng thái trước phân trang.

### REST API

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

### Dữ liệu và giao dịch

- [student.routes.js](../../backend/src/modules/students/routes/student.routes.js) → [student.service.js](../../backend/src/modules/students/services/student.service.js) → [student.repository.js](../../backend/src/modules/students/repositories/student.repository.js). Từ HOC_SINH, hai điều kiện EXISTS độc lập kiểm tra lịch sử và hiệu lực hôm nay qua XEP_LOP, LOP_HOC, NAM_HOC. [export.service.js](../../backend/src/modules/excel/services/export.service.js) lọc lại từ khóa và trạng thái trên máy chủ.
- [enrollment.routes.js](../../backend/src/modules/students/routes/enrollment.routes.js) → [enrollment.service.js](../../backend/src/modules/students/services/enrollment.service.js) → [enrollment.repository.js](../../backend/src/modules/students/repositories/enrollment.repository.js). Khóa năm, học sinh và lớp đích. Đọc BUOI_DIEM_DANH và CHI_TIET_DIEM_DANH trước khi sửa XEP_LOP. Ghi ENROLL_CREATE hoặc ENROLL_TRANSFER vào NHAT_KY_THAO_TAC cùng giao dịch. Xung đột trả 409.

[Điểm gắn router](../../backend/src/app.js) · [Schema MySQL](../../database/schema.sql)

### Phạm vi tra cứu F3.2

`GET /api/students` nhận `yearId` và `classroomId` tùy chọn. Điều kiện `EXISTS` dò lịch sử `XEP_LOP` qua `LOP_HOC`, nên mỗi hồ sơ xuất hiện một lần trong kết quả. Bộ lọc tra cứu tất cả giai đoạn từng thuộc lớp.

GVCN gọi `GET /api/homeroom/students?classroomId=…&date=YYYY-MM-DD`. Route kiểm tra ID lớp và phiên, service kiểm tra vai trò và ngày. Repository lấy tài khoản từ phiên để đối chiếu `GIAO_VIEN` và `PHAN_CONG_CHU_NHIEM`, rồi trả ID, mã, họ tên, ngày sinh và giới tính của học sinh có bản ghi `XEP_LOP` hiệu lực trong cùng lớp, cùng ngày. Lớp ngoài phạm vi trả danh sách rỗng.

Bảng GVCN hiển thị ngày sinh theo dạng `DD/MM/YYYY` và giới tính.

### Ghi và đọc hồ sơ Admin

Hồ sơ · GET, PUT và DELETE trả 200, POST trả 201, JSON dùng trường `data`. Dữ liệu sai trả 400, thiếu hồ sơ 404, trùng mã 409. Database cũ cần [migration 004](../../database/migrations/004_student_code_format.sql).

- Các route dưới `/api/students` yêu cầu phiên Admin. Chưa đăng nhập trả 401. Vai trò thiếu quyền hoặc Origin không hợp lệ đối với yêu cầu ghi trả 403.
- Payload ghi gồm `code`, `name`, `birthDate` dạng `YYYY-MM-DD`, `gender` thuộc Nam/Nữ/Khác và `address` tùy chọn. Kết quả hồ sơ có thêm `id`. Địa chỉ bỏ trống lưu `NULL`.

- Dùng khóa ngoại `XEP_LOP.HocSinhID` với `ON DELETE RESTRICT` để giữ hồ sơ đã xếp lớp. Khi khóa ngoại chặn xóa, API trả 409. Phần này dùng schema hiện có.

## Phụ thuộc

Lịch sử lớp quyết định sĩ số, quyền xem danh sách, điểm danh và báo cáo. [Luồng liên chức năng](../dependencies.md) · [Kiểm thử](../testing/F3-students.md)
