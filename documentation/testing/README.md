# Kiểm thử và bằng chứng

## Tra cứu ca kiểm thử theo chức năng

- [F1 · Xác thực, tài khoản và phân quyền](F1-accounts.md)
- [F2.1 · Năm học](F2.1-school-years.md) · [F2.2 · Học kỳ](F2.2-semesters.md) · [F2.3 · Lớp học](F2.3-classrooms.md)
- [F3 · Học sinh](F3-students.md)
- [F4.1 · Giáo viên](F4.1-teachers.md) · [F4.2–F4.4 · Phân công chủ nhiệm](F4.2-homeroom.md)
- [F5 · Điểm danh](F5-attendance.md) · [F6 · Báo cáo chuyên cần](F6-reports.md)
- [F7 · Nhật ký, nhập Excel và sao lưu](F7-utilities.md) · [Trang chủ và thông báo](dashboard.md)

Các tệp theo chức năng mô tả điều kiện, thao tác và kết quả mong đợi. Đối chiếu mã ca với bằng chứng từng đợt trước khi kết luận đạt hay chưa đạt.

[Ma trận](test-matrix.md) · [Hồi quy](regression.md) · [Dữ liệu thử](seed.md) · [Lệnh chạy](../../tests/README.md)

Chỉ ghi dữ liệu trên MySQL thử độc lập đã xác minh. Phân biệt Unit, HTTP với MySQL, Playwright giả lập API và web nối backend thật. Ghi ngày, phiên bản, môi trường, lệnh, kỳ vọng, kết quả, lỗi và giới hạn. Bộ [HTTP cũ](../../backend/test/README.md) có thao tác ghi và phụ thuộc mã mẫu cũ.

## Nghiệm thu V1.0

Xem [FINAL-03 đến FINAL-05](test-matrix.md) và [cách chạy lại](../../tests/README.md). Các mục dưới đây lưu kết quả theo từng đợt, kể cả phần chưa chạy ở thời điểm đó. Mã dữ liệu mẫu cũ có thể khác [bộ mẫu hiện hành](seed.md).

## T1 · 17/12/2026

Playwright phát hiện một [smoke test](../../tests/e2e/smoke.spec.js). Chrome headless và headed đều đạt 1/1 khi tải trang chủ và kiểm tra tiêu đề chính. Không gọi backend hay ghi database.

## F1 · Phiên và quyền

- Dùng Admin hiện có mở **Danh sách vai trò**, xem quyền Admin cố định. Chọn GVCN, tắt **Xem học sinh lớp phụ trách** rồi lưu.
- Tải lại web bằng gv001. Kiểm tra nút xem học sinh bị ẩn và API trả 403. Bật lại quyền sau khi thử.
- Trong **Phân cấp cho tài khoản**, đổi vai trò của tài khoản thử nghiệm, kiểm tra phiên của tài khoản đó. Hạ Admin hoạt động cuối cùng phải bị từ chối.
- Đã kiểm tra HTTP trên MySQL riêng cho quyền mặc định, từ chối GVCN vào quản trị, hiệu lực quyền trong phiên hiện tại, thay vai trò, cập nhật đồng thời, nhật ký và migration chạy lại. Đã xác nhận database phát triển có đủ năm quyền mặc định, đăng nhập GVCN qua cổng 3000 và đọc danh sách vai trò/tài khoản bằng phiên Admin qua API. Frontend qua lint và build. Còn nghiệm thu thao tác trên trình duyệt.

- Thử khóa và mở lại gv017. Tạo hồ sơ giáo viên mới để thử cấp tài khoản.

## F2.2 · Học kỳ

- Thử sửa học kỳ tự tạo, thêm số trùng, nhập ngày nằm ngoài năm học và hai khoảng chạm cùng một ngày. Lỗi nhập hoặc ngoài năm trả `400`. Trùng hoặc sai thứ tự khoảng trả `409`.

[Thử F3](F3-students.md) · [Năm và lớp](test-matrix.md)

## F4 · Giáo viên và phân công

- [Dữ liệu mẫu Version 1.0](../testing/seed.md). GV001–GV018 đều có thông tin liên hệ và tài khoản.

Đã kiểm tra CRUD, mã trùng, dữ liệu sai, Admin/GVCN, Origin và hai trường hợp chặn xóa qua API trên MySQL. Seed chạy lại hai lần, frontend qua lint và build. Chưa thao tác qua trình duyệt. Bước kế tiếp là phân công giáo viên chủ nhiệm.

1. Admin mở **Phân công chủ nhiệm**, chọn 2026-2027.
2. Chọn 10A5 và phân công GV013 từ hôm nay.
3. Đăng nhập gv013 để kiểm tra lớp mới từ ngày hiệu lực.

