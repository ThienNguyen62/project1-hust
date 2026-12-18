# Chuẩn hóa tài liệu dự án – Chốt F2.1

Đã hoàn thành chức năng F2.1 – Quản lý năm học, bao gồm bản cập nhật F2.1.1. Chốt chức năng tại đây và chuẩn hóa tài liệu dự án.

## 1. Mục tiêu

Xây dựng documentation chính thống, dễ đọc sau khi render Markdown, phục vụ:

- Người dùng tìm hiểu và sử dụng hệ thống.
- AI và lập trình viên đọc hiểu nghiệp vụ, kiến trúc và mã nguồn.
- Tham khảo để viết báo cáo phân tích, thiết kế và kiểm thử hệ thống.

Tài liệu phải phản ánh chức năng thực tế đã triển khai, không phải kế hoạch dự kiến.

## 2. Rà soát tài liệu

- Khảo sát cấu trúc documentation hiện tại.
- Đối chiếu tài liệu F2.1 với mã nguồn mới nhất.
- Xác định tài liệu lỗi thời, trùng lặp, mâu thuẫn hoặc không còn giá trị.
- Hợp nhất nội dung hữu ích trước khi xóa tài liệu cũ.
- Không làm mất quy tắc nghiệp vụ, kết quả kiểm thử hoặc thông tin còn giá trị.
- Không xóa tài liệu của chức năng khác chỉ vì chưa được cập nhật.

## 3. Tối ưu cấu trúc thư mục

Được phép tổ chức lại documentation theo các nhóm:

- overview/: Tổng quan, yêu cầu và danh sách chức năng.
- features/: Tài liệu chi tiết theo từng chức năng.
- architecture/: Kiến trúc, database, API và phân quyền.
- setup/: Hướng dẫn cài đặt và vận hành.
- development/: Quy ước và hướng dẫn phát triển.
- testing/: Chiến lược và ma trận kiểm thử toàn hệ thống.
- status.md: Tiến độ và trạng thái các chức năng.
- README.md: Trang chủ và mục lục tài liệu.

Có thể điều chỉnh cấu trúc trên nếu phù hợp hơn với repository thực tế. Không tạo thư mục hoặc file rỗng không cần thiết.

## 4. Hoàn thiện tài liệu F2.1

Tập trung tài liệu tại documentation/features/F2.1-school-years/ gồm:

### README.md

- Tổng quan và mục đích.
- Phạm vi chức năng.
- Tác nhân và quyền hạn.
- Danh sách chức năng con.
- Sơ đồ Use Case.
- Mối liên hệ với các chức năng khác.
- Liên kết đến các tài liệu chi tiết.

### business-rules.md

- Luồng nghiệp vụ chính và ngoại lệ.
- Quy tắc nghiệp vụ có mã định danh.
- Validation.
- Quy tắc thêm, sửa, xóa.
- Quản lý học kỳ.
- Trạng thái và năm hiện hành.
- Tự động chuyển năm hiện hành.
- Sao chép cấu trúc lớp.
- Ràng buộc và ảnh hưởng dữ liệu.
- Nhật ký thao tác.

Phản ánh đầy đủ các thay đổi mới nhất của F2.1.1.

### user-guide.md

- Hướng dẫn sử dụng theo từng thao tác.
- Giải thích các trường dữ liệu.
- Điều kiện thực hiện thao tác.
- Ví dụ thực tế.
- Các thông báo lỗi thường gặp và cách xử lý.

Viết bằng ngôn ngữ dễ hiểu, hạn chế thuật ngữ kỹ thuật.

### technical-design.md

- Kiến trúc xử lý chức năng.
- API và phân quyền.
- Bảng dữ liệu và quan hệ liên quan.
- Luồng xử lý frontend – backend – database.
- Transaction và ràng buộc dữ liệu.
- Danh sách file mã nguồn quan trọng, có liên kết tương đối.
- Các chức năng phụ thuộc.

### test-cases.md

- Giữ đầy đủ bộ Test Case hiện tại.
- Đồng bộ với quy tắc nghiệp vụ mới nhất.
- Giữ mã định danh để truy xuất.
- Loại bỏ trường hợp trùng lặp hoặc không còn áp dụng, ghi rõ lý do nếu cần.

### test-results.md

- Tổng hợp kết quả kiểm thử thực tế.
- Phân biệt Unit, Integration, E2E và Manual Test.
- Phân biệt API mock và MySQL thực tế.
- Ghi rõ các trường hợp chưa kiểm thử hoặc chưa nghiệm thu.
- Không tự tạo kết quả PASS.

## 5. Quy chuẩn trình bày

- Sử dụng tiếng Việt, thuật ngữ kỹ thuật nhất quán.
- Markdown chuẩn, heading phân cấp rõ ràng.
- Ưu tiên bảng biểu, Mermaid và ví dụ minh họa khi hữu ích.
- Nội dung dễ đọc trên GitHub và VS Code Markdown Preview.
- Không sử dụng đường dẫn tuyệt đối phụ thuộc máy cá nhân.
- Không sao chép toàn bộ mã nguồn vào tài liệu.
- Không lặp lại cùng một quy tắc nghiệp vụ ở nhiều file; sử dụng liên kết tham chiếu.
- Phân biệt rõ chức năng đã triển khai, hạn chế hiện tại và đề xuất tương lai.
- Không lưu prompt, nội dung hội thoại hoặc kế hoạch đã hết giá trị trong tài liệu chính thức.
- Không đưa thông tin bí mật hoặc dữ liệu nhạy cảm vào tài liệu.

## 6. Dọn dẹp và đồng bộ

- Xóa tài liệu cũ sau khi xác nhận nội dung cần thiết đã được hợp nhất.
- Cập nhật toàn bộ liên kết bị ảnh hưởng do đổi tên hoặc di chuyển file.
- Cập nhật README gốc và README của documentation.
- Cập nhật test matrix và status.md.
- Kiểm tra liên kết Markdown và sơ đồ Mermaid.
- Đảm bảo AI có thể tìm đến tài liệu cần thiết từ documentation/README.md.
- Sử dụng cấu trúc tài liệu F2.1 làm mẫu cho các chức năng tiếp theo.

## 7. Giới hạn phạm vi

- Chỉ thay đổi tài liệu và cấu trúc tài liệu.
- Không sửa mã nguồn frontend, backend, database hoặc mã kiểm thử.
- Không mở rộng nghiệp vụ F2.1.
- Chưa viết lại chi tiết các chức năng khác.
- Không tự commit.

## 8. Output

Báo cáo tối đa 200 từ, kèm cây thư mục documentation sau khi chuẩn hóa:

- Các tài liệu đã tạo, cập nhật, di chuyển và xóa.
- Lý do thay đổi cấu trúc.
- Nội dung đã hợp nhất.
- Kết quả kiểm tra liên kết.
- Trạng thái cuối cùng của F2.1.
- Những vấn đề còn tồn tại.

Không in toàn bộ nội dung tài liệu hoặc diff trong chat