# F4.1 Quản lý hồ sơ giáo viên

Admin mở **Tác vụ → Quản lý giáo viên** tại `/dashboard#/tac-vu/4`. Có thể thêm, sửa, xem và tìm theo mã hoặc họ tên. Danh sách hiển thị email, điện thoại và tên tài khoản đã liên kết. Hồ sơ mới có thể để trống thông tin liên hệ.

- `GET /api/teachers` đọc danh sách, `POST /api/teachers` tạo hồ sơ. `PUT /api/teachers/:id` sửa và `DELETE /api/teachers/:id` xóa. Các route yêu cầu Admin. Yêu cầu ghi phải có Origin hợp lệ.
- Hồ sơ lưu trong `GIAO_VIEN`. `TaiKhoanID` có thể trống và tham chiếu `TAI_KHOAN` khi đã được cấp. API hồ sơ chỉ đọc liên kết này. Xóa bị chặn nếu đã có tài khoản hoặc nếu hồ sơ được tham chiếu bởi `PHAN_CONG_CHU_NHIEM`.
- Seed có `GV-MAU-01` với thông tin liên hệ, `GV-MAU-02` với liên hệ để trống để thử sửa/xóa và `GV-MAU-03` với tài khoản mẫu đã liên kết để thử chặn xóa.

Đã kiểm tra CRUD, mã trùng, dữ liệu sai, Admin/GVCN, Origin và hai trường hợp chặn xóa qua API trên MySQL. Seed chạy lại hai lần, frontend qua lint và build. Chưa thao tác qua trình duyệt. Bước kế tiếp là phân công giáo viên chủ nhiệm.

[Tra cứu chức năng](../README.md) · [Trang chính](../../../README.md)
