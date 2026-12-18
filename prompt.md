# F2.1 – Hoàn thiện chức năng Quản lý năm học

## 1. Mục tiêu

Trau chuốt chức năng Quản lý năm học cho Version 1.0, bao gồm nghiệp vụ, giao diện, tài liệu và kiểm thử.

Chỉ đọc mã nguồn và các file liên quan trực tiếp. Không quét toàn bộ repository.

## 2. Cập nhật nghiệp vụ

### 2.1. Thêm và chỉnh sửa năm học

- Mã năm học gồm hai năm liên tiếp, dạng YYYY-YYYY.
- Ngày bắt đầu phải thuộc năm thứ nhất, ngày kết thúc thuộc năm thứ hai.
- Ngày kết thúc phải sau ngày bắt đầu.
- Không cho phép trùng mã năm học.
- Cho phép các năm học chồng lấn thời gian nhưng phải hiển thị cảnh báo trước khi xác nhận lưu.
- Giữ nguyên quy tắc chỉnh sửa hiện tại đối với năm học đã có lớp hoặc học kỳ.
- Kiểm tra validation ở cả frontend và backend.

### 2.2. Năm học hiện hành

- Chỉ năm học đang diễn ra mới được đặt hiện hành.
- Tại một thời điểm có tối đa một năm học hiện hành.
- Tự động xác định và chuyển năm hiện hành theo ngày, sử dụng múi giờ Việt Nam.
- Nếu nhiều năm học cùng đang diễn ra, ưu tiên giữ năm hiện hành cũ nếu vẫn hợp lệ.
- Nếu năm hiện hành cũ không còn hợp lệ, ưu tiên năm đang diễn ra có ngày bắt đầu gần nhất; sử dụng tiêu chí phụ ổn định nếu trùng ngày bắt đầu.
- Nếu không có năm nào đang diễn ra, hệ thống không có năm hiện hành nhưng vẫn cho phép tra cứu dữ liệu cũ.
- Backend kiểm tra khi đăng nhập hoặc tải dữ liệu năm học, không cần xây dựng scheduler riêng.
- Thao tác chuyển năm phải đảm bảo transaction, tính nhất quán và không ghi nhật ký trùng khi không có thay đổi.

### 2.3. Quản lý học kỳ

- Mặc định tự động tạo hai học kỳ khi thêm năm học.
- Cho phép chỉnh sửa ngày học kỳ theo quy tắc nghiệp vụ hiện có.
- Khoảng thời gian học kỳ phải nằm trong năm học.
- Hai học kỳ không được chồng lấn.
- Không làm mất hoặc sai lệch dữ liệu liên quan khi chỉnh sửa.

### 2.4. Xóa năm học

- Chỉ cho phép xóa vĩnh viễn khi năm học không hiện hành và chưa có dữ liệu nghiệp vụ phụ thuộc.
- Kiểm tra đầy đủ ràng buộc trước khi xóa.
- Hiển thị lý do cụ thể nếu không thể xóa.
- Giữ nguyên cơ chế xử lý học kỳ phụ thuộc nếu phù hợp với ràng buộc hiện tại.

### 2.5. Nhật ký thao tác

Bổ sung nhật ký cho:

- Thêm năm học.
- Sửa năm học.
- Xóa năm học.
- Chuyển năm hiện hành thủ công.
- Chuyển năm hiện hành tự động.

Phân biệt thao tác do người dùng và hệ thống thực hiện. Tận dụng cơ chế audit log hiện có.

## 3. Liên kết với các chức năng khác

Kiểm tra các phụ thuộc trực tiếp của năm học với:

- Quản lý học kỳ.
- Quản lý lớp học.
- Quản lý học sinh và xếp lớp.
- Phân công chủ nhiệm.
- Quản lý điểm danh.
- Báo cáo chuyên cần.
- Dashboard.
- Nhập Excel.

Khi chuyển năm hiện hành:

- Không xóa, di chuyển hoặc thay đổi dữ liệu lịch sử.
- Cập nhật phạm vi dữ liệu mặc định tại các chức năng đang sử dụng năm hiện hành.
- Xử lý an toàn trường hợp không có năm hiện hành.
- Cho phép tra cứu và xuất báo cáo năm học cũ, giữ nguyên các giới hạn chỉnh sửa nghiệp vụ hiện có.
- Hỗ trợ sao chép cấu trúc lớp từ năm trước khi Admin chủ động yêu cầu, không sao chép học sinh, GVCN hoặc điểm danh.
- Xếp lớp học sinh năm mới vẫn thực hiện thủ công.

Không refactor các chức năng liên quan ngoài phạm vi cần thiết.

## 4. Cải tiến giao diện

Giữ nguyên phong cách thiết kế hiện tại.

