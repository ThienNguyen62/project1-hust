# Thiết kế F4.2–F4.4 · Phân công chủ nhiệm

## Luồng hiển thị

[HomeroomPage.jsx](../../../frontend/src/components/teachers/HomeroomPage.jsx) tại #/tac-vu/5 dùng [ClassSelection.jsx](../../../frontend/src/components/teachers/ClassSelection.jsx) để ghép lịch sử với lớp theo ngày bằng homeroomAssignmentId. [HomeroomDialog.jsx](../../../frontend/src/components/teachers/HomeroomDialog.jsx) tải giáo viên, loại người cũ khi thay và gửi dữ liệu. Sau lưu, màn hình tải lại phân công.

## REST API

| Phương thức và đường dẫn dưới /api | Đầu vào và hành vi |
| --- | --- |
| GET /homeroom-assignments | Phiên hợp lệ. Admin đọc toàn bộ, GVCN lọc theo tài khoản |
| POST /homeroom-assignments | Admin gửi yearId, classroomId, teacherId, startDate và endDate tùy chọn |
| POST /homeroom-assignments/:id/replacement | Admin thay từ startDate, id chỉ phân công cũ |
| GET /academic-years/:yearId/classes | Admin gửi date để lấy lớp và người phụ trách |
| GET /homeroom/students | GVCN có students.read gửi classroomId và date |
| GET /management/homeroom/excel | Admin gửi yearId, date, grade, status và search |

## Giao dịch

[homeroom.routes.js](../../../backend/src/modules/teachers/routes/homeroom.routes.js) → [homeroom.service.js](../../../backend/src/modules/teachers/services/homeroom.service.js) → [homeroom.repository.js](../../../backend/src/modules/teachers/repositories/homeroom.repository.js). Repository khóa NAM_HOC, LOP_HOC và GIAO_VIEN. Nếu thay, cập nhật DenNgay của nguồn trước khi thêm PHAN_CONG_CHU_NHIEM. Ghi HOMEROOM_ASSIGN hoặc HOMEROOM_CHANGE vào NHAT_KY_THAO_TAC trong cùng giao dịch. Lỗi bất kỳ hoàn tác toàn bộ. Sai ngày trả 400, thiếu lớp hoặc giáo viên trả 404, lịch chồng nhau trả 409.

[Tra cứu học sinh](../../../backend/src/modules/students/repositories/student.repository.js) kiểm tra GIAO_VIEN.TaiKhoanID và cả hai khoảng phân công, xếp lớp. [export.service.js](../../../backend/src/modules/excel/services/export.service.js) tạo tệp theo trạng thái assigned hoặc unassigned, bỏ trống để lấy cả hai.

[Điểm gắn router](../../../backend/src/app.js) · [Schema MySQL](../../../database/schema.sql) · [Hồ sơ](README.md)
