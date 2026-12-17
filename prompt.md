# Giai đoạn 4 – Cải tiến chức năng Quản lý điểm danh

## 1. Mục tiêu

Cải tiến giao diện và luồng nghiệp vụ Quản lý điểm danh dành cho Admin và GVCN.

Giữ nguyên mô hình điểm danh theo ngày và buổi học. Không chuyển sang điểm danh theo tuần.

Ưu tiên tái sử dụng AttendancePage.jsx, AttendancePanel.jsx, ClassSelection.jsx, CSS, API và nghiệp vụ hiện tại.

## 2. Luồng nghiệp vụ Admin

Quản lý điểm danh → Chọn năm học → Chọn ngày → Chọn buổi → Chọn khối → Chọn lớp → Điểm danh → Kiểm tra thống kê → Lưu → Chốt.

Admin được mở khóa buổi điểm danh và xem lịch sử theo nghiệp vụ hiện tại.

## 3. Luồng nghiệp vụ GVCN

Quản lý điểm danh → Chọn ngày → Chọn lớp thuộc phạm vi phân công → Chọn buổi → Điểm danh → Kiểm tra thống kê → Lưu → Chốt theo quyền.

Nếu chỉ có một lớp hợp lệ, tự động chọn lớp.

Không hiển thị các bộ lọc khối hoặc danh sách lớp ngoài phạm vi phụ trách.

GVCN không được mở khóa điểm danh.

## 4. Cải tiến giao diện chọn phạm vi điểm danh

Đối với Admin:

- Giữ bộ lọc năm học và ngày điểm danh.
- Thêm hai nút lựa chọn Buổi sáng và Buổi chiều.
- Thêm ba nút lựa chọn Khối 10, Khối 11, Khối 12.
- Hiển thị danh sách lớp thuộc khối và năm học đang chọn.
- Khi chọn lớp, hiển thị bảng điểm danh ngay trong trang hiện tại, không cần mở modal.
- Sử dụng dữ liệu khối thực tế, không suy đoán từ mã lớp.

Đối với GVCN:

- Đơn giản hóa giao diện chọn ngày, lớp và buổi.
- Chỉ hiển thị lớp thuộc phạm vi phân công hợp lệ.
- Không gọi API dành riêng cho Admin.

Loại bỏ bộ lọc trạng thái phân công chủ nhiệm khỏi trang điểm danh vì không phù hợp với nghiệp vụ mới.

Khi thay đổi năm học, ngày, buổi, khối hoặc lớp, phải đồng bộ lại phạm vi dữ liệu. Không hiển thị nhầm dữ liệu của phạm vi trước.

Cảnh báo nếu người dùng chuyển phạm vi khi có thay đổi chưa lưu.

## 5. Cải tiến bảng điểm danh

Cấu trúc bảng:

STT | Họ và tên | C | K | P

Yêu cầu:

- Mỗi hàng tương ứng với một học sinh.
- Không hiển thị các dòng chữ phụ không cần thiết.
- Ba cột C, K, P sử dụng ô chọn trực tiếp.
- Mỗi học sinh chỉ được chọn một trạng thái tại một thời điểm.
- Chọn trạng thái mới sẽ thay thế trạng thái cũ.
- Hỗ trợ bỏ chọn đối với dữ liệu chưa lưu hoặc khi nghiệp vụ hiện tại cho phép.
- Không tự mặc định học sinh có mặt khi chưa điểm danh.
- Giữ nguyên các trường nghiệp vụ bắt buộc hiện có nếu có.

Màu sắc:

- C – Có mặt: chữ và dấu tick xanh lá, nền xanh lá nhạt khi được chọn.
- K – Vắng không phép: chữ và dấu tick đỏ, nền đỏ nhạt khi được chọn.
- P – Vắng có phép: chữ và dấu tick vàng đậm, nền vàng nhạt khi được chọn.
- Chưa điểm danh: ô trống, màu trung tính.

Thêm chú thích C, K, P ngắn gọn phía trên bảng.

Giữ phong cách giao diện chung của hệ thống. Không thiết kế lại các trang khác.

## 6. Thống kê điểm danh

Hiển thị phía trên bảng:

- Sĩ số.
- Có mặt.
- Vắng không phép.
- Vắng có phép.
- Chưa điểm danh.

Thống kê phải cập nhật ngay khi người dùng chọn hoặc thay đổi trạng thái, kể cả trước khi lưu.

Đảm bảo tổng các nhóm trạng thái bằng sĩ số thuộc phạm vi điểm danh.

## 7. Điểm danh tự động

Thêm nút Điểm danh tự động phía trên bảng để dễ thao tác.

Luồng sử dụng:

1. Giáo viên đánh dấu K hoặc P cho học sinh vắng.
2. Nhấn Điểm danh tự động.
3. Hệ thống điền C cho toàn bộ học sinh chưa được đánh dấu.
4. Giáo viên kiểm tra và nhấn Lưu điểm danh.

