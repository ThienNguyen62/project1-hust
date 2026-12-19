# F5.1–F5.5 · Quản lý điểm danh

| Mã | Quy tắc |
| --- | --- |
| DD-BR-01 | Một buổi xác định bởi lớp, ngày thuộc năm học và sáng hoặc chiều. Danh sách theo ngày xếp lớp, không tính ngày kết thúc. |
| DD-BR-02 | GVCN xem theo phân công tại ngày chọn. Để ghi hoặc chốt, cần thêm phân công hiệu lực hôm nay ở cùng lớp và quyền tương ứng. Admin không cần phân công. |
| DD-BR-03 | Mỗi học sinh có một trạng thái. Ghi chú tối đa 500 ký tự, bỏ khoảng trắng hai đầu, trống lưu null. Không gửi trùng học sinh trong một lần lưu. |
| DD-BR-04 | Thống kê phản ánh cả bản nháp trên mọi trang. Điền tự động chỉ đặt có mặt cho học sinh chưa có trạng thái. Phải lưu mới ghi xuống cơ sở dữ liệu. |
| DD-BR-05 | Cho phép lưu từng phần. Từ chối cả lần ghi khi học sinh hoặc lần xếp lớp không còn khớp, hoặc kết quả cũ đã đổi. Bỏ qua dòng đã giống giá trị đích. |
| DD-BR-06 | Chỉ chốt buổi mở có học sinh, đủ kết quả hợp lệ và số dòng lưu bằng sĩ số. Chốt lại buổi đã chốt không tạo thêm thay đổi. |
| DD-BR-07 | Buổi đã chốt không được sửa. Chỉ Admin mở khóa buổi đã chốt. Buổi đã hủy không cho lưu hoặc chốt. |
| DD-BR-08 | Lịch sử theo buổi gồm thay đổi đã lưu, chốt và mở khóa. Không có buổi thì lịch sử rỗng. |

## Trạng thái buổi

```mermaid
flowchart LR
  A[Chưa có buổi] -->|Lưu| B[OPEN]
  C[PLANNED] -->|Lưu| B
  B -->|Chốt đủ danh sách| D[LOCKED]
  D -->|Admin mở khóa| B
```

CANCELLED là trạng thái chỉ đọc trên màn hình này. Khi đổi phạm vi hoặc tải lại trong lúc còn bản nháp, giao diện hỏi trước khi bỏ thay đổi. Nếu máy chủ báo xung đột, đối chiếu thay đổi của người khác trước khi nhập lại.

[Hồ sơ chức năng](README.md)
