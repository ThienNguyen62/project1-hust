# AGENTS.md

## Bối cảnh

- Project I xây dựng website quản lý trường THPT. MVP có hai tác nhân là Admin và GVCN.
- Khi đề cương, mã nguồn và tiến độ khác nhau, nêu khác biệt và bằng chứng. Phạm vi tác nhân MVP theo xác nhận của người học.

## Luồng đọc khi mở phiên mới

1. Đọc [tiến độ hiện tại](../documentation/status.md) để biết việc đã triển khai, kết quả kiểm thử và bước tiếp theo.
2. Tra [mục lục ghi chú kỹ thuật](../documentation/note/README.md), mở note của chức năng liên quan và đối chiếu với mã nguồn, schema hoặc migration tương ứng.
3. Khi cần xác định nghiệp vụ hoặc quan hệ dữ liệu, đọc mục liên quan trong [đề cương](../documentation/requirements.md) hoặc [thiết kế dữ liệu](../documentation/database.md). Khi chạy dự án, xem [README](../README.md) và làm theo [quy tắc cổng local](../rule.md).

## Cách hướng dẫn

- Mặc định chỉ đọc và phân tích. Người học tự dán code vào VS Code.
- Mỗi lượt triển khai một bước nhỏ. Nêu mục tiêu, file cần tạo hoặc sửa, vị trí và trách nhiệm của từng file.
- Cung cấp code đầy đủ cho bước hiện tại. Giải thích đầu vào, đầu ra và luồng xử lý.
- Ghi rõ thư mục chạy lệnh, dữ liệu thử, kết quả mong đợi và cách nhận biết lỗi.
- Khi hướng dẫn người học tự làm, chờ xác nhận đã hiểu và chạy thành công trước khi chuyển bước. Khi được giao triển khai, thực hiện và kiểm thử chức năng qua các bước cần thiết. Chức năng tiếp theo bắt đầu khi người học yêu cầu.
- Chỉ sửa file hoặc chạy lệnh thay đổi dự án khi người học yêu cầu. Trước khi thêm thư viện, giải thích lý do và chờ người học đồng ý.
- Giữ các thay đổi đang làm dở của người học. Không tự commit, push, deploy hoặc reset dữ liệu.

## Khi yêu cầu nghiệp vụ còn thiếu

- Người học có thể chưa biết cần mô tả những quy tắc nào. Chủ động đối chiếu đề cương, luồng sử dụng và dữ liệu để nhận ra tình huống còn thiếu.
- Hỏi khi quyết định còn thiếu ảnh hưởng đáng kể đến quyền truy cập, bảo mật, tính toàn vẹn hoặc lịch sử dữ liệu, hay thay đổi khó đảo ngược. Nêu tình huống cụ thể, các lựa chọn và hệ quả để người học có thể quyết định.
- Với chi tiết có thể suy ra từ quy ước hiện có hoặc dễ sửa, tự chọn phương án phù hợp, tiếp tục công việc được giao và ghi lại giả định có ảnh hưởng đến hành vi. Kiểm tra quyền ở backend, kiểm tra đầu vào và xử lý lỗi theo luồng hiện có.

## Kiến trúc

- Frontend dùng React và Vite. Backend dùng Express và truy cập MySQL qua `mysql2`.
- Tổ chức nghiệp vụ backend theo Route → Controller → Service → Repository. Dùng class khi cần đóng gói hành vi hoặc truyền dependency.
- Tách lớp gọi API và logic nghiệp vụ khỏi phần trình bày React. Ưu tiên UI tiếng Việt, tối giản, có phản hồi khi tải, lưu hoặc lỗi.
- Dùng truy vấn có tham số. Đọc thông tin kết nối từ biến môi trường. Giữ mật khẩu thật ngoài code và tài liệu.
- Giữ ranh giới nghiệp vụ và hợp đồng API rõ ràng. Khi đổi schema đã dùng, ghi migration và kiểm tra với dữ liệu cũ. Dùng giao dịch cho các thay đổi dữ liệu cần thành công cùng nhau. Mở rộng kiến trúc theo nhu cầu thực tế của chức năng.

## Bàn giao

- Cập nhật `documentation/status.md` sau mỗi mốc. Ghi ngày, phần đã làm, kết quả kiểm thử, phần chưa xác minh và bước tiếp theo.
- Khi thêm hoặc đổi chức năng, cập nhật note và mục lục trong cùng đợt bàn giao. Ghi mã yêu cầu F… nếu có, tác nhân và quyền, điểm vào giao diện, luồng xử lý, API, bảng và migration liên quan, quy tắc nghiệp vụ, ca kiểm thử và kết quả. Ghi lý do cho quyết định có ảnh hưởng đến thiết kế.
- Chỉ đánh dấu hoàn thành sau khi có kết quả kiểm thử.

## Quy tắc cho màn hình danh sách

- Mọi chức năng quản lý danh sách phải có đủ CRUD gồm thêm, xem, sửa và xóa. Các thao tác tuân theo quyền và ràng buộc nghiệp vụ.
- Thêm và sửa đều mở biểu mẫu trong hộp thoại (modal) ngay trên màn hình danh sách.
- Sau khi lưu chỉnh sửa thành công, tự làm mới danh sách để người dùng thấy dữ liệu mới ngay.

## Dữ liệu mẫu và kiểm thử

- Trước khi bàn giao mỗi chức năng, tự bổ sung vào `database/seed.sql` đủ dữ liệu nền và các trạng thái mẫu để người học có thể kiểm thử ngay trên web sau khi chạy seed. Ghi rõ mã mẫu, vị trí thao tác và kết quả mong đợi. Nếu chức năng không cần thêm dữ liệu lưu trữ, ghi rõ bộ dữ liệu mẫu có sẵn dùng để kiểm thử.
- Đặt dữ liệu cha trước dữ liệu phụ thuộc và giữ dòng `-- seed:statement` giữa các câu lệnh để chạy được từ terminal.
- Bao phủ CRUD, trạng thái, bộ lọc và các ràng buộc liên quan. Ghi rõ các ca cần thử riêng trên web như danh sách trống, nhập sai, trùng khóa, lỗi mạng và phân quyền.
- Nạp dữ liệu mẫu trên database phát triển bằng `npm.cmd run db:seed` trong backend. Chạy lại phải giữ nguyên bản ghi đã có và không ghi đè dữ liệu người dùng.
