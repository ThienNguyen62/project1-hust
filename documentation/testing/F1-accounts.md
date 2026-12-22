# F1 · Xác thực, tài khoản và phân quyền

[Quy tắc nghiệp vụ](../features/F1-accounts.md) · [Mục lục kiểm thử](README.md) · [Kết quả đã ghi nhận](test-matrix.md)

Các ca dưới đây là đặc tả chưa chạy lại trong lần bổ sung này. Dùng dữ liệu thử độc lập và khôi phục điều kiện ban đầu trước mỗi ca.

## Điều kiện, thao tác và kết quả mong đợi

- **TK-TC-01** Đăng nhập bằng tài khoản GVCN hoạt động rồi tải lại Dashboard → Giữ đúng phiên và hiển thị đúng người dùng.

- **TK-TC-02** Thử sai mật khẩu và tài khoản đã khóa trong hai phiên mới → Cả hai trả 401 với thông báo chung.

- **TK-TC-03** Đăng xuất rồi gọi GET /api/auth/me bằng phiên cũ → Nhận 401 và không xem được hồ sơ.

- **TK-TC-04** Admin cấp tài khoản cho giáo viên chưa liên kết rồi mở lại danh sách cấp tài khoản → Giáo viên có đúng một tài khoản GVCN và không còn trong danh sách chờ.

- **TK-TC-05** Đăng nhập GVCN ở hai trình duyệt. Admin khóa tài khoản rồi tải lại cả hai → Cả hai phiên mất hiệu lực, tài khoản chưa thể đăng nhập lại.

- **TK-TC-06** Đổi mật khẩu với mật khẩu cũ đúng và mật khẩu mới khác, dài 8 ký tự. Thử đăng nhập lại → Phiên cũ hết hiệu lực, chỉ mật khẩu mới dùng được.

- **TK-TC-07** Admin tắt quyền xem học sinh của GVCN đang phụ trách lớp. Tải lại và gọi API danh sách học sinh → Nút xem bị ẩn, API trả 403. Khôi phục quyền sau ca thử.

- **TK-TC-08** Thử chuyển Admin hoạt động duy nhất thành GVCN → Thao tác bị từ chối, hệ thống vẫn còn Admin hoạt động.
