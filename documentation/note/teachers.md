# Giáo viên và phân công chủ nhiệm

[← Tra cứu chức năng](README.md) · [Tài liệu](../README.md)

[F4.1 Quản lý hồ sơ giáo viên](#profiles) · [F4.2–F4.4 Phân công chủ nhiệm](#homeroom)

<a id="profiles"></a>

## F4.1 Quản lý hồ sơ giáo viên

Admin mở **Giáo viên → Quản lý giáo viên** tại `/dashboard#/tac-vu/4`. Có thể thêm, sửa, xem và tìm theo mã hoặc họ tên. Danh sách hiển thị email, điện thoại và tên tài khoản đã liên kết. Hồ sơ mới có thể để trống thông tin liên hệ.

- `GET /api/teachers` đọc danh sách, `POST /api/teachers` tạo hồ sơ. `PUT /api/teachers/:id` sửa và `DELETE /api/teachers/:id` xóa. Các route yêu cầu Admin. Yêu cầu ghi phải có Origin hợp lệ.
- Hồ sơ lưu trong `GIAO_VIEN`. `TaiKhoanID` có thể trống và tham chiếu `TAI_KHOAN` khi đã được cấp. API hồ sơ chỉ đọc liên kết này. Xóa bị chặn nếu đã có tài khoản hoặc nếu hồ sơ được tham chiếu bởi `PHAN_CONG_CHU_NHIEM`.
- Seed có `GV-MAU-01` với thông tin liên hệ, `GV-MAU-02` với liên hệ để trống để thử sửa/xóa và `GV-MAU-03` với tài khoản mẫu đã liên kết để thử chặn xóa.

Đã kiểm tra CRUD, mã trùng, dữ liệu sai, Admin/GVCN, Origin và hai trường hợp chặn xóa qua API trên MySQL. Seed chạy lại hai lần, frontend qua lint và build. Chưa thao tác qua trình duyệt. Bước kế tiếp là phân công giáo viên chủ nhiệm.

[Tra cứu chức năng](README.md) · [Trang chính](../../README.md)

<a id="homeroom"></a>

## F4.2–F4.4 Phân công chủ nhiệm

**Giáo viên → Phân công chủ nhiệm** tại `/dashboard#/tac-vu/5`. Admin xem toàn bộ lớp của năm đã chọn, lọc trạng thái phân công và tìm theo mã/tên lớp hoặc giáo viên. GVCN hiển thị theo **Ngày xem**. Từng lớp có nút **Phân công** hoặc **Thay GVCN** và bảng lịch sử riêng. GVCN chỉ đọc những giai đoạn thuộc hồ sơ giáo viên liên kết với tài khoản đang đăng nhập, gồm cả các giai đoạn đã kết thúc.

Admin chọn khối để giới hạn ba số liệu tổng hợp. Trạng thái và từ khóa chỉ lọc danh sách. **Xuất Excel** tải tất cả dòng phù hợp, kể cả các trang sau. Ngày bắt đầu thuộc phân công có hiệu lực vào ngày xem. Xem [bộ chọn lớp](../../frontend/src/components/teachers/ClassSelection.jsx) và [hàm xuất Excel](../../backend/src/modules/excel/services/export.service.js). [Điểm danh](attendance.md) nằm trong nhóm Học sinh.

### API và quy tắc dữ liệu

- `GET /api/homeroom-assignments` trả danh sách theo quyền. `POST /api/homeroom-assignments` tạo phân công từ năm học, lớp, giáo viên, ngày bắt đầu và ngày kết thúc tùy chọn. `POST /api/homeroom-assignments/:id/replacement` thay giáo viên từ ngày hiệu lực. Hai thao tác ghi yêu cầu Admin và Origin hợp lệ.
- `PHAN_CONG_CHU_NHIEM` nối `GIAO_VIEN` với `LOP_HOC`. Khoảng có hiệu lực từ ngày bắt đầu đến trước ngày kết thúc. Ngày kết thúc trống nghĩa là đến hết năm học. Mỗi lớp chỉ có một phân công có hiệu lực tại một thời điểm.
- Khi thay, backend kiểm tra phân công cũ còn hiệu lực vào ngày thay và giáo viên mới khác giáo viên cũ. Bản ghi mới kế thừa mốc kết thúc cũ. Giao dịch khóa năm học và lớp, đóng bản ghi cũ, thêm bản ghi mới và lưu nhật ký `HOMEROOM_CHANGE`. Phân công lần đầu ghi `HOMEROOM_ASSIGN`. Lịch sử được giữ để xác định phạm vi theo ngày.

### Thử trên database phát triển

1. Admin mở màn hình **Phân công chủ nhiệm**. Chọn năm `2029-2030`, bấm **Phân công** ở lớp `10-XL-MAU-2`, chọn giáo viên `GV-MAU-02` và ngày bắt đầu `05/09/2029`.
2. Tìm lớp `10-XL-MAU-1`, bấm **Thay GVCN**, chọn `GV-MAU-01` và ngày `15/11/2029`. Lịch sử phải hiện cùng mốc cho ngày kết thúc bản ghi cũ và ngày bắt đầu bản ghi mới.
3. Đăng nhập bằng tài khoản phát triển `gvcn-phancong-demo` với mật khẩu mẫu `GvcnDemo!2029`. Tài khoản chỉ thấy các giai đoạn của `GV-PC-MAU-01`, kể cả sau khi được thay, và không có nút phân công.

Ngày 07/12/2026, đã kiểm tra API trên cổng 3000 và MySQL, gồm quyền Admin/GVCN, Origin, khoảng ngoài năm học, phân công đồng thời, giai đoạn liền nhau, yêu cầu thay gửi lại và nhật ký. Chrome headless đã thao tác tạo, thay, xem lịch sử, lọc tìm kiếm và tra cứu theo quyền GVCN. Seed chạy lại hai lần, frontend qua lint và build.

Sau khi đổi giao diện, Chrome headless đã xác nhận lớp chưa phân công hiện trong danh sách, thao tác phân công và thay được ngay trên dòng lớp, lịch sử cập nhật, đổi ngày xem hiện đúng GVCN và giáo viên vẫn chỉ xem được lịch sử của mình.

[Tra cứu chức năng](README.md) · [Trang chính](../../README.md)
