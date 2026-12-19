[← Tra cứu chức năng](README.md) · [Tài liệu](../README.md)

Hồ sơ hiện hành · [Quản lý điểm danh](../features/F5.1-attendance/README.md)

Ghi chú dưới đây giữ các tham chiếu và bằng chứng theo từng giai đoạn.

# F5.1–F5.5 Quản lý điểm danh

Mở **Học sinh → Quản lý điểm danh** tại `/dashboard#/diem-danh`. Mỗi lần thao tác áp dụng cho một lớp, ngày và buổi.

- Admin chọn năm học, ngày trong năm, sáng/chiều, khối (mặc định 10) và lớp. Trang dùng `GET /api/academic-years` và `GET /api/academic-years/:yearId/classes?date=...`, lọc theo trường `grade`.
- GVCN chọn ngày (mặc định hôm nay theo giờ Việt Nam), lớp và buổi. `GET /api/homeroom-assignments` chỉ trả phân công của tài khoản. Ngày học từ ngày bắt đầu đến trước ngày kết thúc phân công và không quá ngày cuối năm học. Một lớp hợp lệ được tự chọn.
- Trên bảng, C có mặt (API `P`), K vắng không phép (`U`), P vắng có phép (`E`). Chọn mới thay lựa chọn cũ. Bấm lại để bỏ thay đổi và trở về giá trị đã lưu. Mở biểu tượng bút cạnh tên để nhập ghi chú.
- Sĩ số và bốn nhóm kết quả tính cả các trang khác và bản nháp. Đánh dấu K/P rồi bấm **Điểm danh tự động** để điền C vào các dòng trống. Kiểm tra trước khi **Lưu điểm danh**. Chỉ nút lưu mới gửi kết quả. Đổi phạm vi hoặc tải lại bằng nút trong bảng sẽ hỏi trước khi bỏ bản nháp.
- GVCN cần `attendance.read` độc lập với `students.read`. Các quyền ghi, chốt, lịch sử lần lượt là `attendance.write`, `attendance.lock`, `attendance.history`. Backend kiểm tra phiên, quyền và phạm vi, trả `canWrite`, `canLock`, `canViewHistory`. Lưu đủ rồi chốt. Chỉ Admin mở khóa. Mở lịch sử để đối chiếu thay đổi.

## Mã nguồn và dữ liệu

Trong `frontend/src/components/teachers/`, `AttendancePage.jsx` chọn phạm vi và tạo lại `AttendancePanel.jsx` theo lớp/ngày/buổi. Panel quản lý bản nháp, thống kê, thao tác và lịch sử. `AttendancePage.css` định dạng riêng. `ClassSelection.jsx` phục vụ trang chủ nhiệm. Dữ liệu đi qua `frontend/src/api/school-records.js` tới routes, controller, service và repository trong `backend/src/modules/attendance/`. MySQL đối chiếu `PHAN_CONG_CHU_NHIEM`, `XEP_LOP` và lưu `BUOI_DIEM_DANH`, `CHI_TIET_DIEM_DANH`.

## API

Các API xác thực phiên. Yêu cầu ghi kiểm tra thêm Origin. Bộ lọc chung gồm `classroomId`, `date` dạng `YYYY-MM-DD` và `period` là `AM` hoặc `PM`.

| API | Hành vi |
| --- | --- |
| `GET /api/attendance/scope` | Trả `session` hoặc `null`, danh sách học sinh kèm kết quả đã ghi và `canWrite`. |
| `PUT /api/attendance/results` | Ghi các dòng thay đổi. Mỗi dòng gửi ID học sinh, ID lần xếp lớp, P/E/U, ghi chú và giá trị cũ để phát hiện thay đổi đồng thời. Lần lưu đầu tạo buổi OPEN hoặc chuyển PLANNED sang OPEN. |
| `POST /api/attendance/lock` | Chuyển OPEN sang LOCKED khi tất cả học sinh có đúng một kết quả. Trả mã học sinh còn thiếu nếu chưa đủ. |
| `POST /api/attendance/unlock` | Admin chuyển LOCKED về OPEN, giữ kết quả từng học sinh. |
| `GET /api/attendance/history` | Trả thời điểm, tài khoản, học sinh, trạng thái và ghi chú trước/sau theo buổi. |

