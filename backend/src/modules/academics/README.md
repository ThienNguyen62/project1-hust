# Năm học, học kỳ và lớp

[Danh sách module](../README.md) · [Ghi chú nghiệp vụ](../../../../documentation/features/F2.1-school-years/README.md)

## Luồng xử lý

academics.routes.js gắn quyền Admin cho các API năm học. Năm học dùng controller riêng. Học kỳ và lớp dùng router danh sách chung. Chọn năm hiện hành đi qua current-year.routes.js.

- API sau tiền tố `/api` gồm /academic-years, /academic-years/:yearId/semesters, /academic-years/:yearId/classes, /management/current/:id.
- Dữ liệu liên quan — NAM_HOC, HOC_KY, LOP_HOC.

## Vai trò từng file

| Thư mục | File | Công việc |
| --- | --- | --- |
| `routes/` | [academic-year.routes.js](routes/academic-year.routes.js) | Chuyển các yêu cầu xem, tạo, sửa và xóa năm học đến hàm xử lý tương ứng. |
| `routes/` | [academics.routes.js](routes/academics.routes.js) | Ghép các API năm học, học kỳ và lớp học dành cho Admin. |
| `routes/` | [current-year.routes.js](routes/current-year.routes.js) | Tiếp nhận yêu cầu chọn năm học hiện hành của Admin. |
| `controllers/` | [academic-year.controller.js](controllers/academic-year.controller.js) | Nhận yêu cầu quản lý năm học, gọi service và trả kết quả hoặc lỗi cho giao diện. |
| `services/` | [academic-year.service.js](services/academic-year.service.js) | Kiểm tra mã và khoảng ngày của năm học, xử lý tạo học kỳ tự động và các ràng buộc khi sửa hoặc xóa. |
| `services/` | [classroom.service.js](services/classroom.service.js) | Kiểm tra mã lớp, tên lớp, khối và xử lý các ràng buộc khi quản lý lớp theo năm học. |
| `services/` | [current-year.service.js](services/current-year.service.js) | Chuyển năm học hiện hành và ghi nhật ký trong cùng giao dịch quản trị. |
| `services/` | [semester.service.js](services/semester.service.js) | Kiểm tra học kỳ thuộc năm học đã chọn, không trùng số và không chồng lấn thời gian. |
| `repositories/` | [academic-year.repository.js](repositories/academic-year.repository.js) | Truy vấn và lưu năm học cùng các học kỳ liên quan trong MySQL. |
| `repositories/` | [classroom.repository.js](repositories/classroom.repository.js) | Đọc và cập nhật lớp học trong MySQL, kèm sĩ số và giáo viên chủ nhiệm tại ngày tra cứu. |
| `repositories/` | [semester.repository.js](repositories/semester.repository.js) | Đọc, thêm, sửa và xóa học kỳ trong năm học đã chọn. |
