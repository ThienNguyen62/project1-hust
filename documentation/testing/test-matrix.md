# Ma trận kiểm thử Version 1.0

## Nghiệm thu V1.0 · 19/12/2026

Windows, bản làm việc trước khi gắn phiên bản. Chrome dùng Vite 5173, Express thật qua chuyển cổng riêng của Chrome và MySQL 8 tạm độc lập. Các ca trên hệ thống thật dùng API của Express. Nhóm Chrome mô phỏng API được thống kê riêng. [Các bước demo](../start.md) · [Ca tự động FINAL-05](../../tests/acceptance/report-access.test.js)

| Đợt | Kết quả | Bằng chứng quan sát |
|---|---|---|
| FINAL-03 · thiết lập và điểm danh | PASS | Admin tạo năm 2026–2027, hai học kỳ, 10A và 10B, học sinh, hai giáo viên và tài khoản. Xếp lớp, phân công, GVCN lưu ghi chú và chốt sáng 18/12. Dashboard, báo cáo và 5 trang Excel ghi nhận 1 lượt có mặt, 100%. |
| FINAL-03 · điều chỉnh và lịch sử | PASS | Admin mở khóa, đổi sang vắng có phép rồi chốt. Báo cáo và tệp tải lại còn 0% có mặt, 1 lượt có phép. Từ 19/12 học sinh sang 10B, 10A thay GVCN. GVCN cũ thấy kết quả 18/12, không có lớp hôm nay. GVCN mới không thấy kết quả cũ. Lịch sử và nhật ký ghi đúng thao tác. |
| BUG-02, BUG-03 | PASS | Bộ lọc và Excel trả 10A với mã cũ `none`, 10B với lớp chưa phân công. Hai phiên Admin thay đổi tập năm giao, yêu cầu cũ trả 409 và không tạo năm. |
| FINAL-04 · phục hồi | PASS | mysqldump và mysql phục hồi vào schema thử mới. Checksum 14 bảng khớp trước thu hồi phiên. Kết quả E và ghi chú còn nguyên, 0 phiên hoạt động sau thu hồi. Đăng nhập và xuất tệp thành công trên bộ phục hồi riêng có mã cũ. |
| FINAL-05 · CROSS-22 | PASS | Hai học sinh, một vào lớp hôm nay và một ngày mai. Danh sách ghi học sinh thứ hai chưa xếp lớp, Dashboard trả 1/2 đang thuộc lớp và 0 chưa từng xếp trong năm. |
| FINAL-05 · BC-TC-01 | PASS | Admin có menu. GVCN thiếu quyền đọc điểm danh không có menu báo cáo. Đường dẫn trực tiếp báo thiếu quyền. API options, report, excel đều trả 403. |
| FINAL-05 · BC-TC-02 | PASS | GVCN chỉ có quyền đọc điểm danh thấy báo cáo và xuất đúng một học sinh với mã, tên, số lượt và tỷ lệ. Nút hồ sơ ẩn, API danh sách lớp trả 403. |

FINAL-05 chạy lại 24/24 unit và 31/31 ca Chrome dùng API mô phỏng hoặc chặn mạng. Lint và build frontend trong bộ nhớ đạt. Rà tĩnh 70 tệp Markdown, không phát hiện đích nội bộ hoặc neo bị hỏng. Chưa kiểm tra liên kết ngoài. FINAL-03 và FINAL-04 là kết quả đợt trước, không chạy lại toàn bộ trong FINAL-05. Chưa thử tải đồng thời hoặc cài mới trên máy sạch.

## Hồi quy liên chức năng · 19/12/2026

[Lệnh chạy](../../tests/README.md) · [HTTP và MySQL độc lập](../../tests/integration/workflows.test.js) · [Unit thống kê](../../tests/unit/statistics.test.js)

| Nhóm | Kỳ vọng chính |
|---|---|
| F1 | Mất phiên sau đăng xuất, khóa hoặc đổi mật khẩu. Chặn vượt quyền, tự khóa, sửa vai trò lỗi thời và mất Admin cuối cùng. |
| F3 | Tạo, sửa học sinh, chặn xếp trùng, chuyển lớp đúng ngày và giữ lịch sử khi xóa bị từ chối. |
| F4 | CRUD giáo viên, chặn trùng mã, xóa khi đã liên kết và phân công chồng lấn. Thay chủ nhiệm nối tiếp đúng ngày. |
| F6 | Chỉ tính buổi đã chốt, lọc theo quyền và từ khóa, gộp theo mã sau chuyển lớp, kiểm tra số liệu Excel và loại buổi mở lại. |
| F7 | Kiểm tra sĩ số, lớp thiếu GVCN, hồ sơ theo phiên, năm trống, nhóm buổi và cửa sổ 7/30 ngày qua năm mới. |
| F8 | Xem trước không ghi, một dòng trùng chặn cả tệp giáo viên, nhập hợp lệ có nhật ký. |

