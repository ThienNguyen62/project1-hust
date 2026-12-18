# Kết quả F2.3 · 18/12/2026

## 18/12/2026 · CL-TC-16 căn hàng nút

Chạy lại Playwright F2.3 với API mô phỏng theo lệnh bên dưới, đạt 2/2. Sau khi bỏ lề trên 12 px của nút Xuất Excel, hai nút có cùng tọa độ cạnh trên và chiều cao tại 1440, 768 và 390 px.

## 18/12/2026 · Chi tiết trong hộp thoại

Trên bản làm việc 9976561, chạy lại các lệnh bên dưới. CL-TC-10, 11, 15 và 16 PASS. Chrome kiểm tra hai nút bằng nhau, căn phải, thứ tự lọc và độ rộng tại 1440, 768 và 390 px. Bảng bỏ cột năm. Ở 390 × 650, hộp thoại cuộn với 15 học sinh, trang hai bắt đầu từ STT 11. Tìm tên và đóng vẫn giữ trang 2 của lớp chưa phân công.

Unit và tích hợp MySQL tạm đạt 20/20. Playwright API mô phỏng đạt 17/18 lần đầu vì Esc xóa từ khóa thay vì đóng hộp thoại. Sau sửa, chạy lại riêng F2.3 đạt 2/2, tổng 18 bài trình duyệt riêng biệt đạt. Chưa nghiệm thu trên thiết bị thật.

## Trước khi thay trang chi tiết bằng hộp thoại

Windows, bản làm việc trên 9976561. Chạy từ gốc dự án. [Ca thử](test-cases.md) nhóm nhiều bước trong một ca. Tổng 15 PASS, 0 FAIL, 0 BLOCKED, 0 NOT RUN trong bộ tự động. Không cộng lại ca hồi quy khi đếm bài chạy.

| CL-TC | Quan sát | Trạng thái |
|---|---|---|
| 01 | Khách nhận 401, GVCN nhận 403 khi đọc, thêm và xuất. Admin thành công | PASS |
| 02, 05 | Mã tự do được trim, loại trường trống, quá dài, khối sai và đổi yearId | PASS |
| 03, 04 | Alpha và tên khác hoa thường bị chặn khi trùng. Năm cũ chứa cùng mã vẫn đọc, xuất được và từ chối ba phép ghi | PASS |
| 06, 07 | Đổi 10 sang 11 khi trống. Xếp lớp và buổi điểm danh chặn đổi khối. Từng loại liên kết đều chặn xóa | PASS |
| 08 | Bốn sự kiện đúng tài khoản, ảnh sửa từ 10 sang 11. Giả lập lỗi ghi log không tạo thêm lớp | PASS |
| 09 | Từ 01/10/2090 sĩ số về 0 và phân công hết hiệu lực. Ngày ngoài năm về biên, ngày sai trả 400 | PASS |
| 10, 11 | 15 lớp, trang hai từ 11, chọn GV001 còn một dòng, tổng giữ 15. Tìm học sinh, Back và Forward giữ ngữ cảnh | PASS |
| 12 | ExcelJS đọc 13 dòng khối 11 chưa phân công, STT cuối 13. Lọc Target và GV001 trả đúng giáo viên | PASS |
| 13, 14 | [F2.1](../F2.1-school-years/test-results.md) chạy lại gồm chọn năm, sao chép và bảo toàn lịch sử. Smoke đạt | PASS |
| 15 | Đổi tên giữ khối 11, nút xóa lớp có lịch sử bị khóa, thêm rồi xóa Free | PASS |

## Lệnh và phạm vi

- `node --test tests/unit/*.test.js tests/integration/*.test.js` đạt 20/20 gồm [11 unit lớp](../../../tests/unit/classrooms.test.js), 7 unit năm và hai bộ tích hợp. Chạy lại `node --test tests/integration/classrooms.test.js` đạt 1/1 sau bổ sung kiểm tra ngày và workbook. [Tích hợp lớp](../../../tests/integration/classrooms.test.js) dùng service và HTTP Express trên [MySQL tạm](../../../tests/helpers/isolated-mysql.js).
- `npm.cmd --prefix tests run e2e -- --workers=1` đạt 17/17 gồm 15 bài năm, một smoke và một bài lớp. Sau bổ sung CRUD, chạy `npm.cmd --prefix tests run e2e -- e2e/classrooms.spec.js --workers=1` đạt [2/2 bài lớp](../../../tests/e2e/classrooms.spec.js). Tổng 18 bài Chrome riêng biệt. Đã sửa mock thiếu notices và bộ chặn bắt nhầm module frontend.
- `npm.cmd --prefix frontend run build`, `npm.cmd --prefix frontend run lint` và `git diff --check` đạt.

## Nghiệm thu thủ công · NOT RUN

Trên môi trường thử riêng nối backend thật, làm theo [hướng dẫn](user-guide.md). Kiểm tra bố cục điện thoại và máy tính, tải và mở tệp trong Excel, ngắt mạng khi lưu rồi thử lại, đối chiếu lớp sau xếp hoặc chuyển học sinh, thay GVCN và chốt điểm danh. Chrome tự động dùng API mô phỏng.
