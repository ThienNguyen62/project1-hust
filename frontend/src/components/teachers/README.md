# Giáo viên, chủ nhiệm và điểm danh

`TeachersPage.jsx` quản lý hồ sơ giáo viên, `HomeroomPage.jsx` quản lý phân công và `AttendancePage.jsx` xử lý điểm danh.

| File | Nhiệm vụ | File liên quan |
| --- | --- | --- |
| [AttendancePage.jsx](AttendancePage.jsx) | Chọn phạm vi theo vai trò và kiểm tra bản nháp trước khi chuyển. | [AttendancePage.css](AttendancePage.css) |
| [AttendancePanel.jsx](AttendancePanel.jsx) | Đánh dấu C/K/P, điền tự động, thống kê, gọi lưu/chốt/mở khóa và mở lịch sử điểm danh. | [AttendancePage.jsx](AttendancePage.jsx), [school-records.js](../../api/school-records.js), [PaginatedTable.jsx](../shared/PaginatedTable.jsx), [attendance.service.js](../../../../backend/src/modules/attendance/services/attendance.service.js) |
| [HomeroomDialog.jsx](HomeroomDialog.jsx) | Mở biểu mẫu phân công hoặc thay GVCN và gửi giáo viên/khoảng hiệu lực lên API. | [HomeroomPage.jsx](HomeroomPage.jsx), [school-records.js](../../api/school-records.js), [homeroom.routes.js](../../../../backend/src/modules/teachers/routes/homeroom.routes.js) |
| [HomeroomPage.css](HomeroomPage.css) | Định dạng bộ lọc, bảng phân công, lịch sử và các panel của màn GVCN. | [HomeroomPage.jsx](HomeroomPage.jsx), [AttendancePanel.jsx](AttendancePanel.jsx), [App.css](../../App.css) |
| [HomeroomPage.jsx](HomeroomPage.jsx) | Hiển thị phân công theo vai trò; là điểm vào xem học sinh lớp phụ trách. | [Dashboard.jsx](../../Dashboard.jsx), [school-records.js](../../api/school-records.js), [HomeroomDialog.jsx](HomeroomDialog.jsx), [ClassSelection.jsx](ClassSelection.jsx), [HomeroomPage.css](HomeroomPage.css) |
| [TeachersPage.jsx](TeachersPage.jsx) | Khai báo trường biểu mẫu, cột và bộ lọc hồ sơ giáo viên cho bảng dùng chung. | [Dashboard.jsx](../../Dashboard.jsx), [SchoolRecords.jsx](../shared/SchoolRecords.jsx), [teacher.service.js](../../../../backend/src/modules/teachers/services/teacher.service.js) |

Quay lại [Các màn hình và component](../README.md).
