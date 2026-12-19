# F1 · Xác thực, tài khoản và phân quyền

## Đăng nhập và phiên

- Mũi tên ở góc trên trái của trang đăng nhập dẫn thẳng về `/`, kể cả khi mở trực tiếp `/login`. Liên kết nằm ngoài biểu mẫu và không gọi API.

- Form `/login` gửi tên đăng nhập và mật khẩu đến `POST /api/auth/login`. Auth Service đối chiếu scrypt với `TAI_KHOAN.MatKhauBam` và yêu cầu trạng thái `ACTIVE`. Thành công trả thông tin tài khoản công khai và cookie HttpOnly SameSite=Lax.
- `/dashboard` gọi `GET /api/auth/me` để khôi phục phiên. `POST /api/auth/logout` hủy phiên và xóa cookie. Backend đọc lại vai trò và trạng thái tài khoản khi kiểm tra phiên.
- Các API dưới `/api/academic-years` yêu cầu Admin. Người chưa đăng nhập nhận 401, vai trò thiếu quyền nhận 403. GVCN có thể vào Dashboard khi có tài khoản hoạt động.
- Phiên có thời hạn 8 giờ, lưu mã băm SHA-256 trong PHIEN_DANG_NHAP và được giữ qua lần khởi động lại. Cookie dùng Secure khi Express nhận kết nối HTTPS. Khi frontend gọi backend khác cổng trên cùng hostname, Fetch gửi kèm credentials, Express chỉ cho phép origin cấu hình và so khớp Origin trên yêu cầu thay đổi dữ liệu.
- Đăng nhập trả 400 nếu thiếu trường hợp lệ, 401 chung cho sai mật khẩu hoặc tài khoản khóa, 429 khi vượt 10 lượt gửi hợp lệ trên một IP trong 15 phút. Bộ đếm lưu trong bộ nhớ tiến trình.

## Tài khoản · /api/management

[Điểm vào quản trị](../../backend/src/modules/management.routes.js) kiểm tra phiên. [API tài khoản](../../backend/src/modules/accounts/routes/account.routes.js) yêu cầu Admin cho /accounts.

- Admin vào **Quản trị hệ thống → Quản lý tài khoản**. GET accounts trả tài khoản và giáo viên chưa liên kết. POST accounts cấp vai trò GVCN cho một hồ sơ trống. PUT accounts/:id sửa tên, khóa, mở khóa hoặc đặt lại mật khẩu. Gán vai trò vẫn dùng F1.5. Không tự khóa hoặc xóa vật lý. Khóa và đặt lại mật khẩu thu hồi mọi phiên.
- Cả hai vai trò vào **Hồ sơ cá nhân → Đổi mật khẩu**. POST password xác thực mật khẩu cũ, yêu cầu mật khẩu mới khác, từ 8 đến 128 ký tự và kết thúc các phiên. TAI_KHOAN lưu scrypt với salt ngẫu nhiên. PHIEN_DANG_NHAP lưu SHA-256 của mã phiên với hạn 8 giờ. Không ghi mật khẩu vào NHAT_KY_THAO_TAC.

## Quyền và tài khoản liên kết

Trong **Quản trị hệ thống → Phân quyền người dùng**, Admin mở **Danh sách vai trò** để chỉnh quyền GVCN hoặc **Phân cấp cho tài khoản** để gán vai trò cho tài khoản đã có. Danh sách tài khoản tìm theo tên đăng nhập hoặc tên giáo viên liên kết, phân trang 10 dòng.

Admin có các quyền nghiệp vụ do lập trình viên triển khai. Giao diện web cung cấp thao tác ứng dụng như quản lý hồ sơ, điểm danh và gán vai trò. Năm quyền GVCN gồm xem học sinh, xem điểm danh, ghi/sửa, chốt và xem lịch sử điểm danh. Bật ghi, chốt hoặc lịch sử yêu cầu bật xem điểm danh. Các quy tắc phân công lớp và ngày hiệu lực vẫn áp dụng.

| API | Tác dụng |
| --- | --- |
| `GET /api/permissions/roles` | Trả hai vai trò và danh mục quyền cố định trong code. |
| `PUT /api/permissions/roles/GVCN` | Cập nhật bộ quyền GVCN, đối chiếu giá trị cũ để phát hiện sửa đồng thời. |
| `GET /api/permissions/accounts` | Trả tên đăng nhập, giáo viên liên kết, trạng thái và vai trò. |
| `PUT /api/permissions/accounts/:id/role` | Đổi vai trò, giữ ít nhất một Admin đang hoạt động. |

API yêu cầu Admin và kiểm tra Origin khi ghi. Thay đổi và nhật ký `ROLE_PERMISSIONS_UPDATE` / `ACCOUNT_ROLE_UPDATE` được lưu cùng giao dịch. Bộ quyền GVCN lưu tại `VAI_TRO_QUYEN`, vai trò tài khoản lưu tại `TAI_KHOAN.MaVaiTro`. Phiên đang mở lấy quyền và vai trò mới từ yêu cầu tiếp theo. Tải lại giao diện GVCN để cập nhật các nút theo quyền mới.

Quyền xem danh sách học sinh và quyền xem, xuất báo cáo được kiểm tra độc lập theo [BC-BR-01](F6-reports.md).

### Cập nhật MySQL

Với database đã có, chọn schema `school_management` bằng tài khoản quản trị MySQL và chạy [migration 005](../../database/migrations/005_role_permissions.sql). Tài khoản chạy ứng dụng dùng quyền đọc/ghi dữ liệu. Migration khởi tạo năm quyền GVCN theo hành vi trước đó, chạy lại giữ nguyên quyền đã tắt. Với database mới, dùng [schema.sql](../../database/schema.sql).

[Điểm vào xác thực](../../backend/src/modules/auth/) · [Tài khoản](../../backend/src/modules/accounts/) · [Kiểm thử](../testing/README.md)
