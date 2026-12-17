# Đăng nhập và phân quyền

[← Tra cứu chức năng](README.md) · [Tài liệu](../README.md)

[Xác thực](#login) · [F1.5 · Phân quyền người dùng](#permissions)

<a id="login"></a>

## Xác thực

- Mũi tên ở góc trên trái của trang đăng nhập dẫn thẳng về `/`, kể cả khi mở trực tiếp `/login`. Liên kết nằm ngoài biểu mẫu và không gọi API.

- Form `/login` gửi tên đăng nhập và mật khẩu đến `POST /api/auth/login`. Auth Service đối chiếu scrypt với `TAI_KHOAN.MatKhauBam` và yêu cầu trạng thái `ACTIVE`. Thành công trả thông tin tài khoản công khai và cookie HttpOnly SameSite=Lax.
- `/dashboard` gọi `GET /api/auth/me` để khôi phục phiên. `POST /api/auth/logout` hủy phiên và xóa cookie. Backend đọc lại vai trò và trạng thái tài khoản khi kiểm tra phiên.
- Các API dưới `/api/academic-years` yêu cầu Admin. Người chưa đăng nhập nhận 401, vai trò thiếu quyền nhận 403. GVCN có thể vào Dashboard khi có tài khoản hoạt động.
- Phiên có thời hạn 8 giờ, lưu mã băm SHA-256 trong PHIEN_DANG_NHAP và được giữ qua lần khởi động lại. Xem [Note 14](management.md). Cookie dùng Secure khi Express nhận kết nối HTTPS. Khi frontend gọi backend khác cổng trên cùng hostname, Fetch gửi kèm credentials, Express chỉ cho phép origin cấu hình và so khớp Origin trên yêu cầu thay đổi dữ liệu.
- Đăng nhập trả 400 nếu thiếu trường hợp lệ, 401 chung cho sai mật khẩu hoặc tài khoản khóa, 429 khi vượt 10 lượt gửi hợp lệ trên một IP trong 15 phút. Bộ đếm lưu trong bộ nhớ tiến trình.
- Kiểm tra bằng tài khoản mẫu trong `database/seed.sql`. Thử đăng nhập đúng, sai và tài khoản khóa, tải lại Dashboard, truy cập API trước và sau đăng xuất. Nút Đăng xuất nằm trong Hồ sơ cá nhân.

[Tra cứu chức năng](README.md) · [Trang chính](../../README.md)

<a id="permissions"></a>

## F1.5 · Phân quyền người dùng

Trong **Quản trị hệ thống → Phân quyền người dùng**, Admin mở **Danh sách vai trò** để chỉnh quyền GVCN hoặc **Phân cấp cho tài khoản** để gán vai trò cho tài khoản đã có. Danh sách tài khoản tìm theo tên đăng nhập hoặc tên giáo viên liên kết, phân trang 10 dòng.

Admin có các quyền nghiệp vụ do lập trình viên triển khai. Giao diện web cung cấp thao tác ứng dụng như quản lý hồ sơ, điểm danh và gán vai trò. Năm quyền GVCN gồm xem học sinh, xem điểm danh, ghi/sửa, chốt và xem lịch sử điểm danh. Bật ghi, chốt hoặc lịch sử yêu cầu bật xem điểm danh. Các quy tắc phân công lớp và ngày hiệu lực vẫn áp dụng.

| API | Tác dụng |
| --- | --- |
| `GET /api/permissions/roles` | Trả hai vai trò và danh mục quyền cố định trong code. |
| `PUT /api/permissions/roles/GVCN` | Cập nhật bộ quyền GVCN, đối chiếu giá trị cũ để phát hiện sửa đồng thời. |
| `GET /api/permissions/accounts` | Trả tên đăng nhập, giáo viên liên kết, trạng thái và vai trò. |
| `PUT /api/permissions/accounts/:id/role` | Đổi vai trò, giữ ít nhất một Admin đang hoạt động. |

API yêu cầu Admin và kiểm tra Origin khi ghi. Thay đổi và nhật ký `ROLE_PERMISSIONS_UPDATE` / `ACCOUNT_ROLE_UPDATE` được lưu cùng giao dịch. Bộ quyền GVCN lưu tại `VAI_TRO_QUYEN`, vai trò tài khoản lưu tại `TAI_KHOAN.MaVaiTro`. Phiên đang mở lấy quyền và vai trò mới từ yêu cầu tiếp theo. Tải lại giao diện GVCN để cập nhật các nút theo quyền mới.

### Cập nhật MySQL

Với database đã có, chọn schema `school_management` bằng tài khoản quản trị MySQL và chạy [migration 005](../../database/migrations/005_role_permissions.sql). Tài khoản chạy ứng dụng dùng quyền đọc/ghi dữ liệu. Migration khởi tạo năm quyền GVCN theo hành vi trước đó, chạy lại giữ nguyên quyền đã tắt. Với database mới, dùng [schema.sql](../../database/schema.sql).

### Kiểm thử

- Dùng Admin hiện có mở **Danh sách vai trò**, xem quyền Admin cố định. Chọn GVCN, tắt **Xem học sinh lớp phụ trách** rồi lưu.
- Tải lại web với `gvcn-phancong-demo`, xác nhận nút xem danh sách học sinh ẩn đi và API trực tiếp trả 403. Sau đó bật lại để khôi phục quyền mẫu.
- Trong **Phân cấp cho tài khoản**, đổi vai trò của tài khoản thử nghiệm, kiểm tra phiên của tài khoản đó. Hạ Admin hoạt động cuối cùng phải bị từ chối.
- Đã kiểm tra HTTP trên MySQL riêng cho quyền mặc định, từ chối GVCN vào quản trị, hiệu lực quyền trong phiên hiện tại, thay vai trò, cập nhật đồng thời, nhật ký và migration chạy lại. Đã xác nhận database phát triển có đủ năm quyền mặc định, đăng nhập GVCN qua cổng 3000 và đọc danh sách vai trò/tài khoản bằng phiên Admin qua API. Frontend qua lint và build. Còn nghiệm thu thao tác trên trình duyệt.

[Tra cứu chức năng](README.md) · [Trang chính](../../README.md)
