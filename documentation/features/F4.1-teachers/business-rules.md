# F4.1 · Quản lý giáo viên

| Mã | Quy tắc |
| --- | --- |
| GV-BR-01 | Chỉ Admin được truy cập danh sách và ghi hồ sơ. Tìm theo mã hoặc tên không phân biệt hoa thường. |
| GV-BR-02 | Bỏ khoảng trắng hai đầu. Mã bắt buộc, duy nhất, tối đa 20 ký tự. Họ tên bắt buộc, tối đa 100 ký tự. |
| GV-BR-03 | Email tùy chọn tối đa 254 ký tự. Máy chủ yêu cầu hai phần không rỗng quanh một dấu @, không chứa khoảng trắng. |
| GV-BR-04 | Điện thoại tùy chọn tối đa 20 ký tự. Phải có chữ số, có thể có dấu cộng đầu chuỗi, dấu cách, ngoặc tròn, dấu chấm và gạch ngang. |
| GV-BR-05 | Liên hệ bỏ trống lưu NULL. Thêm hồ sơ không tạo tài khoản. Sửa không đổi liên kết tài khoản. |
| GV-BR-06 | Không xóa khi còn liên kết tài khoản hoặc từng được phân công, kể cả phân công đã kết thúc. |

## Luồng và ngoại lệ

Mở biểu mẫu → nhập thông tin → kiểm tra trường → lưu → tải lại danh sách. Nếu trùng mã, hồ sơ cũ được giữ nguyên. Khi xóa, hệ thống kiểm tra liên kết tài khoản và ràng buộc phân công. Nếu hồ sơ đã biến mất, tải lại để xem dữ liệu mới nhất.

[Hồ sơ chức năng](README.md)
