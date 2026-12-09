# Xử lý nghiệp vụ

Mở service để tìm quy tắc nghiệp vụ, điều kiện từ chối và nơi gọi repository. Nhiều service nhận repository qua constructor khi ứng dụng khởi tạo.

| File | Nhiệm vụ | File liên quan |
| --- | --- | --- |
| [academic-year.service.js](academic-year.service.js) | Kiểm tra mã và khoảng ngày năm học; cung cấp hàm kiểm tra ngày dùng chung. | [academic-year.controller.js](../controllers/academic-year.controller.js), [academic-year.repository.js](../repositories/academic-year.repository.js) |
| [attendance.service.js](attendance.service.js) | Kiểm tra phạm vi, ghi/sửa P/E/U, chốt đủ danh sách, mở khóa Admin và tra cứu lịch sử. | [school-record.routes.js](../routes/school-record.routes.js), [attendance.repository.js](../repositories/attendance.repository.js), [note12.md](../../../documentation/note/note12.md) |
| [auth.service.js](auth.service.js) | Xác minh thông tin đăng nhập và mật khẩu đã băm. | [auth.controller.js](../controllers/auth.controller.js), [account.repository.js](../repositories/account.repository.js) |
| [classroom.service.js](classroom.service.js) | Kiểm tra dữ liệu lớp và chuyển lỗi trùng, ràng buộc thành lỗi nghiệp vụ. | [school-record.routes.js](../routes/school-record.routes.js), [classroom.repository.js](../repositories/classroom.repository.js) |
| [dashboard.service.js](dashboard.service.js) | Gom dữ liệu từ repository thành kết quả cho dashboard Admin. | [app.js](../app.js), [dashboard.repository.js](../repositories/dashboard.repository.js), [AdminOverview.jsx](../../../frontend/src/components/dashboard/AdminOverview.jsx) |
| [enrollment.service.js](enrollment.service.js) | Kiểm tra ngày, xung đột và tính hợp lệ khi xếp hoặc chuyển lớp. | [school-record.routes.js](../routes/school-record.routes.js), [enrollment.repository.js](../repositories/enrollment.repository.js), [note8.md](../../../documentation/note/note8.md) |
| [homeroom.service.js](homeroom.service.js) | Kiểm tra quyền đọc, khoảng phân công và quy tắc thay GVCN. | [homeroom.routes.js](../routes/homeroom.routes.js), [homeroom.repository.js](../repositories/homeroom.repository.js) |
| [record-error.js](record-error.js) | Tạo lỗi có mã HTTP nghiệp vụ để route trả phản hồi thống nhất. | [school-record.routes.js](../routes/school-record.routes.js), [homeroom.routes.js](../routes/homeroom.routes.js) |
| [semester.service.js](semester.service.js) | Kiểm tra học kỳ I/II, ngày trong năm học và khoảng thời gian trùng/chồng nhau. | [school-record.routes.js](../routes/school-record.routes.js), [semester.repository.js](../repositories/semester.repository.js) |
| [session.service.js](session.service.js) | Tạo, tra cứu, hết hạn và hủy phiên trong bộ nhớ của tiến trình API. | [auth.controller.js](../controllers/auth.controller.js) |
| [student.service.js](student.service.js) | Kiểm tra hồ sơ học sinh và quyền gọi tra cứu theo phân công GVCN. | [school-record.routes.js](../routes/school-record.routes.js), [student.repository.js](../repositories/student.repository.js) |
| [teacher.service.js](teacher.service.js) | Kiểm tra đầu vào hồ sơ giáo viên và xử lý lỗi khi lưu hoặc xóa. | [school-record.routes.js](../routes/school-record.routes.js), [teacher.repository.js](../repositories/teacher.repository.js) |
| [permission.service.js](permission.service.js) | Định nghĩa quyền GVCN, kiểm tra thay đổi vai trò và bảo vệ Admin hoạt động cuối cùng. | [permission.routes.js](../routes/permission.routes.js), [permission.repository.js](../repositories/permission.repository.js) |

Quay lại [Mã nguồn backend](../README.md).

