# Đối chiếu chức năng với đề cương

Đánh giá theo mã nguồn ngày 13/12/2026. [Đề cương](../requirements.md) mô tả 32 yêu cầu. Bảng này phân biệt mức triển khai và việc nghiệm thu thực tế.

| Nhóm | Đã có | Cần xem lại |
| --- | --- | --- |
| F1 · Tài khoản | Đăng nhập, đăng xuất, cấp và khóa tài khoản, mật khẩu, phân quyền | Nghiệm thu thao tác theo hai vai trò trên web |
| F2 · Tổ chức năm học | Năm hiện hành, học kỳ, lớp | F2.4 khóa năm cũ thuộc phần mở rộng |
| F3 · Học sinh | Hồ sơ, xếp lớp, chuyển lớp, tra cứu theo ngày | F3.2 thiếu tìm mã hoặc tên trong danh sách lớp của GVCN. UC04.02 thiếu màn xem riêng |
| F4 · Giáo viên | Hồ sơ, phân công, thay và tra cứu GVCN | F4.1 mới tìm theo mã và tên. Còn thiếu liên hệ, tài khoản và xem chi tiết theo UC06.02 |
| F5 · Điểm danh | Chọn buổi, ghi, sửa, chốt, mở khóa, lịch sử | Chưa có thao tác lập lịch và hủy buổi riêng. Quy tắc dữ liệu có mô tả nhưng chưa có mã F độc lập |
| F6 · Báo cáo | Bảng lớp, thống kê cá nhân và toàn trường, biểu đồ, Excel | Kiểm tra bộ lọc và tệp tải về trên trình duyệt |
| F7 · Tiện ích | Nhật ký, nhập Excel, sao lưu và khôi phục thủ công | Quy trình dùng MySQL. Không yêu cầu giao diện khôi phục trong MVP |

F3.5 về trạng thái học sinh cũng thuộc phần mở rộng. Chưa có kết quả đo mục tiêu phản hồi 2 giây và 20 người dùng đồng thời. Xem [nhật ký](../status.md) để biết phạm vi kiểm thử từng đợt.

[Hướng dẫn kiểm thử](README.md) · [Tìm mã nguồn theo chức năng](../note/README.md)
