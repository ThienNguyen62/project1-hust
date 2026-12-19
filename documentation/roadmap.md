# Công việc còn lại

Nguồn đánh giá ngày 19/12/2026 · [Bằng chứng](overview.md#L953-L1153) · [Ca hồi quy](testing/regression.md). Đối chiếu lại khi nhận việc.

| Nhóm | Việc cần thực hiện | Điều kiện đóng |
|---|---|---|
| BUG-01 | Bảo vệ nháp điểm danh khi điều hướng | Chốt DEC-04, thử CROSS-15 và 16, kể cả Back và đăng xuất |
| BUG-02 | Tách mã giáo viên none khỏi bộ lọc chưa phân công | CROSS-17 đạt trên web và workbook |
| BUG-03 | Đối chiếu đủ tập năm giao khi lưu | CROSS-21 đạt khi thêm hoặc mất mã |
| DEC-01 | Cho phép lập lịch, ghi hoặc chốt buổi tương lai đến đâu? | Thống nhất tác động lên báo cáo và chuyển lớp |
| DEC-02 | Phân biệt chưa từng xếp trong năm và chưa học hôm nay | Chốt nhãn và CROSS-22 |
| DEC-03 | Xác định dữ liệu học sinh tối thiểu cho từng quyền | Kiểm tra tài khoản GVCN và xuất tệp |
| DEC-04 | Cảnh báo hay lưu nháp khi rời trang? | Chốt cách hủy điều hướng và bảo vệ dữ liệu |
| DEC-05 | Xử lý hai người cùng sửa hồ sơ | Thống nhất chính sách và thử hai phiên |
| Kiểm thử | Bổ sung ca F4, F5, báo cáo, quyền và Excel | Chạy hồi quy trên web với MySQL thử độc lập |
| Rủi ro cần đo | Khóa khi lưu nhiều lớp, phân trang học sinh, RAM xuất Excel | Đo thời gian chờ, dung lượng và bộ nhớ trước khi tối ưu |
| Bảo trì | Rà soát duy nhất tên lớp, thứ tự menu, validator nhập và truy vấn ngày | Đối chiếu [RISK-01–09](overview.md#L1040-L1064) với ca tái hiện trước khi sửa |
