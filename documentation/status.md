# Tiến độ Project I

Cập nhật 05/12/2026. MVP quản lý trường THPT có hai vai trò Admin và GVCN. React/Vite phục vụ giao diện, Express cung cấp API và MySQL lưu dữ liệu qua `mysql2`. Xem [điểm vào mã nguồn](note/note1.md) và [cách chạy](../README.md#khởi-chạy).

| Phạm vi | Hiện trạng |
| --- | --- |
| Trang công khai và Dashboard | Có trang giới thiệu, trang đăng nhập và Dashboard. Thẻ tổng quan và một số mục Tác vụ đang giữ chỗ. |
| F1.1, F1.2 | Có đăng nhập, kiểm tra phiên và đăng xuất. API quản lý năm học, học kỳ và lớp yêu cầu Admin. [Xác thực](note/note6.md) |
| F2.1–F2.3 | Đã có CRUD năm học, học kỳ và lớp. Chưa có thao tác đặt năm hiện hành. Sĩ số và GVCN trên danh sách lớp chưa nối dữ liệu. [Năm học](note/note2.md) · [Học kỳ](note/note3.md) · [Lớp học](note/note4.md) |
| Phần còn lại | Chưa có luồng hoàn chỉnh cho quản lý tài khoản/mật khẩu, hồ sơ và xếp lớp học sinh, quản lý giáo viên và phân công GVCN, điểm danh, báo cáo và nhật ký thao tác. Một số nghiệp vụ đã có bảng nền. [Đề cương](requirements.md) |

## Kiểm tra gần nhất

- Lần chạy local ngày 05/12/2026 ghi nhận frontend `5173` trả HTTP 200, API health trên `3000` phản hồi và `db:check` kết nối được MySQL `school_management`.
- Backend trả `401` cho yêu cầu kiểm tra phiên và truy cập học kỳ/lớp khi chưa đăng nhập. Origin frontend và CORS hỗ trợ gửi cookie đã được kiểm tra.
- Cần xác minh đăng nhập thành công với từng vai trò và CRUD trên trình duyệt trước khi kết luận các luồng này đã qua kiểm thử đầu cuối.

## Bước tiếp theo

- Khi bắt đầu F3.1, đối chiếu yêu cầu hồ sơ học sinh với bảng `HOC_SINH`, sau đó làm API đọc danh sách dành cho Admin.
- Theo dõi phần còn thiếu của F2.1 là chọn năm học hiện hành. Khi làm báo cáo, đối chiếu lại đề cương vì tài liệu còn nhắc Giáo vụ và SQL Server, trong khi MVP hiện dùng Admin/GVCN và MySQL.
