# Thiết kế F5.1–F5.5 · Quản lý điểm danh

## Giao diện

[AttendancePage.jsx](../../../frontend/src/components/teachers/AttendancePage.jsx) tại #/diem-danh chọn phạm vi. [AttendancePanel.jsx](../../../frontend/src/components/teachers/AttendancePanel.jsx) giữ bản nháp theo ID học sinh, gửi các dòng thay đổi qua [lớp API](../../../frontend/src/api/school-records.js). Giao diện C/K/P tương ứng dữ liệu P/U/E. Chữ P trên màn hình có nghĩa là vắng có phép.

## REST API và quyền

Cần phiên và attendance.read cho GVCN, độc lập với students.read. Admin được truy cập toàn trường. GET dùng query, lệnh ghi dùng JSON. Phạm vi chung gồm classroomId, date dạng YYYY-MM-DD và period AM hoặc PM.

| Phương thức và đường dẫn dưới /api | Đầu vào và hành vi |
| --- | --- |
| GET /attendance/scope | Trả session, students, canWrite, canLock và canViewHistory |
| GET /attendance/history | attendance.history, trả nhật ký mới nhất trước |
| PUT /attendance/results | attendance.write, thêm entries gồm studentId, enrollmentId, status, note, previousStatus, previousNote |
| POST /attendance/lock | attendance.lock, chốt theo dữ liệu đã lưu |
| POST /attendance/unlock | Chỉ Admin, đưa buổi về OPEN |

## Xử lý trong giao dịch

[attendance.routes.js](../../../backend/src/modules/attendance/routes/attendance.routes.js) → [attendance.controller.js](../../../backend/src/modules/attendance/controllers/attendance.controller.js) → [attendance.service.js](../../../backend/src/modules/attendance/services/attendance.service.js) → [attendance.repository.js](../../../backend/src/modules/attendance/repositories/attendance.repository.js).

1. Kiểm tra quyền và phạm vi theo GIAO_VIEN, PHAN_CONG_CHU_NHIEM. Khi ghi, khóa NAM_HOC và LOP_HOC rồi đọc lại XEP_LOP và HOC_SINH.
2. Nối BUOI_DIEM_DANH với CHI_TIET_DIEM_DANH theo buổi, học sinh và lần xếp lớp. So sánh giá trị trước khi cập nhật để tránh ghi đè.
3. Ghi kết quả cùng NHAT_KY_THAO_TAC với ATTENDANCE_SAVE, ATTENDANCE_LOCK hoặc ATTENDANCE_UNLOCK. Lỗi làm hoàn tác giao dịch. Ngoài phạm vi GVCN trả 403, Admin không tìm thấy lớp theo ngày nhận 404, xung đột trả 409.

[Điểm gắn router](../../../backend/src/app.js) · [Schema MySQL](../../../database/schema.sql) · [Hồ sơ](README.md)