Danh sách lấy từ `XEP_LOP` vào ngày học. Admin thao tác toàn trường. GVCN đọc trong khoảng phân công vào ngày học và chỉ ghi/chốt nếu vẫn có phân công lớp vào ngày thao tác theo giờ Việt Nam. Buổi LOCKED hoặc CANCELLED bị chặn ghi. Học sinh chưa ghi có giá trị trống. Ghi chú tối đa 500 ký tự.

Ghi, chốt và mở khóa dùng giao dịch chung với nhật ký `NHAT_KY_THAO_TAC`. Giao dịch khóa dòng năm học rồi lớp, sau đó đọc lại phạm vi, danh sách và trạng thái. Xếp hoặc chuyển lớp làm thay đổi danh sách buổi đã chốt bị từ chối. Chi tiết vẫn tham chiếu đúng lần xếp lớp thông qua khóa ngoại ghép. Dùng schema và migration hiện có.

## Thử trên web

[Dữ liệu mẫu Version 1.0](../testing/seed.md). Dùng gv001, lớp 10A1 ngày 17/12/2026 để xem buổi sáng đã chốt và chiều đã lưu.

Trên dữ liệu thử, kiểm tra lớp trên 10 học sinh, đổi C/K/P, điền tự động và đối chiếu trang 2. Hủy đổi ngày khi chưa lưu rồi kiểm tra bản nháp. Thử GVCN chỉ đọc, ngày kết thúc phân công, chốt thiếu và đủ, mở khóa bằng Admin, xem lịch sử. Giai đoạn 4 dùng Chrome và API mô phỏng, chưa nghiệm thu lưu trên MySQL thật.

### Ca mẫu và kết quả trước giai đoạn 4

Dùng tài khoản `gvcn-phancong-demo` và lớp `10-DD-MAU` của năm `2026-2027` để thử ghi. Với database phát triển hiện tại, chọn buổi sáng ngày 11/11/2026. Ghi `HS-2026-9101` Có mặt và lưu. Thử chốt để thấy mã `HS-2026-9102` còn thiếu. Ghi dòng còn lại, lưu rồi chốt. Qua Admin mở khóa, sửa và xem lịch sử trước/sau. Chọn một ngày hoặc buổi chưa có kết quả nếu đã dùng ca mẫu này.

Lớp `10-XL-MAU-1` của năm `2029-2030` dùng thử chọn phạm vi và xem theo lịch sử; tài khoản mẫu không có quyền ghi cho lớp này vào ngày 09/12/2026.

| Ngày và buổi với seed gốc | Kết quả mong đợi |
| --- | --- |
| 05/09/2029, sáng | Đã lên lịch, danh sách có `HS-2029-0004`. |
| 05/09/2029, chiều | Đã hủy, danh sách học sinh vẫn theo cùng ngày. |
| 06/09/2029, sáng | Chưa có buổi, danh sách lớp cũ không còn `HS-2029-0004`. |

Đã kiểm tra HTTP trên MySQL cho chọn phạm vi, ghi từng phần, chỉnh sửa, chốt thiếu/đủ, chặn ghi khi khóa, mở khóa Admin, giữ chi tiết, lịch sử, ghi đồng thời, gửi lại, dữ liệu sai và phân quyền. Đã kiểm tra đăng nhập bằng tài khoản mẫu và đọc lớp thực hành trên cổng 3000. Frontend qua lint và build. Còn nghiệm thu thao tác lưu/chốt/mở khóa trên trình duyệt.

[Tra cứu chức năng](README.md) · [Trang chính](../../README.md)
