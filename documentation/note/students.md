# Hồ sơ học sinh và xếp lớp

[← Tra cứu chức năng](README.md) · [Tài liệu](../README.md)

[F3.1 Quản lý hồ sơ học sinh](#profiles) · [F3.3 Xếp lớp và F3.4 Chuyển lớp](#enrollment)

<a id="profiles"></a>

## F3.1 Quản lý hồ sơ học sinh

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
- [Seed](../../database/seed.sql) có 33 hồ sơ mẫu mang mã `HS-2025-0001` đến `HS-2025-0033` để thử tìm kiếm và phân trang. Dùng `HS-2025-0001` để thử nhập mã trùng và `HS-2025-0000` để thử nhập sai định dạng. Nhóm hồ sơ `HS-2029-*` phục vụ kiểm thử tra cứu, [xếp lớp và chuyển lớp](students.md#enrollment).

### F3.2 · Tra cứu theo năm học và lớp

Admin có thể lọc năm học và lớp trên cùng màn hình, kết hợp với ô tìm theo mã hoặc tên. Khi đổi năm, bộ lọc lớp được xóa và danh sách lớp được nạp lại. Nếu bỏ bộ lọc năm, danh sách gồm cả học sinh chưa xếp lớp.

`GET /api/students` nhận `yearId` và `classroomId` tùy chọn. Điều kiện `EXISTS` dò lịch sử `XEP_LOP` qua `LOP_HOC`, nên mỗi hồ sơ xuất hiện một lần trong kết quả. Bộ lọc tra cứu tất cả giai đoạn từng thuộc lớp.

GVCN gọi `GET /api/homeroom/students?classroomId=…&date=YYYY-MM-DD`. Route kiểm tra ID lớp và phiên, service kiểm tra vai trò và ngày. Repository lấy tài khoản từ phiên để đối chiếu `GIAO_VIEN` và `PHAN_CONG_CHU_NHIEM`, rồi trả ID, mã, họ tên, ngày sinh và giới tính của học sinh có bản ghi `XEP_LOP` hiệu lực trong cùng lớp, cùng ngày. Lớp ngoài phạm vi trả danh sách rỗng.

Ngày 09/12/2026 đã kiểm tra API trên MySQL với tài khoản mẫu `gvcn-phancong-demo`, lớp `10-XL-MAU-1` và học sinh `HS-2029-0004`. Học sinh xuất hiện trước ngày chuyển và rời danh sách lớp cũ vào đúng ngày chuyển. Ca ngoài phạm vi, thiếu phiên, đầu vào sai và GVCN gọi API Admin đều đạt.

Trên web, mở **Lớp tôi phụ trách**, tìm lớp `10-XL-MAU-1` và bấm **Xem danh sách học sinh**. Ngày xem mặc định là ngày bắt đầu của phân công đã mở. Với seed gốc, xem ngày 05/09/2029 sẽ thấy `HS-2029-0004`, đổi sang 06/09/2029 thì học sinh rời danh sách lớp cũ. Giao diện hiển thị trạng thái tải, danh sách trống và lỗi có nút thử lại. Frontend đã qua lint và build. Thao tác trên trình duyệt còn chờ nghiệm thu.

Bảng GVCN hiển thị ngày sinh theo dạng `DD/MM/YYYY` và giới tính. Kiểm tra trực tiếp trên MySQL cho `HS-2029-0004` đã xác nhận hai trường khớp hồ sơ và tài khoản ngoài phạm vi vẫn nhận danh sách rỗng. Dùng dữ liệu mẫu hiện có.

Seed có `HS-2029-0004` thuộc hai lớp ở hai giai đoạn trong năm `2029-2030`. Tìm mã đó, chọn từng lớp `10-XL-MAU-1` và `10-XL-MAU-2`: mỗi bộ lọc đều hiện đúng một hồ sơ. Đã xác minh API trên MySQL, bộ lọc sai, quyền và seed chạy lại. Frontend qua lint và build. Chưa kiểm tra bộ lọc bằng trình duyệt.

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

Sau khi áp dụng migration 004, chạy seed trên database phát triển. Trong **Quản lý học sinh**, tìm mã `HS-2029-0001` để thử xếp lớp thành công lần đầu. Chọn năm `2029-2030`, lớp `10-XL-MAU-1` và ngày bắt đầu của năm học. Với mã `HS-2029-0002`, chọn cùng năm học và ngày, nhưng chọn lớp `10-XL-MAU-2`. Hệ thống phải từ chối vì học sinh này đã được xếp vào `10-XL-MAU-1`.

Để thử chuyển lớp, dùng `HS-2029-0003` trong năm `2029-2030`, chuyển từ `10-XL-MAU-1` sang `10-XL-MAU-2` ngày `15/11/2029`. Lịch sử cần có hai dòng với ngày kết thúc lớp cũ và ngày bắt đầu lớp mới cùng là `2029-11-15`. Chạy lại seed giữ lịch sử đã lưu.

[Tra cứu chức năng](README.md) · [Trang chính](../../README.md)
