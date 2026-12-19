# F2.3 Quy tắc quản lý lớp học

Quy tắc được đặc tả trước triển khai ngày 18/12/2026.

| Mã | Quy tắc |
|---|---|
| CL-BR-01 | Admin quản lý lớp. Backend kiểm tra quyền đọc, ghi và xuất. |
| CL-BR-02 | Mã tự do, tối đa 20 ký tự. Tên tối đa 60 ký tự. Cả hai bắt buộc. |
| CL-BR-03 | Mã và tên duy nhất trong năm, không phân biệt hoa thường. |
| CL-BR-04 | Khối chỉ nhận 10, 11, 12. |
| CL-BR-05 | Năm đã kết thúc chỉ được tra cứu và xuất. |
| CL-BR-06 | Không thay đổi năm của lớp. |
| CL-BR-07 | Chặn đổi khối khi có bất kỳ lịch sử xếp lớp hoặc điểm danh. |
| CL-BR-08 | Xóa vĩnh viễn chỉ khi chưa có xếp lớp, phân công hoặc điểm danh và năm chưa kết thúc. |
| CL-BR-09 | Ghi nhật ký thêm, sửa, xóa trong cùng giao dịch. |
| CL-BR-10 | Ngày xem thuộc năm. Sĩ số và GVCN tính theo ngày hiệu lực, ngày kết thúc quan hệ không được tính. |
| CL-BR-11 | Thống kê theo năm, không đổi theo tìm kiếm, khối hoặc GVCN. |
| CL-BR-12 | Lọc theo mã, tên, khối, GVCN và chưa phân công. Phân trang có STT liên tục. |
| CL-BR-13 | Chi tiết chỉ đọc, danh sách học sinh theo ngày. Đóng hộp thoại giữ bộ lọc và trang danh sách lớp. |
| CL-BR-14 | Excel chứa toàn bộ kết quả lọc và kiểm tra quyền backend. |
| CL-BR-15 | Chọn năm theo F2.1, tái sử dụng sao chép cấu trúc. Không đổi lịch sử khi chuyển năm. |

Ảnh hưởng gồm LOP_HOC, XEP_LOP, PHAN_CONG_CHU_NHIEM, BUOI_DIEM_DANH và NHAT_KY_THAO_TAC. Không đổi schema hoặc áp dụng giới hạn sĩ số.

## Trình tự áp dụng

Theo [F2.1](../F2.1-school-years/business-rules.md), ưu tiên năm được đánh dấu hiện hành. Nếu không có, hiển thị năm đầu danh sách để tra cứu mà không đặt cờ. Ngày mặc định là hôm nay theo giờ Việt Nam. Ngày hợp lệ ngoài khoảng được đưa về biên gần nhất khi đọc. Ngày sai định dạng bị từ chối.

Khi lưu, bỏ khoảng trắng hai đầu rồi kiểm tra CL-BR-02–09. Chỉ có phân công thì vẫn đổi được khối. Không giới hạn sĩ số. Chuyển năm hoặc đổi bộ lọc không sửa hồ sơ, lịch sử hay điểm danh. Sao chép cấu trúc tại F2.1 chỉ mang sang mã, tên và khối.

## Phân biệt ngoại lệ

Lớp có lịch sử xếp lớp vẫn được sửa mã và tên nếu năm chưa kết thúc và không trùng. Lớp chỉ từng được phân công có thể đổi khối nhưng không thể xóa. Nếu dữ liệu thay đổi sau khi mở hộp thoại, máy chủ kiểm tra lại trước khi ghi.
