# Năm học, học kỳ và lớp

[← Tra cứu chức năng](README.md) · [Tài liệu](../README.md)

[F2.1 Quản lý năm học](#academic-years) · [F2.2 Quản lý học kỳ](#semesters) · [F2.3 Quản lý lớp học](#classrooms)

<a id="academic-years"></a>

## F2.1 Quản lý năm học

**Điểm vào:** Nhà trường → Quản lý năm học, `#/tac-vu/1`.

### Theo luồng

1. [AcademicYearsPage.jsx](../../frontend/src/components/academic-years/AcademicYearsPage.jsx) sinh mã từ năm bắt đầu, mở modal thêm/sửa/xóa, tính trạng thái theo ngày Việt Nam và lọc danh sách.
2. [academic-years.js](../../frontend/src/api/academic-years.js) gọi `GET/POST /api/academic-years` hoặc `PUT/DELETE /api/academic-years/:id`.
3. [Route](../../backend/src/modules/academics/routes/academic-year.routes.js) → [Controller](../../backend/src/modules/academics/controllers/academic-year.controller.js) → [Service](../../backend/src/modules/academics/services/academic-year.service.js) → [Repository](../../backend/src/modules/academics/repositories/academic-year.repository.js).
4. Repository thao tác bảng `NAM_HOC`, đọc số học kỳ từ `HOC_KY` và trả `id, code, startDate, endDate, note, semesterCount`. Ngày qua API ở dạng `YYYY-MM-DD`.

### Quy tắc và kiểm tra

- Service kiểm tra định dạng mã, ngày bắt đầu trước ngày kết thúc, ghi chú tối đa 500 ký tự. MySQL bảo đảm mã duy nhất.
- Khi tạo với `createSemesters: true`, lưu hai học kỳ chia gần đều khoảng ngày trong cùng giao dịch. Giao diện bật mặc định, API mặc định tắt khi không gửi trường này.
- Đã có học kỳ hoặc lớp thì vẫn sửa được mã và ghi chú, nhưng giữ nguyên khoảng ngày. Xóa năm học sẽ xóa học kỳ cùng giao dịch. Nếu lớp tham chiếu, rollback và trả `409`.
- Trạng thái theo ngày khác với cờ `HienHanh`. Schema đã có ràng buộc tối đa một năm hiện hành. UI và API đặt năm hiện hành chưa có.
- Thử tạo với tùy chọn học kỳ bật/tắt, mã trùng, ngày sai, sửa ghi chú rồi tải lại và xóa năm có lớp. Nếu gặp lỗi cột `GhiChu`, xem [Note 5](core.md#local-data).

[Tra cứu chức năng](README.md) · [Trang chính](../../README.md)

<a id="semesters"></a>

## F2.2 Quản lý học kỳ

**Điểm vào:** Quản lý năm học → nút **Học kỳ** trên dòng cần chỉnh.

### Theo luồng

- [Semesters.jsx](../../frontend/src/components/academic-years/Semesters.jsx) khai báo các trường số học kỳ, bắt đầu và kết thúc. [SchoolRecords.jsx](../../frontend/src/components/shared/SchoolRecords.jsx) xử lý modal, danh sách và tải lại sau CRUD.
- [school-records.js](../../frontend/src/api/school-records.js) gọi `GET/POST /api/academic-years/:yearId/semesters` và `PUT/DELETE` cùng đường dẫn có thêm `/:id`.
- [Router](../../backend/src/modules/academics/routes/academics.routes.js) → [SemesterService](../../backend/src/modules/academics/services/semester.service.js) → [SemesterRepository](../../backend/src/modules/academics/repositories/semester.repository.js) → `NAM_HOC`, `HOC_KY`.
- Payload gồm `number` là số 1 hoặc 2 và `startDate, endDate` ở dạng `YYYY-MM-DD`. Danh sách trả thêm `id`, sắp theo số học kỳ. Khi đóng hộp thoại học kỳ, danh sách năm học tải lại số học kỳ.

### Quy tắc và kiểm tra

- Ngày bắt đầu có thể bằng ngày kết thúc. Toàn bộ khoảng ngày phải nằm trong năm học. Học kỳ I phải kết thúc trước ngày bắt đầu học kỳ II.
- MySQL bảo đảm duy nhất `(NamHocID, SoHocKy)`. Repository khóa dòng năm học bằng `FOR UPDATE` trong giao dịch để tránh hai phép ghi học kỳ đồng thời vượt qua kiểm tra.
- Thử sửa học kỳ tự tạo, thêm số trùng, nhập ngày nằm ngoài năm học và hai khoảng chạm cùng một ngày. Lỗi nhập hoặc ngoài năm trả `400`. Trùng hoặc sai thứ tự khoảng trả `409`.
- Nếu bổ sung ràng buộc từ điểm danh hoặc báo cáo, kiểm tra lại tác động của đổi ngày và xóa học kỳ. Hiện các chức năng đó chưa nối vào luồng này.

[Tra cứu chức năng](README.md) · [Trang chính](../../README.md)

<a id="classrooms"></a>

## F2.3 Quản lý lớp học

**Điểm vào:** Nhà trường → Quản lý lớp học, `#/tac-vu/2`.

### Theo luồng

1. [ClassroomsPage.jsx](../../frontend/src/components/classrooms/ClassroomsPage.jsx) lấy danh sách năm học rồi chọn năm đầu tiên API trả về. Trang hiển thị thống kê theo năm, tìm mã/tên không phân biệt hoa thường và lọc khối 10–12 trên dữ liệu đã tải.
2. [SchoolRecords.jsx](../../frontend/src/components/shared/SchoolRecords.jsx) hiển thị bảng, phân trang 4 lớp/trang và modal CRUD. [ClassroomsPage.css](../../frontend/src/components/classrooms/ClassroomsPage.css) định dạng riêng màn hình lớp. Năm học trong modal lấy từ bộ lọc; thao tác sửa giữ năm học gốc.
3. [school-records.js](../../frontend/src/api/school-records.js) gọi `GET/POST /api/academic-years/:yearId/classes` hoặc `PUT/DELETE` cùng đường dẫn có thêm `/:id`. Payload ghi gồm `code, name, grade`, trong đó `grade` là số. Danh sách trả thêm `id`.
4. [Router](../../backend/src/modules/academics/routes/academics.routes.js) → [ClassroomService](../../backend/src/modules/academics/services/classroom.service.js) → [ClassroomRepository](../../backend/src/modules/academics/repositories/classroom.repository.js) → `LOP_HOC`.

### Quy tắc và kiểm tra

- Mã và tên được trim, tối đa 20 và 60 ký tự. MySQL bảo đảm duy nhất `(NamHocID, MaLop)`. CRUD giới hạn theo năm học trong URL.
- Khi xóa, khóa ngoại từ xếp lớp, phân công và buổi điểm danh bảo vệ lớp. API trả `409` nếu đã có dữ liệu tham chiếu.
- Quy ước đề xuất là `<Khối><Chữ in hoa><Số thứ tự>`, ví dụ `10A1`. Code hiện chưa ép định dạng, chưa tự viết hoa hay so tiền tố với khối. Seed cũ có mã `10-MAU`. Nếu áp chuẩn, cần xét dữ liệu cũ và giữ `LopHocID` để bảo toàn quan hệ.
- Ô **Ngày xem sĩ số và GVCN** đặt mốc cho hai cột. Ngày mặc định là hôm nay theo giờ Việt Nam, lấy ngày đầu hoặc cuối nếu hôm nay nằm ngoài năm học. API danh sách nhận `?date=YYYY-MM-DD`, trả `effectiveDate`, `size`, `homeroomAssignmentId`, `teacher` và `teacherCode`.
- Sĩ số đếm học sinh phân biệt có giai đoạn xếp lớp hiệu lực. GVCN lấy từ phân công hiệu lực cùng ngày. Khi có ngày kết thúc, mốc đó không thuộc khoảng. Lớp trống hiện `0`, lớp chưa có GVCN hiện **Chưa phân công**.
- Seed năm `2030-2031`: lớp `10A1` hiển thị sĩ số 2 và GVCN `GV-MAU-01` từ đầu năm. Đã kiểm tra hai cột trên Chrome headless và xác nhận API hiển thị đúng GVCN vào ngày trước và ngay ngày thay.
- Seed năm `2030-2031` có 24 lớp, mỗi khối 8 lớp. Năm `2029-2030` có ca `12A1` được buổi điểm danh mẫu tham chiếu nếu năm được tạo từ seed. Thử tìm theo mã/tên, lọc, phân trang, tạo mã trùng cùng năm và xóa lớp có liên kết.

[Tra cứu chức năng](README.md) · [Trang chính](../../README.md)
