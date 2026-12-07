# Tiến độ Project I

Cập nhật 05/12/2026. MVP quản lý trường THPT có hai vai trò Admin và GVCN. React/Vite phục vụ giao diện, Express cung cấp API và MySQL lưu dữ liệu qua `mysql2`. Xem [điểm vào mã nguồn](note/note1.md) và [cách chạy](../README.md#khởi-chạy).

| Phạm vi | Hiện trạng |
| --- | --- |
| Trang công khai và Dashboard | Có trang giới thiệu, trang đăng nhập và Dashboard. Thẻ tổng quan và một số mục Tác vụ đang giữ chỗ. |
| F1.1, F1.2 | Có đăng nhập, kiểm tra phiên và đăng xuất. API quản lý năm học, học kỳ và lớp yêu cầu Admin. [Xác thực](note/note6.md) |
| F2.1–F2.3 | Đã có CRUD năm học, học kỳ và lớp. Danh sách lớp hiển thị sĩ số và GVCN theo ngày xem. Chưa có thao tác đặt năm hiện hành. [Năm học](note/note2.md) · [Học kỳ](note/note3.md) · [Lớp học](note/note4.md) |
| F3.1 | Admin có thể thêm, xem, sửa, tìm và xóa hồ sơ chưa xếp lớp. Hồ sơ có liên kết xếp lớp được giữ lại. [Hồ sơ học sinh](note/note7.md) |
| Phần còn lại | Chưa có luồng hoàn chỉnh cho quản lý tài khoản/mật khẩu, tra cứu học sinh theo phạm vi GVCN, điểm danh, báo cáo và tra cứu nhật ký thao tác. [Đề cương](requirements.md) |

## Cập nhật 07/12/2026

- F3.3 có hộp thoại xếp lớp cho Admin và lịch sử theo học sinh. Giao dịch MySQL kiểm tra khoảng trùng và ghi nhật ký cùng bản ghi xếp lớp. Đã kiểm tra API trên MySQL, lint và build. Hộp thoại chưa được kiểm tra qua trình duyệt. [Xếp lớp học sinh](note/note8.md)
- F3.4 có hộp thoại chuyển lớp trong cùng năm học. API lưu hai giai đoạn và nhật ký trong một giao dịch, từ chối chuyển làm ảnh hưởng điểm danh và giữ lịch sử cũ. Đã kiểm tra API trên MySQL, lint và build. Hộp thoại chưa được kiểm tra qua trình duyệt. [Chuyển lớp học sinh](note/note8.md#chuyển-lớp)
- F3.2 có bộ lọc theo lớp/năm học cho Admin, kết hợp tìm mã/tên và tra cứu được lịch sử lớp. Đã xác minh API trên MySQL, seed chạy lại, lint và build. Bộ lọc chưa được kiểm tra qua trình duyệt. [Tra cứu học sinh](note/note7.md)
- F4.1 có CRUD hồ sơ giáo viên cho Admin. Đã xác minh API trên MySQL, seed chạy lại, lint và build. Hộp thoại chưa được kiểm tra qua trình duyệt. [Quản lý giáo viên](note/note9.md)
- F4.2–F4.4 có phân công, thay GVCN và tra cứu lịch sử theo quyền. Đã kiểm tra API trên MySQL và thao tác trên Chrome headless. Seed chạy lại, lint và build đều đạt. [Phân công chủ nhiệm](note/note10.md)
- Màn phân công hiển thị toàn bộ lớp trong năm học cho Admin, có trạng thái theo ngày và lịch sử theo lớp. Đã kiểm tra lại màn phân công và hai cột sĩ số/GVCN trên Chrome headless.

## Kiểm tra gần nhất

- Lần chạy local ngày 05/12/2026 ghi nhận frontend `5173` trả HTTP 200, API health trên `3000` phản hồi và `db:check` kết nối được MySQL `school_management`.
- Backend trả `401` cho yêu cầu kiểm tra phiên và truy cập học kỳ/lớp khi chưa đăng nhập. Origin frontend và CORS hỗ trợ gửi cookie đã được kiểm tra.
- F3.1 đã qua kiểm thử API, kiểm thử đăng nhập và CRUD trên Edge headless với Admin, và kiểm tra GVCN bị chặn. Đã kiểm tra API từ chối xóa hồ sơ đã xếp lớp, API đọc học kỳ/lớp vẫn phản hồi, và frontend qua lint/build.
- CRUD năm học, học kỳ và lớp qua trình duyệt chưa được xác minh trong đợt làm F3.1.

## Bước tiếp theo

- Dùng dữ liệu phân công chủ nhiệm để giới hạn phạm vi tra cứu học sinh của GVCN và phát triển điểm danh.
- Theo dõi phần còn thiếu của F2.1 là chọn năm học hiện hành. Khi làm báo cáo, đối chiếu lại đề cương vì tài liệu còn nhắc Giáo vụ và SQL Server, trong khi MVP hiện dùng Admin/GVCN và MySQL.
