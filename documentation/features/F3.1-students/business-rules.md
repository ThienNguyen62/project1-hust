# F3.1–F3.4 · Quản lý học sinh

| Mã | Quy tắc |
| --- | --- |
| HS-BR-01 | Đang học khi hôm nay theo giờ Việt Nam nằm trong năm học và một giai đoạn xếp lớp bất kỳ. Tính cả ngày vào, loại ngày kết thúc. Nếu không có thì hiển thị Chưa xếp lớp. |
| HS-BR-02 | Bảng và Excel áp dụng đồng thời từ khóa mã hoặc tên, năm, lớp và trạng thái. Năm và lớp xét lịch sử. Trạng thái vẫn tính hôm nay. Excel xuất mọi trang, không có thao tác. |
| HS-BR-03 | Mã duy nhất, chuẩn hóa chữ hoa, dạng HS-YYYY-NNNN với bốn chữ số cuối từ 0001 đến 9999. Họ tên bắt buộc, tối đa 100 ký tự. |
| HS-BR-04 | Ngày sinh hợp lệ, không sau hôm nay. Giới tính Nam, Nữ hoặc Khác. Địa chỉ tùy chọn tối đa 250 ký tự. |
| HS-BR-05 | Chỉ xóa hồ sơ không bị dữ liệu xếp lớp tham chiếu. Sửa hồ sơ không thay đổi giai đoạn học. |
| HS-BR-06 | Ngày vào phải thuộc năm của lớp. Không cho hai giai đoạn học trùng nhau. Không xếp mới nếu làm đổi danh sách buổi đã chốt. |
| HS-BR-07 | Chuyển từ đúng một giai đoạn đang hiệu lực, sang lớp khác cùng năm và sau ngày vào. Lớp mới kế thừa mốc kết thúc cũ. |
| HS-BR-08 | Chặn chuyển khi khoảng bị ảnh hưởng có buổi đã chốt ở lớp nguồn hoặc đích, hoặc kết quả điểm danh gắn lần xếp cũ. |

## Luồng chuyển lớp

Chọn học sinh → xác định lần xếp cũ tại ngày chuyển → kiểm tra điểm danh → đóng lần cũ → kiểm tra trùng → thêm lần mới và nhật ký. Nếu ghi thất bại, giao dịch khôi phục cả lần cũ.

Ví dụ chuyển từ 10A1 sang 10A2 ngày 15/10. Ngày 14/10 học sinh thuộc 10A1, ngày 15/10 thuộc 10A2. Tìm theo lịch sử cả hai lớp đều có thể thấy cùng hồ sơ.

[Hồ sơ chức năng](README.md)