- Giữ bốn thẻ thống kê.
- Thêm STT vào bảng.
- Phân biệt rõ năm hiện hành và trạng thái thời gian.
- Bổ sung bộ lọc năm hiện hành.
- Tự sinh mã năm học.
- Đề xuất ngày bắt đầu và kết thúc phù hợp.
- Vô hiệu hóa các trường không được phép chỉnh sửa, kèm giải thích.
- Hiển thị cảnh báo chồng lấn năm học.
- Hiển thị các thao tác phù hợp với trạng thái và quyền.
- Cải thiện thông báo xác nhận xóa và chuyển năm hiện hành.
- Xử lý trạng thái loading, empty và error.
- Loại bỏ lời gọi retryLoad() trùng lặp.
- Đồng bộ trạng thái thời gian khi cần thiết.

## 5. Tài liệu nghiệp vụ

Trước khi sửa code, tạo hoặc cập nhật tài liệu nghiệp vụ Quản lý năm học trong documentation/design/.

Nội dung:

- Mục đích và phạm vi.
- Danh sách chức năng con.
- Luồng nghiệp vụ chính và ngoại lệ.
- Quy tắc nghiệp vụ.
- Validation.
- Chuyển đổi trạng thái.
- Phân quyền.
- Quan hệ dữ liệu và chức năng phụ thuộc.
- Các quyết định nghiệp vụ đã thống nhất.

Đánh mã quy tắc theo dạng SY-BR-001.

Ưu tiên bảng biểu, sơ đồ Mermaid và nội dung ngắn gọn.

## 6. Xây dựng bộ Test Case

Tạo hoặc cập nhật documentation/testing/test-cases/school-years.md trước khi triển khai.

Bao phủ các nhóm:

1. Hiển thị, tìm kiếm, lọc, phân trang.
2. Thêm năm học.
3. Chỉnh sửa năm học.
4. Xóa năm học.
5. Validation và giá trị biên.
6. Năm học chồng lấn.
7. Trạng thái thời gian.
8. Đặt năm hiện hành thủ công.
9. Chuyển năm hiện hành tự động.
10. Không có năm hiện hành.
11. Nhiều năm cùng đang diễn ra.
12. Khởi tạo và chỉnh sửa học kỳ.
13. Phân quyền Admin/GVCN.
14. Nhật ký thao tác.
15. Toàn vẹn dữ liệu.
16. Kiểm thử liên chức năng.
17. Thao tác đồng thời và xử lý lỗi.

Mỗi Test Case có:

- ID dạng SY-TC-001.
- Mã quy tắc nghiệp vụ liên quan.
- Tên trường hợp kiểm thử.
- Điều kiện tiên quyết.
- Dữ liệu đầu vào.
- Các bước thực hiện.
- Kết quả mong đợi.
- Mức độ ưu tiên P0–P3.
- Trạng thái kiểm thử.

Không giới hạn số lượng Test Case một cách tùy ý. Ưu tiên bao phủ nghiệp vụ và các trường hợp rủi ro cao, tránh trùng lặp.

## 7. Triển khai và kiểm thử

Sau khi hoàn thành tài liệu nghiệp vụ và Test Case:

- Cập nhật frontend và backend.
- Tận dụng cấu trúc testing hiện có.
- Viết Unit Test cho logic ngày tháng và xác định năm hiện hành.
- Viết Integration Test cho API, phân quyền, transaction và ràng buộc dữ liệu.
- Viết Playwright E2E Test cho các luồng người dùng quan trọng.
- Lưu mã nguồn kiểm thử trong tests/.
- Kiểm thử hồi quy các chức năng phụ thuộc.
- Kiểm tra build, lint và git diff --check.

Chỉ thực hiện kiểm thử ghi dữ liệu trên database kiểm thử độc lập. Nếu chưa có môi trường phù hợp, đánh dấu BLOCKED cho các trường hợp chưa thể chạy.

Phân biệt rõ kết quả kiểm thử với API mock và backend/MySQL thực tế.

## 8. Cập nhật kết quả

Cập nhật:

- Tài liệu nghiệp vụ Quản lý năm học.
- Bộ Test Case.
- documentation/testing/test-results/.
- Test matrix.
- Danh sách lỗi nếu có.
- documentation/status.md.
- Các README liên quan nếu cần.

Không đánh dấu PASS cho Test Case chưa thực thi.

## 9. Giới hạn phạm vi

- Chỉ tập trung F2.1 – Quản lý năm học.
- Không thay đổi schema nếu chưa được phê duyệt.
- Không reset database phát triển.
- Không sửa các chức năng không liên quan.
- Không tạo tài liệu trùng lặp.
- Nếu phát hiện quy tắc nghiệp vụ mâu thuẫn hoặc cần thay đổi lớn, báo cáo trước khi thực hiện.
- Không tự động commit.

## 10. Output

Tối đa 200 từ, báo cáo:

- Các nội dung đã cải tiến.
- Các file đã tạo hoặc sửa.
- Tài liệu đã cập nhật.
- Tổng số Test Case.
- Số lượng PASS, FAIL, BLOCKED, NOT RUN.
- Kết quả build và kiểm thử hồi quy.
- Các thao tác cần kiểm tra thủ công.
- Vấn đề còn tồn tại.

Không in toàn bộ mã nguồn, diff hoặc nội dung tài liệu trong chat.