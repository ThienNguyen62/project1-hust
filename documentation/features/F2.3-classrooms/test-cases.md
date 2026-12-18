# F2.3 Thiết kế kiểm thử

Mỗi nhóm kiểm tra cả trường hợp hợp lệ và bị từ chối. Ưu tiên cao cho toàn bộ ca. Dùng Admin trên MySQL tạm trừ khi ca chỉ định vai trò khác. Trình duyệt dùng API mô phỏng. Xem [trạng thái theo mã và dữ liệu thử](test-results.md).

| ID | Quy tắc | Dữ liệu và thao tác | Kỳ vọng |
|---|---|---|---|
| CL-TC-01 | 01 | Khách, GVCN, Admin gọi đọc, ghi, xuất | Chỉ Admin được phép |
| CL-TC-02 | 02,04 | Mã tự do, rỗng, quá dài và khối 9/10/11/12/13 | Nhận dữ liệu hợp lệ, trả 400 khi rỗng, quá dài hoặc sai khối |
| CL-TC-03 | 03 | Tạo và sửa mã hoặc tên khác hoa thường trong cùng năm | 409, khác năm được phép |
| CL-TC-04 | 05 | Thêm, sửa, xóa trong năm đã kết thúc | 409, đọc được |
| CL-TC-05 | 06 | Gửi yearId khác khi sửa | Từ chối |
| CL-TC-06 | 07 | Đổi khối lớp trống và lớp có lịch sử | Khóa nếu từng xếp lớp hoặc điểm danh |
| CL-TC-07 | 08 | Xóa lớp có từng loại phụ thuộc | 409 với lý do |
| CL-TC-08 | 09 | Thêm, sửa, xóa thành công hoặc thất bại | Nhật ký đúng người và ảnh trước/sau, rollback khi lỗi |
| CL-TC-09 | 10 | Ngày đầu, cuối hiệu lực và ngày ngoài năm | Sĩ số, GVCN đúng và ngày hợp lệ |
| CL-TC-10 | 11,12 | Lọc, tìm, chuyển trang | Thống kê cố định theo năm, STT liên tục |
| CL-TC-11 | 13 | Trang 2, lọc chưa phân công, mở modal 15 học sinh, sang trang 2, tìm tên và đóng bằng nút hoặc Esc | STT 11, đúng ngày, giữ lọc và trang lớp |
| CL-TC-12 | 14 | Xuất khi có nhiều trang | Đủ dòng phù hợp và các cột |
| CL-TC-13 | 15 | Không có năm hiện hành, chuyển năm, sao chép | Theo F2.1, giữ lịch sử |
| CL-TC-14 | 01–15 | Chạy bộ F2.1 và các kiểm thử liên quan | Không hồi quy |
| CL-TC-15 | 02,07,08 | Mở Sửa lớp Locked, đổi tên rồi thêm và xóa lớp Free | Khối 11 giữ nguyên, chỉ xóa được Free, bảng tự cập nhật |
| CL-TC-16 | 11–13 | Admin mở danh sách ở 1440, 768 và 390 px | Nút bằng nhau căn phải, lọc đúng thứ tự, bảng không có năm, modal cuộn trong khung |
