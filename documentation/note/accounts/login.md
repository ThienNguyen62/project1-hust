# Xác thực

- Mũi tên ở góc trên trái của trang đăng nhập dẫn thẳng về `/`, kể cả khi mở trực tiếp `/login`. Liên kết nằm ngoài biểu mẫu và không gọi API.

- Form `/login` gửi tên đăng nhập và mật khẩu đến `POST /api/auth/login`. Auth Service đối chiếu scrypt với `TAI_KHOAN.MatKhauBam` và yêu cầu trạng thái `ACTIVE`. Thành công trả thông tin tài khoản công khai và cookie HttpOnly SameSite=Lax.
- `/dashboard` gọi `GET /api/auth/me` để khôi phục phiên. `POST /api/auth/logout` hủy phiên và xóa cookie. Backend đọc lại vai trò và trạng thái tài khoản khi kiểm tra phiên.
- Các API dưới `/api/academic-years` yêu cầu Admin. Người chưa đăng nhập nhận 401, vai trò thiếu quyền nhận 403. GVCN có thể vào Dashboard khi có tài khoản hoạt động.
- Phiên có thời hạn 8 giờ, lưu mã băm SHA-256 trong PHIEN_DANG_NHAP và được giữ qua lần khởi động lại. Xem [Note 14](../management/accounts-reports-excel.md). Cookie dùng Secure khi Express nhận kết nối HTTPS. Khi frontend gọi backend khác cổng trên cùng hostname, Fetch gửi kèm credentials, Express chỉ cho phép origin cấu hình và so khớp Origin trên yêu cầu thay đổi dữ liệu.
- Đăng nhập trả 400 nếu thiếu trường hợp lệ, 401 chung cho sai mật khẩu hoặc tài khoản khóa, 429 khi vượt 10 lượt gửi hợp lệ trên một IP trong 15 phút. Bộ đếm lưu trong bộ nhớ tiến trình.
- Kiểm tra bằng tài khoản mẫu trong `database/seed.sql`. Thử đăng nhập đúng, sai và tài khoản khóa, tải lại Dashboard, truy cập API trước và sau đăng xuất. Nút Đăng xuất nằm trong Hồ sơ cá nhân.

[Tra cứu chức năng](../README.md) · [Trang chính](../../../README.md)
