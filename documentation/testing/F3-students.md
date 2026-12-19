# F3 · Kiểm thử học sinh

[Quy tắc](../features/F3-students.md) · [Ma trận](test-matrix.md)

| Ca ưu tiên cao | Điều kiện và thao tác | Kỳ vọng |
|---|---|---|
| HS-TC-01 · HS-BR-01 | Xếp lớp bắt đầu hôm nay, kết thúc hôm nay, chưa xếp | Lần lượt Đang học, Chưa xếp lớp, Chưa xếp lớp |
| HS-TC-02 · HS-BR-02 | Admin lọc năm, lớp và tên, xuất trên 10 dòng. Thử thêm khách và GVCN | Đủ 7 cột, đúng trạng thái, từ chối 401 và 403 |
| HS-TC-04 · HS-BR-01, 02 | Từ trang 2 chọn từng trạng thái rồi xuất Excel | Về trang 1, chỉ hiện và xuất học sinh khớp mọi bộ lọc |
| HS-TC-03 · HS-BR-02 | Xem địa chỉ dài, cuộn bảng và tải tệp | Dòng không ngắt, trang không tràn, tải được xlsx |

Ngày 18/12/2026, từ gốc dự án chạy `node --test tests/integration/students.test.js`. [HS-TC-01 và 02](../../tests/integration/students.test.js) PASS trên Express và MySQL tạm sau sửa khởi tạo test. Tệp thật có 7 cột, 12 học sinh sau lọc, khách nhận 401, GVCN nhận 403. Chạy `npm.cmd --prefix tests run e2e -- e2e/students.spec.js e2e/classrooms.spec.js --workers=1` đạt 3/3 gồm [HS-TC-03](../../tests/e2e/students.spec.js) PASS với Chrome mô phỏng API ở 1440 và 390 px. Chưa thử trình duyệt nối máy chủ thật.

HS-TC-04 PASS ngày 18/12/2026 với hai bộ thử trên. Chrome mô phỏng API xác nhận đổi trạng thái về trang đầu. MySQL tạm trả tệp chỉ có HS-2026-0012 khi kết hợp bốn bộ lọc. Chọn **Tất cả trạng thái** để bỏ điều kiện này.

## Kiểm tra trước đó và dữ liệu thử

- Ngày 05/12/2026, kiểm tra API với hai vai trò, Origin, CRUD, mã trùng, ngày sai và xóa hồ sơ đã xếp lớp. Kiểm tra hồi quy API học kỳ và lớp.
- Edge headless đã kiểm tra đăng nhập, thêm, tìm theo mã và họ tên, sửa, tải lại, xóa và chặn GVCN khi mở trực tiếp màn hình. Hồ sơ và tài khoản sinh riêng cho bài kiểm tra đã được dọn sau khi chạy. Frontend qua lint và build.
- [Dữ liệu mẫu Version 1.0](../testing/seed.md). Tìm HS-2026-0001 và HS-2026-0113 ở hai đầu dải mã.

Ngày 09/12/2026 đã kiểm tra API trên MySQL với tài khoản mẫu `gvcn-phancong-demo`, lớp `10-XL-MAU-1` và học sinh `HS-2029-0004`. Học sinh xuất hiện trước ngày chuyển và rời danh sách lớp cũ vào đúng ngày chuyển. Ca ngoài phạm vi, thiếu phiên, đầu vào sai và GVCN gọi API Admin đều đạt.

Đăng nhập gv001, mở **Lớp tôi phụ trách** và kiểm tra 5 học sinh lớp 10A1.

Muốn thử lịch sử nhiều lớp, thực hiện ca chuyển lớp bên dưới trước.

Ngày 07/12/2026, đã kiểm tra API trên MySQL. Hai yêu cầu đồng thời trả 201 và 409, để lại đúng một bản ghi xếp lớp và một nhật ký. Đã kiểm tra lịch sử và các phản hồi 401, 403, 400, 404. Dữ liệu thử đã được dọn. Frontend qua lint và build. Hộp thoại chưa được thao tác qua trình duyệt trong đợt này.

API trên MySQL đã qua ca chưa đăng nhập, chọn lại lớp cũ, ngày bằng ngày bắt đầu, lớp đích có buổi đã chốt và hai yêu cầu đồng thời. Đã xác nhận lịch sử, nhật ký và chi tiết điểm danh trước ngày chuyển. Frontend qua lint và build. Hộp thoại chưa được nghiệm thu trên trình duyệt.

[Dữ liệu mẫu Version 1.0](../testing/seed.md). Cả 113 học sinh đã có lớp. Tạo hồ sơ mới nếu muốn thử xếp lớp lần đầu.

Thử chuyển HS-2026-0003 từ 10A1 sang 10A2 sau 17/12/2026 trong năm hiện hành. Kiểm tra lịch sử lớp cũ ngày 17/12 và lớp mới từ ngày hiệu lực.

Bảng GVCN hiển thị ngày sinh theo dạng `DD/MM/YYYY` và giới tính. Kiểm tra trực tiếp trên MySQL cho `HS-2029-0004` đã xác nhận hai trường khớp hồ sơ và tài khoản ngoài phạm vi vẫn nhận danh sách rỗng. Dùng dữ liệu mẫu hiện có.
