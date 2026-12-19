# Công việc còn lại

Nguồn đánh giá ngày 19/12/2026 · [Bằng chứng](overview.md#L953-L1153) · [Ca hồi quy](testing/regression.md). Đối chiếu lại khi nhận việc.

| Nhóm | Việc cần thực hiện | Điều kiện đóng |
|---|---|---|
| BUG-01 / FIX-01 | Đã bảo vệ nháp, CROSS-15 và 16 đạt trên Chrome với API mô phỏng | Còn nghiệm thu trên web nối backend và MySQL thử |
| BUG-02 | Tách mã giáo viên none khỏi bộ lọc chưa phân công | CROSS-17 đạt trên web và workbook |
| BUG-03 | Đối chiếu đủ tập năm giao khi lưu | CROSS-21 đạt khi thêm hoặc mất mã |
| DEC-01 | [BR-01](features/F5-attendance.md) đã triển khai giới hạn nhập, lưu và chốt ngày tương lai. Lập lịch ngoài phạm vi. | Còn nghiệm thu web nối backend thật |
| DEC-02 | Phân biệt chưa từng xếp trong năm và chưa học hôm nay | Chốt nhãn và CROSS-22 |
| DEC-03 | Xác định dữ liệu học sinh tối thiểu cho từng quyền | Kiểm tra tài khoản GVCN và xuất tệp |
| DEC-04 | Đã chốt cảnh báo, giữ lưu thủ công, không lưu nháp trên máy | [DD-BR-09 và 10](features/F5-attendance.md) |
| DEC-05 | Xử lý hai người cùng sửa hồ sơ | Thống nhất chính sách và thử hai phiên |
| Kiểm thử | Bổ sung ca F4, F5, báo cáo, quyền và Excel | Chạy hồi quy trên web với MySQL thử độc lập |
| Rủi ro cần đo | Khóa khi lưu nhiều lớp, phân trang học sinh, RAM xuất Excel | Đo thời gian chờ, dung lượng và bộ nhớ trước khi tối ưu |
| Bảo trì | Rà soát duy nhất tên lớp, thứ tự menu, validator nhập và truy vấn ngày | Đối chiếu [RISK-01–09](overview.md#L1040-L1064) với ca tái hiện trước khi sửa |
