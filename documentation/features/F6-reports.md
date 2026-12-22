# F6 · Thống kê và báo cáo

## Lọc và xuất · /api/management

**Học sinh → Báo cáo chuyên cần** và tổng quan trang chủ GVCN. GET options lấy lớp và học kỳ. GET report và GET excel cùng dùng ReportService, các tham số year, grade, classroom, from, to và search khi xuất. Chọn ngày bắt đầu trước khi bấm tuần hoặc tháng. Nút Excel xuất tất cả trang theo bộ lọc. Tìm học sinh lọc bảng đang xem và tệp xuất, các thẻ tổng quan trên web vẫn theo phạm vi lớp và ngày.

## Phạm vi và công thức

Admin xem toàn trường. GVCN cần attendance.read và chỉ xem các buổi thuộc khoảng phân công theo PHAN_CONG_CHU_NHIEM và GIAO_VIEN. Truy vấn kiểm tra XEP_LOP tại NgayHoc, không tính ngày kết thúc phân công hoặc xếp lớp. Dùng BUOI_DIEM_DANH đã chốt và CHI_TIET_DIEM_DANH. Tỷ lệ bằng P / (P + E + U), mẫu số 0 hiển thị —. Thống kê cá nhân gộp theo mã qua các lần chuyển lớp.

[Reports](../../frontend/src/components/management/Reports.jsx) → [Route](../../backend/src/modules/reports/routes/report.routes.js) → [Tổng hợp](../../backend/src/modules/reports/services/report.service.js) → [SQL theo ngày](../../backend/src/modules/reports/repositories/report.repository.js). Mở khóa buổi sẽ loại dữ liệu đó khỏi lần tổng hợp tiếp theo. [Kiểm thử](../testing/README.md)

## BC-BR-01 · Quyền xem và xuất (BUG-04, DEC-03)

Admin được xem toàn trường. Với GVCN, `attendance.read` cho phép xem và xuất mã, họ tên, lớp và kết quả chuyên cần trong phạm vi phân công. Không có quyền này thì ẩn cả hai mục điểm danh và báo cáo, chặn báo cáo thu gọn và đường dẫn trực tiếp, API trả 403. Sau khi Admin đổi quyền, tải lại giao diện để cập nhật menu.

Quyền `students.read` kiểm soát riêng danh sách hồ sơ lớp phụ trách. Thiếu quyền này thì ẩn nút xem danh sách và chặn API `/api/homeroom/students`, kể cả khi có thể xuất báo cáo. Quyền đọc không cấp quyền quản lý hồ sơ.
