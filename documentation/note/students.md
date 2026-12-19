# Hồ sơ học sinh và xếp lớp

Hồ sơ hiện hành · [Quản lý học sinh](../features/F3.1-students/README.md)

Ghi chú dưới đây giữ các tham chiếu và bằng chứng theo từng giai đoạn.

[← Tra cứu chức năng](README.md) · [Tài liệu](../README.md)

[F3.1 Quản lý hồ sơ học sinh](#profiles) · [F3.3 Xếp lớp và F3.4 Chuyển lớp](#enrollment)

<a id="profiles"></a>

## F3.1 Quản lý hồ sơ học sinh

**HS-BR-01.** Trạng thái phản ánh ngày tải danh sách theo giờ Việt Nam. Đang học khi có lớp bất kỳ trong năm còn hiệu lực và ngày bắt đầu xếp lớp không sau hôm nay, ngày kết thúc để trống hoặc sau hôm nay. Các trường hợp khác hiển thị Chưa xếp lớp. Lọc lịch sử không thay đổi mốc tính trạng thái.

**HS-BR-02.** Admin cuộn ngang trong bảng để xem đủ địa chỉ, trạng thái và thao tác. Chọn **Xuất Excel** để tải toàn bộ kết quả theo năm, lớp, trạng thái và từ khóa, kể cả các trang sau. Tệp không chứa cột thao tác.

| Ca ưu tiên cao | Điều kiện và thao tác | Kỳ vọng |
|---|---|---|
| HS-TC-01 · HS-BR-01 | Xếp lớp bắt đầu hôm nay, kết thúc hôm nay, chưa xếp | Lần lượt Đang học, Chưa xếp lớp, Chưa xếp lớp |
| HS-TC-02 · HS-BR-02 | Admin lọc năm, lớp và tên, xuất trên 10 dòng. Thử thêm khách và GVCN | Đủ 7 cột, đúng trạng thái, từ chối 401 và 403 |
| HS-TC-04 · HS-BR-01, 02 | Từ trang 2 chọn từng trạng thái rồi xuất Excel | Về trang 1, chỉ hiện và xuất học sinh khớp mọi bộ lọc |
| HS-TC-03 · HS-BR-02 | Xem địa chỉ dài, cuộn bảng và tải tệp | Dòng không ngắt, trang không tràn, tải được xlsx |

GET /api/students trả thêm enrollmentStatus. GET /api/students/excel dùng cùng quyền Admin và cùng truy vấn với yearId, classroomId, sau đó lọc status và search theo mã hoặc tên trong [dịch vụ Excel](../../backend/src/modules/excel/services/export.service.js). Sau khi xếp hoặc chuyển lớp, bảng tự tải lại.

Ngày 18/12/2026, từ gốc dự án chạy `node --test tests/integration/students.test.js`. [HS-TC-01 và 02](../../tests/integration/students.test.js) PASS trên Express và MySQL tạm sau sửa khởi tạo test. Tệp thật có 7 cột, 12 học sinh sau lọc, khách nhận 401, GVCN nhận 403. Chạy `npm.cmd --prefix tests run e2e -- e2e/students.spec.js e2e/classrooms.spec.js --workers=1` đạt 3/3 gồm [HS-TC-03](../../tests/e2e/students.spec.js) PASS với Chrome mô phỏng API ở 1440 và 390 px. Chưa thử trình duyệt nối máy chủ thật.

HS-TC-04 PASS ngày 18/12/2026 với hai bộ thử trên. Chrome mô phỏng API xác nhận đổi trạng thái về trang đầu. MySQL tạm trả tệp chỉ có HS-2026-0012 khi kết hợp bốn bộ lọc. Chọn **Tất cả trạng thái** để bỏ điều kiện này.

Cột STT đứng trước Mã học sinh, đánh số liên tục qua các trang và bắt đầu từ 1 trong kết quả đã lọc.

Admin mở **Học sinh → Quản lý học sinh** tại `/dashboard#/tac-vu/3`. Danh sách tìm theo mã hoặc họ tên, không phân biệt hoa thường và hiển thị 10 dòng mỗi trang. Thêm, sửa và xác nhận xóa dùng hộp thoại. Danh sách tự tải lại sau khi lưu.

### Luồng và hợp đồng API

[StudentsPage](../../frontend/src/components/students/StudentsPage.jsx) → [SchoolRecords](../../frontend/src/components/shared/SchoolRecords.jsx) → [Fetch](../../frontend/src/api/school-records.js) → [router](../../backend/src/modules/students/routes/student.routes.js) → [StudentService](../../backend/src/modules/students/services/student.service.js) → [StudentRepository](../../backend/src/modules/students/repositories/student.repository.js) → `HOC_SINH`.

| Phương thức | Đường dẫn | Thành công |
| --- | --- | --- |
| GET | `/api/students` | 200, danh sách trong `data` |
| POST | `/api/students` | 201, hồ sơ vừa tạo trong `data` |
| PUT | `/api/students/:id` | 200, hồ sơ vừa sửa trong `data` |
| DELETE | `/api/students/:id` | 200, ID trong `data.id` |

- Tất cả route yêu cầu phiên Admin. Chưa đăng nhập trả 401. Vai trò thiếu quyền hoặc Origin không hợp lệ đối với yêu cầu ghi trả 403.
- Payload ghi gồm `code`, `name`, `birthDate` dạng `YYYY-MM-DD`, `gender` thuộc Nam/Nữ/Khác và `address` tùy chọn. Kết quả hồ sơ có thêm `id`. Địa chỉ bỏ trống lưu `NULL`.
- Mã hồ sơ có dạng `HS-XXXX-YYYY`. `XXXX` là năm nhập trường từ `0000` đến `9999`, `YYYY` là số thứ tự từ `0001` đến `9999`. API chuẩn hóa tiền tố thành chữ hoa. MySQL kiểm tra định dạng và tính duy nhất. Database cũ cần áp dụng [migration 004](../../database/migrations/004_student_code_format.sql) trước khi nạp lại seed.
- Service cũng kiểm tra họ tên, ngày sinh hợp lệ đến ngày hiện tại theo giờ Việt Nam và danh mục giới tính. Dữ liệu sai trả 400, hồ sơ thiếu trả 404, mã trùng trả 409.
- Dùng khóa ngoại `XEP_LOP.HocSinhID` với `ON DELETE RESTRICT` để giữ hồ sơ đã xếp lớp. Khi khóa ngoại chặn xóa, API trả 409. Phần này dùng schema hiện có.

### Kiểm tra và phạm vi tiếp theo

- Ngày 05/12/2026, kiểm tra API với hai vai trò, Origin, CRUD, mã trùng, ngày sai và xóa hồ sơ đã xếp lớp. Kiểm tra hồi quy API học kỳ và lớp.
- Edge headless đã kiểm tra đăng nhập, thêm, tìm theo mã và họ tên, sửa, tải lại, xóa và chặn GVCN khi mở trực tiếp màn hình. Hồ sơ và tài khoản sinh riêng cho bài kiểm tra đã được dọn sau khi chạy. Frontend qua lint và build.
- [Dữ liệu mẫu Version 1.0](../testing/seed.md). Tìm HS-2026-0001 và HS-2026-0113 ở hai đầu dải mã.

### F3.2 · Tra cứu theo năm học và lớp

Admin có thể lọc năm học và lớp trên cùng màn hình, kết hợp với ô tìm theo mã hoặc tên. Khi đổi năm, bộ lọc lớp được xóa và danh sách lớp được nạp lại. Nếu bỏ bộ lọc năm, danh sách gồm cả học sinh chưa xếp lớp.

`GET /api/students` nhận `yearId` và `classroomId` tùy chọn. Điều kiện `EXISTS` dò lịch sử `XEP_LOP` qua `LOP_HOC`, nên mỗi hồ sơ xuất hiện một lần trong kết quả. Bộ lọc tra cứu tất cả giai đoạn từng thuộc lớp.

GVCN gọi `GET /api/homeroom/students?classroomId=…&date=YYYY-MM-DD`. Route kiểm tra ID lớp và phiên, service kiểm tra vai trò và ngày. Repository lấy tài khoản từ phiên để đối chiếu `GIAO_VIEN` và `PHAN_CONG_CHU_NHIEM`, rồi trả ID, mã, họ tên, ngày sinh và giới tính của học sinh có bản ghi `XEP_LOP` hiệu lực trong cùng lớp, cùng ngày. Lớp ngoài phạm vi trả danh sách rỗng.

Ngày 09/12/2026 đã kiểm tra API trên MySQL với tài khoản mẫu `gvcn-phancong-demo`, lớp `10-XL-MAU-1` và học sinh `HS-2029-0004`. Học sinh xuất hiện trước ngày chuyển và rời danh sách lớp cũ vào đúng ngày chuyển. Ca ngoài phạm vi, thiếu phiên, đầu vào sai và GVCN gọi API Admin đều đạt.

Đăng nhập gv001, mở **Lớp tôi phụ trách** và kiểm tra 5 học sinh lớp 10A1.

Bảng GVCN hiển thị ngày sinh theo dạng `DD/MM/YYYY` và giới tính. Kiểm tra trực tiếp trên MySQL cho `HS-2029-0004` đã xác nhận hai trường khớp hồ sơ và tài khoản ngoài phạm vi vẫn nhận danh sách rỗng. Dùng dữ liệu mẫu hiện có.

Muốn thử lịch sử nhiều lớp, thực hiện ca chuyển lớp bên dưới trước.

[Tra cứu chức năng](README.md) · [Trang chính](../../README.md)

<a id="enrollment"></a>

## F3.3 Xếp lớp và F3.4 Chuyển lớp

Admin mở **Học sinh → Quản lý học sinh** và chọn **Xếp lớp** ở dòng học sinh. Hộp thoại cho chọn năm học, lớp và ngày vào lớp, sau đó hiển thị lịch sử xếp lớp.

- `GET /api/students/:studentId/enrollments` trả lịch sử. `POST` nhận `yearId`, `classroomId`, `startDate` và trả 201 khi tạo thành công. Cả hai yêu cầu phiên Admin. Yêu cầu ghi phải có Origin hợp lệ.
- `XEP_LOP` nối `HOC_SINH` với `LOP_HOC`. Năm học lấy từ `LOP_HOC.NamHocID`. Ngày bắt đầu phải thuộc năm học. Khi mới xếp, `DenNgay` là NULL và hiệu lực tính đến hết năm học. Với lịch sử có ngày kết thúc, ngày kết thúc là mốc loại trừ.
- Giao dịch khóa năm học, học sinh và lớp, kiểm tra khoảng trùng kể cả giữa các năm, rồi thêm bản ghi xếp lớp và nhật ký `ENROLL_CREATE` cùng lúc.

Ngày 07/12/2026, đã kiểm tra API trên MySQL. Hai yêu cầu đồng thời trả 201 và 409, để lại đúng một bản ghi xếp lớp và một nhật ký. Đã kiểm tra lịch sử và các phản hồi 401, 403, 400, 404. Dữ liệu thử đã được dọn. Frontend qua lint và build. Hộp thoại chưa được thao tác qua trình duyệt trong đợt này.

### Chuyển lớp

Admin chọn **Chuyển lớp** ở dòng học sinh, sau đó chọn năm học, bản ghi lớp cũ, lớp đích cùng năm và ngày chuyển. `POST /api/students/:studentId/enrollments/transfer` nhận thêm `sourceId` của bản ghi lớp cũ. Backend kiểm tra lại bản ghi tại ngày hiệu lực để yêu cầu cũ không ghi đè lên một lần chuyển vừa xảy ra.

Trong cùng một giao dịch, hệ thống đặt `DenNgay` của lớp cũ bằng ngày chuyển, tạo bản ghi lớp mới từ ngày đó đến mốc kết thúc ban đầu và ghi nhật ký `ENROLL_TRANSFER`. Ngày chuyển phải sau ngày bắt đầu của lớp cũ. Nếu có chi tiết điểm danh của bản ghi cũ hoặc buổi đã chốt của một trong hai lớp trong khoảng bị thay đổi, hệ thống từ chối. Điểm danh trước ngày chuyển giữ nguyên liên kết.

API trên MySQL đã qua ca chưa đăng nhập, chọn lại lớp cũ, ngày bằng ngày bắt đầu, lớp đích có buổi đã chốt và hai yêu cầu đồng thời. Đã xác nhận lịch sử, nhật ký và chi tiết điểm danh trước ngày chuyển. Frontend qua lint và build. Hộp thoại chưa được nghiệm thu trên trình duyệt.

### Dữ liệu thử trên web

[Dữ liệu mẫu Version 1.0](../testing/seed.md). Cả 113 học sinh đã có lớp. Tạo hồ sơ mới nếu muốn thử xếp lớp lần đầu.

Thử chuyển HS-2026-0003 từ 10A1 sang 10A2 sau 17/12/2026 trong năm hiện hành. Kiểm tra lịch sử lớp cũ ngày 17/12 và lớp mới từ ngày hiệu lực.

[Tra cứu chức năng](README.md) · [Trang chính](../../README.md)
