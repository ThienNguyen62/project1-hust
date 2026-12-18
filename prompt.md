# Hoàn thiện chức năng Quản lý lớp học

Tuân thủ AGENTS.md. Tham khảo F2.1 – Quản lý năm học làm mẫu về quy trình triển khai, giao diện, kiểm thử và tài liệu. Chỉ đọc các file liên quan trực tiếp.

## 1. Nghiệp vụ

- Mã lớp tự do; mã và tên lớp không trùng trong cùng năm học, không phân biệt hoa thường.
- Khối lớp chỉ gồm 10, 11, 12.
- Cho phép sửa mã, tên, khối nếu năm học chưa kết thúc và không vi phạm ràng buộc dữ liệu phụ thuộc.
- Không cho phép đổi năm học của lớp đã tạo.
- Năm học đã kết thúc: chỉ xem, tìm kiếm, lọc và xuất Excel.
- Chỉ xóa lớp khi chưa có dữ liệu nghiệp vụ phụ thuộc và năm học chưa kết thúc.
- Ghi nhật ký CRUD; thông báo rõ lý do khi thao tác bị từ chối.
- Tái sử dụng cơ chế sao chép lớp của F2.1.
- Chưa bổ sung giới hạn sĩ số hoặc xóa mềm.

## 2. Giao diện

- Đồng nhất giao diện với Quản lý năm học.
- Giữ bốn thẻ thống kê, tính theo năm học được chọn, độc lập với các bộ lọc khác.
- Giữ tìm kiếm, phân trang và bộ lọc năm học, khối, ngày xem.
- Bổ sung STT liên tục qua các trang và bộ lọc GVCN, gồm cả lớp chưa có GVCN.
- Khóa thao tác không hợp lệ và giải thích lý do.
- Xử lý đầy đủ loading, empty state và lỗi.

## 3. Trang chi tiết lớp

Bổ sung trang chi tiết riêng, sử dụng cơ chế điều hướng hiện tại:

- Thông tin lớp, năm học, khối, sĩ số, GVCN.
- Danh sách học sinh theo ngày hiệu lực, có tìm kiếm và phân trang nếu cần.
- Quay lại danh sách và giữ nguyên bộ lọc.

Chỉ phục vụ tra cứu, không triển khai trùng nghiệp vụ của các chức năng khác.

## 4. Xuất Excel

- Xuất toàn bộ danh sách lớp phù hợp bộ lọc, không giới hạn trang.
- Gồm STT, mã lớp, tên lớp, khối, năm học, sĩ số và GVCN.
- Sĩ số và GVCN tương ứng với ngày đang xem.
- Tái sử dụng cơ chế xuất Excel hiện có và kiểm tra quyền tại backend.

## 5. Tích hợp

- Đồng bộ quy tắc năm hiện hành và lựa chọn năm học với F2.1.
- Ngày xem phải thuộc phạm vi năm học.
- Đảm bảo tương thích với sao chép cấu trúc lớp, xếp lớp, phân công chủ nhiệm và điểm danh.
- Không tự động thay đổi dữ liệu phụ thuộc hoặc dữ liệu lịch sử.

## 6. Kiểm thử

Thực hiện tương tự F2.1:

- Đặc tả quy tắc nghiệp vụ và thiết kế Test Case trước khi triển khai.
- Tạo và lưu bộ Unit, Integration và E2E Test riêng trong tests/.
- Tái sử dụng cấu hình, fixtures, helpers và MySQL kiểm thử độc lập hiện có.
- Bao phủ toàn bộ yêu cầu trên, bao gồm validation, phân quyền, ngoại lệ và toàn vẹn dữ liệu.
- Chạy bộ kiểm thử mới, hồi quy F2.1 và các chức năng bị ảnh hưởng.
- Kiểm tra build, lint và git diff --check.
- Ghi nhận kết quả thực tế; phân biệt mock và MySQL thực tế.

## 7. Tài liệu

Tuân thủ AGENTS.md, lấy bộ tài liệu F2.1 làm mẫu.

Hoàn thiện đặc tả chức năng, nghiệp vụ, hướng dẫn sử dụng, thiết kế kỹ thuật, Test Case và kết quả kiểm thử. Đảm bảo phục vụ ba đối tượng: người dùng, AI/lập trình viên và người viết báo cáo.

Cập nhật tài liệu tổng quan liên quan; hợp nhất hoặc loại bỏ tài liệu lỗi thời sau khi bảo toàn thông tin hữu ích.

## 8. Giới hạn

- Không mở rộng ngoài phạm vi yêu cầu.
- Không refactor không cần thiết.
- Không thay đổi schema khi chưa được phê duyệt.
- Không reset database phát triển.
- Không tự commit.

## 9. Output

Báo cáo tối đa 200 từ: nội dung hoàn thành, file thay đổi, số quy tắc nghiệp vụ, Test Case, kết quả kiểm thử, build/lint, tài liệu cập nhật và vấn đề cần nghiệm thu thủ công.

Không in code hoặc diff.