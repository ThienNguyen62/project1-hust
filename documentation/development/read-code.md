# Đọc mã nguồn qua thao tác lưu điểm danh

[Trang chính](../../README.md) · [Ghi chú điểm danh](../note/attendance/attendance.md)

Giả sử bạn chọn **Có mặt** cho một học sinh rồi bấm **Lưu**. Hãy mở lần lượt các file sau trong VS Code. Dùng Ctrl+F để tìm từ khóa ở cột thứ hai.

| Bước | File và từ khóa | Câu hỏi cần trả lời |
| --- | --- | --- |
| 1. Tìm màn hình | [Dashboard.jsx](../../frontend/src/Dashboard.jsx) → `AttendancePage`, [AttendancePage.jsx](../../frontend/src/components/teachers/AttendancePage.jsx) → `AttendancePanel` | Màn hình nào mở bảng điểm danh? |
| 2. Đọc dữ liệu gửi đi | [AttendancePanel.jsx](../../frontend/src/components/teachers/AttendancePanel.jsx) → `entries`, `submit` | Dòng nào đã thay đổi? Vì sao gửi cả trạng thái cũ? |
| 3. Tìm API | [school-records.js](../../frontend/src/api/school-records.js) → `attendance` | Trình duyệt gửi phương thức, đường dẫn và nội dung gì? |
| 4. Kiểm tra quyền | [app.js](../../backend/src/app.js) → `attendanceRouter`, [attendance.routes.js](../../backend/src/modules/attendance/routes/attendance.routes.js) → `/attendance/results` | Ai được gọi PUT /api/attendance/results? |
| 5. Đọc nghiệp vụ | [attendance.service.js](../../backend/src/modules/attendance/services/attendance.service.js) → `save`, `previousStatus` | Khi buổi đã chốt hoặc một người khác vừa sửa, vì sao không cho ghi? |
| 6. Tìm câu SQL | [attendance.repository.js](../../backend/src/modules/attendance/repositories/attendance.repository.js) → `withScope`, `writeResult`, `log` | Kết quả và nhật ký được lưu cùng nhau như thế nào? |
| 7. Đối chiếu dữ liệu | [schema.sql](../../database/schema.sql) → `CHI_TIET_DIEM_DANH` | Khóa nào ngăn ghi hai kết quả cho một học sinh trong cùng buổi? |

## Cách phân biệt các thành phần

Backend gom file theo [module nghiệp vụ](../../backend/src/modules/README.md). [Controller điểm danh](../../backend/src/modules/attendance/controllers/attendance.controller.js) đọc dữ liệu HTTP trước khi gọi service.

- **components** dựng giao diện và quản lý trạng thái người dùng đang thao tác.
- **api** tạo yêu cầu HTTP và đọc phản hồi.
- **routes** chọn hàm xử lý theo đường dẫn, phương thức và quyền.
- **controllers** nhận đầu vào HTTP và tạo phản hồi. Một số API danh sách gọi service qua router dùng chung.
- **services** quyết định thao tác nào hợp lệ theo quy tắc nhà trường.
- **repositories** đọc, ghi MySQL và quản lý giao dịch.

## Bài tập đọc ngược

Khi chốt buổi còn thiếu một học sinh, hãy tìm chuỗi `Còn học sinh chưa được ghi điểm danh` trong backend. Lần ngược đến nút chốt trên giao diện và xác định chỗ hiển thị lỗi. Sau đó so sánh với [luồng chuyển lớp](../note/students/enrollment.md) để thấy vì sao ngày hiệu lực ảnh hưởng đến danh sách.
