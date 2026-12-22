# F7 · Nhật ký, nhập Excel và sao lưu

[Quy tắc nghiệp vụ](../features/F7-utilities.md) · [Mục lục kiểm thử](README.md) · [Kết quả đã ghi nhận](test-matrix.md)

Các ca dưới đây là đặc tả chưa chạy lại trong lần bổ sung này. Dùng dữ liệu thử độc lập và khôi phục điều kiện ban đầu trước mỗi ca.

## Điều kiện, thao tác và kết quả mong đợi

- **TI-TC-01** Admin sửa hồ sơ rồi tìm nhật ký theo tài khoản thực hiện → Đúng đối tượng, dữ liệu trước và sau thay đổi, thời gian theo giờ Việt Nam.

- **TI-TC-02** Tải lần lượt mẫu học sinh và giáo viên. Với mỗi mẫu, nhập hai hồ sơ hợp lệ có mã mới, xem trước rồi lưu → Chỉ sau khi lưu mới có hai hồ sơ mới và nhật ký tương ứng.

- **TI-TC-03** Trong tệp có một dòng đúng, thêm một dòng trùng mã đã có rồi thử nhập. Lặp lại với ngày sinh sai và ô chứa công thức → Mỗi lần đều báo lỗi, không ghi cả dòng đúng.

- **TI-TC-04** Thử tệp có 501 dòng dữ liệu và tệp vượt 2 MB → Cả hai bị từ chối, danh sách giữ nguyên.

- **TI-TC-05** Sao lưu dữ liệu thử theo hướng dẫn F7, phục hồi vào cơ sở dữ liệu thử mới và thu hồi phiên theo quy trình → Số bảng, hồ sơ, lịch sử và báo cáo khớp thời điểm sao lưu, không còn phiên cũ có hiệu lực.
