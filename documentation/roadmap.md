# Phạm vi V1.0 và backlog

V1.0 gồm hai vai trò và các [chức năng trong mục lục](README.md). Xem [kết quả nghiệm thu](testing/test-matrix.md) và [ca hồi quy](testing/regression.md). [Khảo sát cũ](overview.md) lưu các nhận định trước khi sửa.

| Quyết định V1.0 | Nguồn chính |
|---|---|
| BUG-01 / FIX-01, DEC-01, DEC-04 · bảo vệ nháp, lưu thủ công, giới hạn ngày tương lai | [Điểm danh](features/F5-attendance.md) |
| BUG-02 · bộ lọc lớp và mã giáo viên cũ | [Lớp học](features/F2.3-classrooms.md) |
| BUG-03 · xác nhận tập năm giao | [Năm học](features/F2.1-school-years.md) |
| BUG-04, DEC-03 · menu, báo cáo và quyền hồ sơ | [BC-BR-01](features/F6-reports.md) |
| DEC-02 · trạng thái hôm nay và lịch sử trong năm | [HS-BR-01](features/F3-students.md) |

## Sau V1.0

| Chủ đề | Việc cần làm |
|---|---|
| Cài đặt trên máy sạch · chưa thực hiện | Dựng từ bản phát hành trên Windows mới, cài phụ thuộc từ lockfile, tạo schema trống, cấu hình từ tệp mẫu, nạp dữ liệu demo và xác nhận đăng nhập hai vai trò. |
| DEC-05 | Thống nhất cách xử lý hai người sửa cùng hồ sơ, kiểm tra bằng hai phiên. |
| Kiểm thử tải · chưa thực hiện | Đo thời gian chờ khóa khi nhiều lớp lưu đồng thời, tốc độ phân trang học sinh và bộ nhớ khi xuất Excel trên môi trường thử độc lập. |
| Bảo trì | Đối chiếu [RISK-01–09](overview.md#L1040-L1064) về tên lớp, thứ tự menu, kiểm tra dữ liệu nhập và truy vấn theo ngày trước khi thay đổi. |
| Mở rộng | Lập lịch điểm danh nằm ngoài V1.0. |
