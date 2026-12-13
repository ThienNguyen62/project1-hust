# Mã dùng chung

Các file dưới đây được dùng ở nhiều [module](../modules/README.md).

| File | Công việc |
| --- | --- |
| [record.routes.js](http/record.routes.js) | Tạo API danh sách, thêm, sửa, xóa theo service được truyền vào. Router gọi cần gắn kiểm tra quyền thích hợp. |
| [response.js](http/response.js) | Trả JSON hoặc tệp Excel từ kết quả xử lý. |
| [date.validator.js](validators/date.validator.js) | Kiểm tra ngày thực và định dạng YYYY-MM-DD. |
| [input.validator.js](validators/input.validator.js) | Kiểm tra điều kiện và mã số theo hợp đồng của từng API. |
| [record-error.js](errors/record-error.js) | Tạo lỗi nghiệp vụ có mã trạng thái HTTP. |
