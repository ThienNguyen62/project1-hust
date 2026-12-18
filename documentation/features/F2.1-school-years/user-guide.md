# Hướng dẫn quản lý năm học

[Trở về F2.1](README.md) · [Tra cứu quy tắc](business-rules.md)

Đăng nhập bằng tài khoản **Admin**, chọn **Nhà trường → Quản lý năm học**.

## Tìm năm học

Nhập một phần tên, chẳng hạn `2027`. Dùng bộ lọc thời gian cùng bộ lọc hiện hành để thu hẹp kết quả. Bảng hiển thị 10 dòng mỗi trang. Năm thẻ phía trên vẫn thống kê toàn bộ danh sách.

Ví dụ vào tháng 12/2026, nếu mỗi năm bắt đầu tháng 9 và kết thúc tháng 5 năm sau, bạn sẽ thấy các nhãn sau.

| Năm học | Thời gian | Ý nghĩa |
|---|---|---|
| 2025-2026 | Đã kết thúc | Đã qua ngày cuối |
| 2026-2027 | Đang diễn ra | Hôm nay nằm trong lịch |
| 2027-2028 | Sắp diễn ra | Năm tương lai gần nhất |
| 2028-2029 | Chưa diễn ra | Còn một năm khác bắt đầu trước |

Cột **Hiện hành** cho biết năm mặc định của hệ thống. Nếu hai lịch giao nhau, cả hai có thể đang diễn ra nhưng chỉ một năm mang nhãn hiện hành.

## Thêm năm học

1. Chọn **+ Thêm năm học**.
2. Điền các trường bên dưới. Kiểm tra trạng thái dự kiến ngay trong biểu mẫu.
3. Chọn **Lưu**. Nếu có cảnh báo giao ngày, đối chiếu các mã được liệt kê. Chọn hủy để sửa bản nháp hoặc xác nhận nếu lịch giao nhau là chủ ý.

| Trường | Ví dụ và cách dùng |
|---|---|
| Năm bắt đầu | Nhập 2027. Đổi năm đầu sẽ đặt lại hai ngày gợi ý. |
| Tên năm học | Hệ thống tự điền 2027-2028. Ô này luôn khóa. |
| Ngày bắt đầu và kết thúc | Kiểm tra 01/09/2027 và 31/05/2028, thay bằng lịch của trường nếu cần. |
| Tự động tạo hai học kỳ | Mặc định bật. Bỏ chọn nếu muốn nhập kỳ sau. |
| Sao chép lớp | Chỉ xuất hiện khi năm liền trước có lớp. Chọn nếu muốn dùng lại mã, tên và khối. Sau đó xếp học sinh và phân công giáo viên riêng. |
| Ghi chú | Có thể để trống hoặc nhập tối đa 500 ký tự. |

## Sửa lịch hoặc ghi chú

Chọn **Sửa** tại dòng cần thay đổi. Xem lý do cạnh các trường bị khóa. Khi chỉ cần bổ sung ghi chú, giữ nguyên các ngày. Nút **Lưu** sáng lên khi dữ liệu hợp lệ và có thay đổi.

Ví dụ, học kỳ I bắt đầu 01/09. Bạn có thể mở rộng năm về 20/08 nếu không có xung đột khác. Dời ngày đầu sang 02/09 sẽ bỏ mất một ngày học kỳ. Hệ thống giữ nguyên dữ liệu khi từ chối lưu.

## Quản lý học kỳ

Chọn **Học kỳ** tại dòng năm học. Thêm hoặc sửa số kỳ I, II cùng ngày đầu và ngày cuối. Nếu kỳ II bắt đầu 16/01, kỳ I phải kết thúc muộn nhất 15/01. Kiểm tra đúng kỳ trước khi xóa. Đóng hộp thoại để cập nhật số kỳ trên bảng.

## Đổi năm hiện hành

Tìm dòng đang diễn ra có nút **Đặt hiện hành**, chọn và xác nhận. Kiểm tra nhãn mới, sau đó mở Dashboard. Khi không có năm đang diễn ra, hãy chọn năm cụ thể trong màn hình lớp hoặc báo cáo để xem lịch sử.

## Xóa năm học

Kiểm tra tên năm và số học kỳ trong hộp xác nhận. Chọn **Hủy** nếu cần giữ dữ liệu. Chọn **Xóa năm học** sẽ xóa vĩnh viễn năm và các kỳ đi kèm.

## Khi không thể lưu hoặc xóa

| Dấu hiệu | Cách xử lý |
|---|---|
| Mã đã tồn tại | Tìm năm đó và dùng Sửa. |
| Nút Lưu bị mờ | Kiểm tra các trường bắt buộc, ngày và thay đổi thực tế. Chỉ thêm khoảng trắng vào ghi chú không tạo thay đổi. |
| Ngày vượt giới hạn | Đọc mốc và loại dữ liệu trong thông báo. Chọn lịch bao trọn các mốc đã ghi nhận. |
| Trùng lịch xếp lớp khác | Chọn ngày kết thúc trước ngày học sinh bắt đầu lớp khác. |
| Năm đã kết thúc | Chỉ cập nhật ghi chú. |
| Xóa bị khóa | Kiểm tra nhãn hiện hành và số lớp. Giữ năm có lớp để bảo toàn lịch sử. |
| Danh sách thay đổi hoặc mất kết nối | Ghi lại nội dung cần sửa, tải lại danh sách rồi kiểm tra bản ghi trước khi thử lại. |
