# Note 7 · F3.1 Quản lý hồ sơ học sinh

Admin mở **Tác vụ → Quản lý học sinh** tại `/dashboard#/tac-vu/3`. Danh sách tìm theo mã hoặc họ tên, không phân biệt hoa thường và hiển thị 10 dòng mỗi trang. Thêm, sửa và xác nhận xóa dùng hộp thoại. Danh sách tự tải lại sau khi lưu.

## Luồng và hợp đồng API

[StudentsPage](../../frontend/src/components/students/StudentsPage.jsx) → [SchoolRecords](../../frontend/src/components/shared/SchoolRecords.jsx) → [Fetch](../../frontend/src/api/school-records.js) → [router](../../backend/src/routes/school-record.routes.js) → [StudentService](../../backend/src/services/student.service.js) → [StudentRepository](../../backend/src/repositories/student.repository.js) → `HOC_SINH`.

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

## Kiểm tra và phạm vi tiếp theo

- Ngày 05/12/2026, kiểm tra API với hai vai trò, Origin, CRUD, mã trùng, ngày sai và xóa hồ sơ đã xếp lớp. Kiểm tra hồi quy API học kỳ và lớp.
- Edge headless đã kiểm tra đăng nhập, thêm, tìm theo mã và họ tên, sửa, tải lại, xóa và chặn GVCN khi mở trực tiếp màn hình. Hồ sơ và tài khoản sinh riêng cho bài kiểm tra đã được dọn sau khi chạy. Frontend qua lint và build.
- [Seed](../../database/seed.sql) có 33 hồ sơ mẫu mang mã `HS-2025-0001` đến `HS-2025-0033` để thử tìm kiếm và phân trang. Dùng `HS-2025-0001` để thử nhập mã trùng và `HS-2025-0000` để thử nhập sai định dạng. Hai hồ sơ còn lại dành cho [kiểm thử xếp lớp](note8.md).
