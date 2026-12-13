# Học sinh và xếp lớp

[Danh sách module](../README.md) · [Ghi chú nghiệp vụ](../../../../documentation/note/students/enrollment.md)

## Luồng xử lý

student.routes.js xử lý hồ sơ và danh sách lớp giáo viên phụ trách. enrollment.routes.js xử lý xếp và chuyển lớp. Khi chuyển, kiểm tra ngày hiệu lực trước khi đóng lần xếp lớp cũ.

- API sau tiền tố `/api` gồm /students, /homeroom/students, /students/:studentId/enrollments.
- Dữ liệu liên quan — HOC_SINH, XEP_LOP, LOP_HOC.

## Vai trò từng file

| Thư mục | File | Công việc |
| --- | --- | --- |
| `routes/` | [enrollment.routes.js](routes/enrollment.routes.js) | Tra cứu lịch sử xếp lớp, thêm học sinh vào lớp và chuyển lớp. |
| `routes/` | [student.routes.js](routes/student.routes.js) | Tra cứu học sinh theo lớp phụ trách và quản lý hồ sơ theo quyền Admin. |
| `services/` | [enrollment.service.js](services/enrollment.service.js) | Kiểm tra ngày hiệu lực khi xếp hoặc chuyển lớp để tránh trùng thời gian và bảo toàn điểm danh cũ. |
| `services/` | [student.service.js](services/student.service.js) | Kiểm tra dữ liệu hồ sơ học sinh và giới hạn tra cứu của giáo viên theo lớp được phân công. |
| `repositories/` | [enrollment.repository.js](repositories/enrollment.repository.js) | Tra cứu lịch sử xếp lớp, kiểm tra các buổi bị ảnh hưởng và lưu việc chuyển lớp trong một giao dịch. |
| `repositories/` | [student.repository.js](repositories/student.repository.js) | Truy vấn và cập nhật hồ sơ học sinh, lọc danh sách theo lớp và thời gian phân công của giáo viên. |
