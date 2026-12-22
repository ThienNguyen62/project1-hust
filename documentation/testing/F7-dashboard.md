# F7 · Theo dõi tổng quan

[Quy tắc nghiệp vụ](../features/F7-dashboard.md) · [Mục lục kiểm thử](README.md) · [Kết quả đã ghi nhận](test-matrix.md)

Các ca dưới đây chưa được chạy lại tại thời điểm lập đặc tả. Dùng dữ liệu thử độc lập và khôi phục điều kiện ban đầu trước mỗi ca.

## Điều kiện, thao tác và kết quả mong đợi

- **DB-TC-01** Admin mở tổng quan của năm có một lớp chưa phân công và một học sinh chưa từng xếp lớp. Mở từng nhóm việc → Hiển thị đúng mã lớp và mã học sinh tương ứng.

- **DB-TC-02** Tạo hai buổi mở của cùng lớp cách hôm nay 6 và 7 ngày về trước. Xem thông báo Admin → Chỉ buổi cách 6 ngày nằm trong cửa sổ 7 ngày tính cả hôm nay.

- **DB-TC-03** GVCN có quyền đọc điểm danh chỉ phụ trách 10A. Mở thông báo khi 10A và 10B đều có buổi chưa chốt hôm nay → Chỉ thấy buổi của 10A, chọn thông báo mở chức năng tương ứng.

- **DB-TC-04** Đăng nhập bằng hai tài khoản giáo viên ở hai trình duyệt, mở hồ sơ cá nhân → Mỗi người chỉ thấy thông tin tài khoản và hồ sơ liên kết của mình.

- **DB-TC-05** Mở bảng thông báo rồi nhấn Escape. Trên điện thoại mở và đóng menu → Bảng và menu đóng đúng thao tác, màn hình hiện tại được giữ nguyên.
