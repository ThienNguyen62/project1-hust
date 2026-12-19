# Trang chủ và thông báo

## Điều hướng và hồ sơ

- [Sidebar](../../frontend/src/components/dashboard/Sidebar.jsx) đặt nút thu gọn cùng hàng logo, cố định phần đầu, cuộn riêng danh sách. Trên máy tính, thu gọn ẩn các mục con, chỉ hiện biểu tượng Trang chủ và các nhóm có chức năng được phép truy cập. Chọn biểu tượng nhóm sẽ mở thanh bên và hiện nhóm đó. Điện thoại có menu phủ và nút đóng riêng.
- [HeaderActions](../../frontend/src/components/dashboard/HeaderActions.jsx) gọi GET /api/dashboard/header khi tải, mở bảng, chuyển trang hoặc quay lại cửa sổ. Escape, bấm ra ngoài hoặc chọn liên kết để đóng. Hồ sơ chỉ đọc tài khoản của phiên hiện tại và dữ liệu GIAO_VIEN liên kết qua TaiKhoanID, gồm mã, họ tên, email và điện thoại nếu có. Đổi mật khẩu và đăng xuất dùng luồng hiện có.
- [NotificationService.header](../../backend/src/modules/notifications/services/notification.service.js) tính số mục cần xử lý. Mỗi buổi PLANNED hoặc OPEN trong 7 ngày tính đến hôm nay theo giờ Việt Nam là một mục. Admin xem mọi lớp và các nhóm việc thiếu GVCN, học sinh chưa xếp lớp trong năm của dashboard. GVCN phải có attendance.read và phân công còn hiệu lực tại ngày buổi học. Liên kết dẫn đến màn hình nghiệp vụ tương ứng. Không lưu trạng thái đã đọc. Dùng các bảng hiện có, không cần migration hay seed mới.

## Tổng quan Admin

Admin mở **Trang chủ**. Giao diện hiển thị tổng học sinh, giáo viên và lớp; tỷ lệ chuyên cần và tiến độ điểm danh hôm nay; biểu đồ 7 ngày, phân bố khối và danh sách việc cần xử lý. Các nhóm việc có thể mở để xem mã lớp, buổi hoặc mã học sinh.

- `GET /api/dashboard/overview` yêu cầu Admin. Ưu tiên năm có `NAM_HOC.HienHanh = 1`. Nếu chưa có cờ, dùng năm chứa ngày hôm nay theo giờ Việt Nam. Nếu nhiều năm cùng chứa ngày, chọn năm bắt đầu gần nhất. Nếu thiếu năm phù hợp, giao diện hiện liên kết đến Quản lý năm học.
- Tổng lớp là số lớp thuộc năm. Tổng học sinh là sĩ số tại ngày xem. Tổng giáo viên là số giáo viên khác nhau đang có phân công chủ nhiệm tại ngày xem, vì hiện phân công chủ nhiệm là quan hệ giáo viên với năm học. Nếu hôm nay ngoài năm đang được đánh dấu hiện hành, số liệu lớp và phân công lấy theo mốc đầu hoặc cuối năm.
- Chuyên cần = lượt có mặt / tổng lượt có mặt, vắng có phép và vắng không phép trong buổi đã chốt của năm đến hôm nay. Tiến độ hôm nay = số buổi đã ghi nhận hoặc đã chốt / số buổi theo lịch hôm nay, bỏ buổi đã hủy. Mẫu số bằng 0 hiển thị `—`.
- Danh sách việc lấy lớp có buổi theo lịch chưa ghi hoặc đã ghi chưa chốt trong hôm nay, hồ sơ chưa có bản ghi xếp lớp trong năm, và lớp chưa có GVCN tại ngày xem. Lớp chưa có buổi trong lịch không tự bị gắn là chưa điểm danh.

GVCN dùng [báo cáo thu gọn](F6-reports.md). [Truy vấn nhắc việc](../../backend/src/modules/notifications/repositories/notification.repository.js) · [Kiểm thử](../testing/README.md)