Yêu cầu:

- Chỉ tác động đến lớp, ngày và buổi đang chọn.
- Áp dụng cho toàn bộ danh sách học sinh hợp lệ, không chỉ các hàng đang hiển thị.
- Không ghi đè C, K hoặc P đã được chọn.
- Không tự gọi API lưu dữ liệu.
- Không cho thao tác nếu không có quyền ghi hoặc buổi đã chốt.
- Không vượt qua giới hạn ngày của backend.

## 8. Lưu, chốt và phân quyền

Giữ nguyên các nghiệp vụ hiện có:

- Lưu điểm danh.
- Chốt buổi.
- Mở khóa dành cho Admin.
- Xem lịch sử.
- Tải lại dữ liệu.

Giữ nguyên attendance.read, attendance.write, attendance.lock và attendance.history.

Tiếp tục sử dụng canWrite, canLock, canViewHistory và các điều kiện nghiệp vụ từ backend.

Không chỉ kiểm tra quyền ở giao diện. Đảm bảo backend vẫn thực thi phân quyền.

Không thay đổi quy tắc thời gian phân công, phạm vi học sinh, giới hạn ngày hoặc múi giờ hiện tại.

## 9. Cập nhật tài liệu dự án

Sau khi triển khai và kiểm thử, rà soát thư mục docs, README và các tài liệu liên quan đến điểm danh.

Cập nhật tài liệu hiện có thay vì tạo nhiều tài liệu trùng lặp.

Tài liệu cần phản ánh đúng mã nguồn sau cập nhật, bao gồm:

- Mục đích và phạm vi chức năng Quản lý điểm danh.
- Luồng nghiệp vụ Admin.
- Luồng nghiệp vụ GVCN.
- Quy tắc trạng thái C, K, P.
- Quy tắc điểm danh tự động.
- Quy trình lưu, chốt, mở khóa và xem lịch sử.
- Phân quyền và các điều kiện giới hạn thao tác.
- Cấu trúc component và các file liên quan.
- API được sử dụng và luồng dữ liệu frontend – backend – database.
- Hướng dẫn kiểm thử và các giới hạn còn tồn tại.

Nếu chưa có tài liệu phù hợp, tạo docs/attendance.md hoặc sử dụng quy ước đặt tên hiện tại của dự án.

Cập nhật mục lục tài liệu nếu có.

Viết tài liệu bằng tiếng Việt, ngắn gọn, đủ thông tin để thành viên hoặc AI đọc lại và tiếp tục phát triển sau này.

Không ghi thông tin nhạy cảm, mật khẩu hoặc nội dung .env.

## 10. Giới hạn phạm vi

- Không triển khai điểm danh theo tuần.
- Không bổ sung xuất Excel.
- Không bổ sung biểu đồ hoặc thông báo mới.
- Không thay đổi Sidebar và các URL hiện tại.
- Không ảnh hưởng chức năng Phân công chủ nhiệm.
- Ưu tiên giữ nguyên backend và API.
- Không thay đổi database hoặc migration.
- Không cài thêm thư viện nếu không cần thiết.
- Không refactor ngoài phạm vi.
- Không ghi đè thay đổi có sẵn.
- Không tự động commit.

Nếu phát hiện API hiện tại không đáp ứng được nghiệp vụ, báo cáo vấn đề trước khi mở rộng phạm vi.

## 11. Kiểm thử

- Kiểm tra chọn năm học, ngày, buổi, khối và lớp.
- Kiểm tra phạm vi phân công của GVCN.
- Kiểm tra tính loại trừ giữa C, K và P.
- Kiểm tra thống kê tức thời.
- Kiểm tra điểm danh tự động không ghi đè trạng thái.
- Kiểm tra chuyển lớp, ngày hoặc buổi khi có dữ liệu chưa lưu.
- Kiểm tra lưu, chốt, mở khóa và lịch sử.
- Kiểm tra quyền đọc, ghi và chốt.
- Kiểm tra hồi quy trang Phân công chủ nhiệm.
- Chạy build, lint và git diff --check.
- Tận dụng Playwright để kiểm thử tự động.

Không ghi hoặc thay đổi dữ liệu thật để kiểm thử khi chưa được phép.

Phân biệt rõ kiểm thử API mô phỏng và backend thực tế.

## 12. Giới hạn output

Tối đa 200 từ, chỉ báo cáo:

- Đã triển khai những gì.
- File đã sửa hoặc tạo mới.
- Tài liệu docs đã cập nhật.
- Kết quả kiểm thử.
- Luồng kiểm tra thủ công.
- Vấn đề còn tồn tại.

Không in lại mã nguồn, nội dung tài liệu, diff hoặc giải thích dài.

Tiến hành triển khai toàn bộ giai đoạn 4 trong một lần. Dừng sau khi hoàn thành.