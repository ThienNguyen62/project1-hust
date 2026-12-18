# F2.1 · Kết quả ngày 18/12/2026

Version 1.0 · [Ma trận](../../testing/test-matrix.md) · [Điều kiện và kỳ vọng](test-cases.md) · [Lệnh chạy](../../../tests/README.md)

**86 PASS, 0 FAIL, 0 BLOCKED, 0 NOT RUN.** Mỗi ca tính một lần theo tầng chính. Một bài tự động có thể kiểm tra nhiều ca.

| Môi trường | Mã SY-TC đã đạt |
|---|---|
| Node unit | 027, 028, 032, 033, 034, 035, 064 |
| HTTP Express và MySQL thật cô lập | 007, 008, 009, 010, 011, 012, 013, 015, 016, 018, 019, 020, 021, 022, 023, 024, 025, 026, 029, 030, 031, 036, 037, 038, 039, 040, 041, 042, 043, 044, 045, 046, 047, 048, 049, 050, 051, 052, 053, 059, 065, 066, 067, 068, 071, 072, 073, 074, 075, 076, 077, 078, 079, 080, 083, 084, 085, 086 |
| Chrome với API mô phỏng | 001, 002, 003, 004, 005, 006, 014, 017, 054, 055, 056, 057, 058, 060, 061, 062, 063, 069, 070, 081, 082 |

## Mã kiểm thử và cách đọc kết quả

| Tầng | Phạm vi | Bằng chứng |
|---|---|---|
| Unit | Logic ngày, năm nhuận và chọn năm | [7 bài Node](../../../tests/unit/school-years.test.js) |
| Integration | Express và MySQL thật trong [instance tạm](../../../tests/helpers/isolated-mysql.js) | [1 bộ HTTP, 58 ca chính](../../../tests/integration/school-years.test.js) |
| E2E | Chrome headless, API mô phỏng | [15 bài F2.1, 21 ca chính](../../../tests/e2e/school-years.spec.js) |
| Manual | Trình duyệt nối backend và MySQL thật | Chưa nghiệm thu, không tính vào 86 ca tự động |

Bài [smoke](../../../tests/e2e/smoke.spec.js) kiểm tra khởi động trang chủ, được tính riêng. Kết quả dưới đây tổng hợp các đợt đã chạy ngày 18/12/2026. Đợt cập nhật nhãn tương lai chỉ chạy lại giao diện.

## F2.1.1 · Chỉnh sửa năm học

Cập nhật TC-019, 020, 021 và 056. Bổ sung 069–086. Đạt 7 ca logic, 58 ca chính qua API và 21 ca chính trên Chrome với API mô phỏng. Kết quả đợt F2.1 trước đó là 68/68.

- MySQL cho mở rộng năm có kỳ và sửa ngày khi chỉ có lớp trống. Xác nhận từ chối nếu cắt học kỳ, lịch xếp lớp, phân công, buổi đã lên lịch hoặc kéo dài xếp lớp trùng lịch khác. Đã kiểm tra hạn loại trừ, trạng thái và nhật ký trước/sau.
- Chrome xác nhận tên tự sinh bị vô hiệu hóa, trường khóa có giải thích, hai ngày được sửa khi hợp lệ, Lưu tắt khi chưa thay đổi hoặc nhập sai. Năm kết thúc vẫn ghi được ghi chú.

## Kết quả quan sát

- Node 24 đạt 7/7 bài. Hai ngày biên được tính, ngày Việt Nam đổi lúc 17 giờ UTC. Giữ năm hợp lệ, dùng ngày gần nhất rồi ID lớn hơn khi cần.
- Một bộ tích hợp HTTP đạt toàn bộ các bước trên MySQL 8 tạm. Đã kiểm tra đăng nhập, quyền, CRUD, lịch học kỳ, sao chép, giữ lịch sử, phạm vi điểm danh, Dashboard, báo cáo, đọc tệp xuất và nhập hồ sơ. Khi gửi trùng đồng thời chỉ một lần tạo thành công. Trigger thử gây lỗi ghi log trả 500 và số năm, kỳ, nhật ký không đổi. Trigger chỉ tồn tại trong MySQL thử.
- Chrome headless đạt 15 bài F2.1 và 1 smoke test. SY-TC-059 kiểm tra thêm trên Chrome. Ca 375 px đã thao tác đóng, mở, nhập và lưu. Đã sửa tình huống báo trùng mã đồng thời với cảnh báo giao ngày. Đợt hồi quy F2.1.1 đạt 16/16 bài kể cả smoke test.
- Frontend lint, build và git diff --check đạt. Không reset database phát triển. Không phát hiện lỗi chức năng còn mở trong phạm vi đã chạy.

## Cập nhật trạng thái tương lai

Đã chạy lại 15/15 bài Chrome F2.1 với API mô phỏng, gồm SY-TC-001 kiểm tra bốn trạng thái, bộ lọc và xem trước. Build và lint đạt.

## Giới hạn

Chưa chạy trình duyệt nối trực tiếp MySQL qua backend. Cần nghiệm thu thủ công chuỗi đăng nhập, chọn năm, mở lớp, đối chiếu báo cáo Excel và giao diện trên thiết bị thật. Chưa thử tải lớn hay phục hồi sau mất điện.
