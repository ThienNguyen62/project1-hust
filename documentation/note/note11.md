# Note 11 · Dashboard Admin

Admin mở **Trang chủ**. Giao diện hiển thị tổng học sinh, giáo viên và lớp; tỷ lệ chuyên cần và tiến độ điểm danh hôm nay; biểu đồ 7 ngày, phân bố khối và danh sách việc cần xử lý. Các nhóm việc có thể mở để xem mã lớp, buổi hoặc mã học sinh.

## Phạm vi số liệu

- `GET /api/dashboard/overview` yêu cầu Admin. Ưu tiên năm có `NAM_HOC.HienHanh = 1`. Nếu chưa có cờ, dùng năm chứa ngày hôm nay theo giờ Việt Nam. Nếu nhiều năm cùng chứa ngày, chọn năm bắt đầu gần nhất. Nếu thiếu năm phù hợp, giao diện hiện liên kết đến Quản lý năm học.
- Tổng lớp là số lớp thuộc năm. Tổng học sinh là sĩ số tại ngày xem. Tổng giáo viên là số giáo viên khác nhau đang có phân công chủ nhiệm tại ngày xem, vì hiện phân công chủ nhiệm là quan hệ giáo viên với năm học. Nếu hôm nay ngoài năm đang được đánh dấu hiện hành, số liệu lớp và phân công lấy theo mốc đầu hoặc cuối năm.
- Chuyên cần = lượt có mặt / tổng lượt có mặt, vắng có phép và vắng không phép trong buổi đã chốt của năm đến hôm nay. Tiến độ hôm nay = số buổi đã ghi nhận hoặc đã chốt / số buổi theo lịch hôm nay, bỏ buổi đã hủy. Mẫu số bằng 0 hiển thị `—`.
- Danh sách việc lấy lớp có buổi theo lịch chưa ghi hoặc đã ghi chưa chốt trong hôm nay, hồ sơ chưa có bản ghi xếp lớp trong năm, và lớp chưa có GVCN tại ngày xem. Lớp chưa có buổi trong lịch không tự bị gắn là chưa điểm danh.
- Trang chủ định tuyến theo vai trò. Giáo viên hiện có lối vào **Lớp tôi phụ trách**. Thống kê riêng có thể bổ sung qua endpoint giới hạn theo tài khoản và thời gian phân công.

## Kiểm thử

Seed có bộ minh họa cho năm `2026-2027` gồm 3 lớp, 6 học sinh đang xếp lớp và 2 GVCN. Ngày `07/12/2026` có 3 buổi theo lịch, 2 buổi đã ghi nhận, trong đó 1 đã chốt. Hai buổi đã chốt trong năm có tổng 4 lượt, 3 lượt có mặt. Khi thử sau ngày này, tỷ lệ hôm nay phản ánh lịch ngày thử. Dùng `12-DB-MAU` để tìm lớp thiếu GVCN và buổi chưa ghi vào ngày mẫu.

Đã xác minh API trên MySQL, seed chạy lại, các nhóm công việc, tương tác biểu đồ, bố cục máy tính và điện thoại, cùng quyền Admin/GVCN trên Chrome headless. Frontend qua lint và build.