[Các đợt kiểm tra khác](README.md) · [Hồi quy](regression.md). Mỗi ca chỉ tính theo quy tắc chính, dù có thể kiểm tra nhiều bước.

Kết quả ngày 19/12/2026 trên bản làm việc Windows, Node và Chrome. Đạt 24/24 unit, 4 bộ tích hợp cũ và 10/10 ca của bộ HTTP mới sau khi chạy lại riêng. Đạt 31/31 ca Chrome với API mô phỏng hoặc chặn mạng. Đợt này diễn ra trước FINAL-03 và FINAL-04.

## F2.3 · Quản lý lớp học · 18/12/2026

[15 quy tắc](../features/F2.3-classrooms.md) · [16 ca](F2.3-classrooms.md#cases) · [Bằng chứng](F2.3-classrooms.md#results)

| Ca CL-TC | Tầng kiểm tra | Kết quả |
|---|---|---|
| 02, 05 | Unit | PASS |
| 01, 03–04, 06–09, 12 | MySQL tạm và HTTP | PASS |
| 10–11, 15–16 | Chrome mô phỏng API | PASS |
| 13–14 | Hồi quy F2.1 và smoke | PASS |

## F2.1 · Quản lý năm học · 18/12/2026

[Quy tắc](../features/F2.1-school-years.md) · [Test Case](F2.1-school-years.md#cases) · [Kết quả và môi trường](F2.1-school-years.md#results)

| Chức năng | Tổng | PASS | FAIL | BLOCKED | NOT RUN |
|---|---:|---:|---:|---:|---:|
| F2.1 | 86 | 86 | 0 | 0 | 0 |

| Quy tắc chính | Mã ca SY-TC | Tổng | PASS |
|---|---|---:|---:|
| SY-BR-001 | 040, 041 | 2 | 2 |
| SY-BR-002 | 001, 002, 003, 004, 057 | 5 | 5 |
| SY-BR-003 | 009, 010, 013, 014, 069 | 5 | 5 |
| SY-BR-004 | 006, 011, 012, 015, 064 | 5 | 5 |
| SY-BR-005 | 016, 017, 018, 063 | 4 | 4 |
| SY-BR-006 | 007, 008 | 2 | 2 |
| SY-BR-007 | 037, 038, 039 | 3 | 3 |
| SY-BR-008 | 019, 022, 056, 071, 072, 074, 081, 084 | 8 | 8 |
| SY-BR-009 | 023, 024, 025, 026, 055, 061 | 6 | 6 |
| SY-BR-010 | 027, 028 | 2 | 2 |
| SY-BR-011 | 029, 030, 031, 054 | 4 | 4 |
| SY-BR-012 | 032, 033, 034, 035, 036, 058, 068, 079, 085 | 9 | 9 |
| SY-BR-013 | 042, 043, 044, 065, 080 | 5 | 5 |
| SY-BR-014 | 045, 046, 062, 066 | 4 | 4 |
| SY-BR-015 | 047, 048, 049, 050, 059, 067 | 6 | 6 |
| SY-BR-016 | 005, 051, 052, 053, 060 | 5 | 5 |
| SY-BR-017 | 020, 021, 073, 075, 076, 077, 078, 083, 086 | 9 | 9 |
| SY-BR-018 | 070, 082 | 2 | 2 |

## F3.1 · 18/12/2026

[HS-TC-01–04](F3-students.md) PASS. Trạng thái và Excel qua MySQL tạm, cuộn bảng và tải tệp qua Chrome với API mô phỏng.

## F5 · 19/12/2026

[FIX-01 · DD-BR-09–10, REG-21, CROSS-15–16](regression.md#fix-01) · PASS 8/8 bài Playwright trên Chrome với API mô phỏng. Xem phạm vi và giới hạn trong kết quả hồi quy.

[BR01-TC-01–04](regression.md#br-01) · 19/12/2026 · PASS kiểm tra giờ Việt Nam, HTTP với MySQL độc lập và Chrome mô phỏng API.
