# F6 · Báo cáo chuyên cần

## Lọc và xuất · /api/management

**Tiện ích → Báo cáo chuyên cần** và tổng quan trang chủ GVCN. GET options lấy lớp và học kỳ. GET report và GET excel cùng dùng ReportService, các tham số year, grade, classroom, from, to và search khi xuất. Chọn ngày bắt đầu trước khi bấm tuần hoặc tháng. Nút Excel xuất tất cả trang theo bộ lọc. Tìm học sinh lọc bảng đang xem và tệp xuất, các thẻ tổng quan trên web vẫn theo phạm vi lớp và ngày.

## Phạm vi và công thức

Admin xem toàn trường. GVCN cần attendance.read và chỉ xem các buổi thuộc khoảng phân công theo PHAN_CONG_CHU_NHIEM và GIAO_VIEN. Truy vấn kiểm tra XEP_LOP tại NgayHoc, không tính ngày kết thúc phân công hoặc xếp lớp. Dùng BUOI_DIEM_DANH đã chốt và CHI_TIET_DIEM_DANH. Tỷ lệ bằng P / (P + E + U), mẫu số 0 hiển thị —. Thống kê cá nhân gộp theo mã qua các lần chuyển lớp.

[Reports](../../frontend/src/components/management/Reports.jsx) → [Route](../../backend/src/modules/reports/routes/report.routes.js) → [Tổng hợp](../../backend/src/modules/reports/services/report.service.js) → [SQL theo ngày](../../backend/src/modules/reports/repositories/report.repository.js). Mở khóa buổi sẽ loại dữ liệu đó khỏi lần tổng hợp tiếp theo. [Kiểm thử](../testing/README.md)