Ngày 07/12/2026, đã kiểm tra API trên cổng 3000 và MySQL, gồm quyền Admin/GVCN, Origin, khoảng ngoài năm học, phân công đồng thời, giai đoạn liền nhau, yêu cầu thay gửi lại và nhật ký. Chrome headless đã thao tác tạo, thay, xem lịch sử, lọc tìm kiếm và tra cứu theo quyền GVCN. Seed chạy lại hai lần, frontend qua lint và build.

Sau khi đổi giao diện, Chrome headless đã xác nhận lớp chưa phân công hiện trong danh sách, thao tác phân công và thay được ngay trên dòng lớp, lịch sử cập nhật, đổi ngày xem hiện đúng GVCN và giáo viên vẫn chỉ xem được lịch sử của mình.

## F5 · Điểm danh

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

## Dashboard và thông báo

- Kiểm thử với gvcn-phancong-demo trả về GV-PC-MAU-01. API thiếu phiên trả 401. Kiểm tra service với mốc 07/12/2026 cho thấy Admin nhận nhắc việc ở 11-DB-MAU, 12-DB-MAU, GVCN mẫu không thấy lớp ngoài phân công. Không có quyền đọc thì không nhận nhắc điểm danh. Để thử trên web dùng lớp 10-DD-MAU, lưu buổi hôm nay rồi mở chuông, chốt xong mở lại để kiểm tra mục biến mất. Thử thêm trạng thái trống, lỗi mạng, điều hướng bàn phím và màn hình nhỏ. Đã kiểm tra kết xuất React tĩnh, chưa nghiệm thu tương tác trình duyệt.

[Dữ liệu mẫu Version 1.0](../testing/seed.md). Dashboard năm 2026-2027 có 15 lớp, 113 học sinh và 12 GVCN.

Đã xác minh API trên MySQL, seed chạy lại, các nhóm công việc, tương tác biểu đồ, bố cục máy tính và điện thoại, cùng quyền Admin/GVCN trên Chrome headless. Frontend qua lint và build.

## Quản trị, báo cáo và Excel · 13/12/2026

Admin chọn ngày 17/12/2026, năm 2026-2027. Đối chiếu [Dữ liệu mẫu Version 1.0](../testing/seed.md).

Lint và build frontend đạt. [Bộ kiểm thử HTTP](../../backend/test/mvp.integration.js) chạy trên MySQL 8 riêng, chỉ dùng dữ liệu mẫu. Bản chạy cuối qua 79 yêu cầu HTTP, gồm chuyển lớp, phân quyền theo ngày, thu hồi phiên, lỗi Excel, nhập và đọc lại workbook xuất. Sao lưu và phục hồi vào schema mới đã đối chiếu 14 bảng, 47 học sinh, 8 chi tiết điểm danh và 0 phiên chưa thu hồi.

Bộ HTTP cũ phụ thuộc mã mẫu cũ và môi trường thử riêng. Không chạy trên database phát triển. Xem [Dữ liệu mẫu Version 1.0](../testing/seed.md).

Chưa nghiệm thu trình duyệt. Cần kiểm tra modal, chuyển trang, danh sách trống, lỗi mạng, thao tác tải lên và tải xuống thực tế, hiển thị khi thu nhỏ màn hình.

## Đánh giá 19/12/2026 · kết quả lịch sử

| Kiểm thử | Kết quả lịch sử |
|---|---|
| Unit | PASS 18/18 |
| Integration với MySQL thử độc lập | PASS 3/3 bộ |
| Lint và build | PASS |
| Giữ bản nháp khi phân trang | PASS với API mô phỏng |
| Giữ bản nháp khi rời màn hình | FAIL với API mô phỏng |
| Lọc GVCN mã `none` | FAIL |
| Excel với mã `none` | FAIL |
| Xác nhận đầy đủ danh sách năm giao | FAIL với kết nối giả |
| Web nối Express và MySQL thật toàn luồng | NOT RUN |
| Kiểm thử tải đồng thời | NOT RUN |

[Chi tiết môi trường và giới hạn](../overview.md#L1205-L1228). Không cộng các bài tự động vào tổng số ca nghiệp vụ.

## Phiên · ca cần kiểm tra

Kiểm tra truy cập Dashboard khi chưa đăng nhập, phục hồi phiên sau tải lại, sử dụng tài khoản bị khóa, hết phiên và đăng xuất. Kiểm tra cả quyền API khi menu bị ẩn. Các tiêu chí này không phải kết quả nghiệm thu.
