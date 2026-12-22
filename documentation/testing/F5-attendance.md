# F5 · Quản lý điểm danh

[Quy tắc nghiệp vụ](../features/F5-attendance.md) · [Mục lục kiểm thử](README.md) · [Kết quả đã ghi nhận](test-matrix.md)

Các ca dưới đây chưa được chạy lại tại thời điểm lập đặc tả. Dùng dữ liệu thử độc lập và khôi phục điều kiện ban đầu trước mỗi ca.

Xem thêm [BR01-TC và FIX01-TC về ngày tương lai và bảo vệ bản nháp](regression.md).

## Điều kiện, thao tác và kết quả mong đợi

- **DD-TC-01** Chọn ngày học sinh chuyển từ 10A sang 10B rồi mở hai lớp → Học sinh chỉ xuất hiện ở 10B trong ngày chuyển.

- **DD-TC-02** GVCN có quyền đọc và ghi, từng phụ trách lớp nhưng hôm nay đã hết phân công. Mở buổi cũ chưa chốt rồi thử lưu → Xem được dữ liệu trong thời gian phụ trách, máy chủ từ chối ghi.

- **DD-TC-03** Đánh dấu một học sinh vắng rồi điền tự động trên danh sách nhiều trang → Giữ kết quả vắng, chỉ điền có mặt vào ô trống. Tổng số khớp toàn danh sách.

- **DD-TC-04** Gửi ghi chú dài 501 ký tự rồi thử lại với 500 ký tự không có khoảng trắng đầu cuối → Từ chối lần đầu và lưu được lần sau.

- **DD-TC-05** Lưu một phần danh sách rồi chốt. Bổ sung đủ kết quả, lưu và chốt lại → Lần đầu bị từ chối, lần sau thành công và buổi bị khóa chỉnh sửa.

- **DD-TC-06** Hai người cùng mở buổi. Người thứ nhất lưu vắng có phép, người thứ hai gửi vắng không phép cho cùng học sinh kèm thay đổi ở dòng khác → Nhận 409, không ghi cả hai thay đổi của người thứ hai.

- **DD-TC-07** Admin mở khóa buổi đã chốt rồi xem lịch sử → Buổi cho phép chỉnh sửa lại, lịch sử ghi nhận thao tác mở khóa.
