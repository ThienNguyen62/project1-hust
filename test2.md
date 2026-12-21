## 2.5 Các yêu cầu phi chức năng

Phiên bản 1.0 phục vụ nghiệp vụ quản lý học sinh và điểm danh trong phạm vi một trường THPT. Trong môi trường triển khai hiện tại, giao diện web, máy chủ ứng dụng và cơ sở dữ liệu MySQL cùng chạy trên một máy tính. Các yêu cầu dưới đây tập trung vào việc xử lý đúng dữ liệu, kiểm soát quyền truy cập và duy trì hoạt động của các nghiệp vụ trên môi trường cục bộ.

### 2.5.1 Hiệu năng và giới hạn xử lý

Hệ thống cần hỗ trợ người dùng tìm kiếm, lọc và xem từng phần dữ liệu khi làm việc với danh sách dài. Danh sách học sinh và nhật ký thao tác được phân trang với 10 bản ghi mỗi trang. Khi điểm danh, hệ thống phải giữ các lựa chọn chưa lưu khi người dùng chuyển trang trong cùng một buổi và tính số lượng theo từng trạng thái trên toàn bộ danh sách.

Để giới hạn khối lượng dữ liệu xử lý trong mỗi lần nhập, hệ thống chỉ tiếp nhận tệp Excel định dạng `.xlsx` có một trang tính, dung lượng tối đa 2 MB và không quá 500 dòng dữ liệu ngoài dòng tiêu đề. Khi tệp vượt giới hạn, hệ thống phải thông báo lỗi và không ghi dữ liệu.

Phiên bản hiện tại chưa có kết quả đo thời gian phản hồi hoặc kiểm thử tải đồng thời. Vì vậy, báo cáo chưa xác lập ngưỡng thời gian phản hồi và số người dùng đồng thời tối thiểu. Khi đánh giá hiệu năng, cần ghi nhận cấu hình máy, quy mô dữ liệu và số phiên hoạt động. Thời gian phản hồi được tính từ lúc người dùng gửi yêu cầu đến khi giao diện hiển thị kết quả, đo riêng cho đăng nhập, tìm kiếm học sinh, tra cứu lớp và lưu điểm danh.

### 2.5.2 Bảo mật và kiểm soát truy cập

Mỗi người dùng phải đăng nhập bằng tài khoản riêng. Hệ thống lưu mật khẩu dưới dạng mã băm sử dụng thuật toán scrypt với giá trị salt ngẫu nhiên riêng cho mỗi lần đặt mật khẩu. Hệ thống không ghi mật khẩu vào nhật ký thao tác.

Phiên đăng nhập có thời hạn 8 giờ. Khi người dùng đăng xuất, hệ thống thu hồi phiên hiện tại. Khi tài khoản bị khóa hoặc mật khẩu được thay đổi hay đặt lại, hệ thống thu hồi toàn bộ phiên của tài khoản đó. Máy chủ giới hạn mỗi địa chỉ IP ở 10 yêu cầu đăng nhập có dữ liệu đầu vào hợp lệ trong 15 phút. Giới hạn này tính cả các lần đăng nhập thành công.

Máy chủ phải kiểm tra phiên, vai trò và quyền hạn trên từng yêu cầu truy cập dữ liệu được bảo vệ. Quản trị viên (Admin) quản lý nghiệp vụ toàn trường. Giáo viên chủ nhiệm (GVCN) chỉ được truy cập dữ liệu lớp theo quyền được cấp và thời gian phân công. Khi ghi hoặc chốt điểm danh, GVCN phải phụ trách cùng lớp vào cả ngày học và ngày thực hiện thao tác. Các giới hạn này vẫn áp dụng khi người dùng truy cập trực tiếp bằng đường dẫn hoặc gửi yêu cầu đến API.

### 2.5.3 Tính chính xác và toàn vẹn dữ liệu

Hệ thống phải kiểm tra các trường bắt buộc, định dạng, tính duy nhất của mã định danh và quan hệ giữa các bản ghi. Tại một thời điểm, một học sinh chỉ được xếp vào một lớp và một lớp chỉ có một GVCN chính. Khi chuyển lớp hoặc thay đổi GVCN, hệ thống phải lưu lại từng giai đoạn để có thể xác định đúng danh sách học sinh và người phụ trách tại ngày tra cứu.

Các thao tác gồm nhiều bước ghi có quan hệ phụ thuộc, như chuyển lớp, thay GVCN và nhập hồ sơ từ Excel, phải được thực hiện trong cùng một giao dịch. Nếu một bước ghi thất bại, hệ thống phải hoàn tác các thay đổi của giao dịch đó.

Khi lưu điểm danh, hệ thống phải kiểm tra lại danh sách học sinh và kết quả đã lưu. Nếu một người khác đã sửa kết quả sang giá trị khác với nội dung đang gửi, hệ thống phải từ chối lần ghi có xung đột và yêu cầu tải lại dữ liệu. Buổi đã chốt chỉ được sửa sau khi Admin mở khóa. Báo cáo chuyên cần chỉ tổng hợp các buổi đã chốt.

### 2.5.4 Giao diện và tính dễ sử dụng

Giao diện sử dụng tiếng Việt, nhóm các chức năng theo nghiệp vụ và hiển thị thao tác phù hợp với quyền của người dùng. Các biểu mẫu cần chỉ rõ thông tin không hợp lệ để người dùng có thể sửa và gửi lại. Khi nhập Excel, kết quả kiểm tra phải cho biết dòng bị lỗi và nguyên nhân để người dùng đối chiếu với tệp gốc.

Hệ thống phải yêu cầu xác nhận trước khi xóa hồ sơ, chốt hoặc mở khóa buổi điểm danh. Nếu người dùng sắp rời buổi điểm danh khi còn thay đổi chưa lưu, hệ thống cần cảnh báo và cho phép quay lại để lưu. Giao diện phải giúp người dùng phân biệt dữ liệu đang nhập, kết quả đã lưu và buổi đã chốt.

### 2.5.5 Độ tin cậy và khả năng phục hồi

Khi cơ sở dữ liệu còn nguyên vẹn, người dùng có quyền phải tra cứu lại được dữ liệu đã lưu sau khi đăng xuất hoặc khởi động lại ứng dụng. Khi không nhận được xác nhận lưu thành công từ máy chủ, giao diện phải thông báo tình trạng xử lý để người dùng kiểm tra lại kết quả trước khi gửi lại.

Hệ thống cần có quy trình sao lưu và phục hồi MySQL. Người quản trị cơ sở dữ liệu lưu bản sao ở vị trí hạn chế quyền truy cập, phục hồi thử vào một cơ sở dữ liệu riêng, đối chiếu dữ liệu và thu hồi các phiên đăng nhập cũ trước khi đưa bản phục hồi vào sử dụng. Đây là quy trình vận hành bên ngoài giao diện web. Phạm vi dữ liệu có thể khôi phục phụ thuộc vào thời điểm tạo bản sao lưu.

### 2.5.6 Khả năng truy vết

Hệ thống phải ghi nhận các thao tác quan trọng như thay đổi quyền, xếp lớp, chuyển lớp, thay GVCN, lưu kết quả điểm danh, chốt và mở khóa buổi. Nhật ký cần cho biết tài khoản thực hiện, thời điểm, hành động, đối tượng liên quan và giá trị trước, sau khi thay đổi nếu có.

Chỉ Admin được tra cứu nhật ký toàn hệ thống. GVCN có quyền xem lịch sử điểm danh được tra cứu các thay đổi của từng buổi trong phạm vi phân công. Khi cần đối chiếu một kết quả đã sửa, người có quyền phải xác định được học sinh, buổi học, người sửa và nội dung thay đổi.

### 2.5.7 Khả năng bảo trì và mở rộng

Hệ thống cần phân tách giao diện React, máy chủ Express và cơ sở dữ liệu MySQL. Giao diện trao đổi dữ liệu với máy chủ qua REST API. Mã nguồn phía máy chủ được tổ chức theo từng nghiệp vụ, tách trách nhiệm tiếp nhận yêu cầu, xử lý quy tắc nghiệp vụ và truy cập dữ liệu.

Khi thay đổi quy tắc dùng chung, các luồng liên quan phải áp dụng nhất quán. Ví dụ, kiểm tra mã học sinh phải cho cùng kết quả khi thêm hồ sơ trên biểu mẫu và khi nhập từ Excel. Những thay đổi ảnh hưởng đến cấu trúc dữ liệu, cách cài đặt hoặc vận hành cần được cập nhật trong tài liệu dự án.

### 2.5.8 Khả năng kiểm thử

Hệ thống cần cho phép kiểm thử riêng các quy tắc nghiệp vụ, kiểm thử tích hợp với MySQL và kiểm thử toàn bộ luồng thao tác trên trình duyệt. Các ca có thao tác ghi hoặc phục hồi dữ liệu phải sử dụng cơ sở dữ liệu thử nghiệm riêng để tránh ảnh hưởng đến dữ liệu đang sử dụng.

Mỗi kịch bản kiểm thử cần xác định dữ liệu đầu vào, vai trò, thao tác và kết quả mong đợi. Các nghiệp vụ liên quan đến thời gian phải có trường hợp kiểm tra tại ngày bắt đầu và ngày kết thúc hiệu lực. Các nghiệp vụ có phân quyền phải được kiểm tra cả trên giao diện và tại API. Kết quả kiểm thử dùng API mô phỏng cần được ghi riêng với kết quả chạy qua máy chủ và MySQL thực tế.

### Phạm vi kiểm chứng của phiên bản 1.0

| Nội dung | Kết quả đã ghi nhận trong đợt nghiệm thu ngày 19/12/2026 |
|---|---|
| Môi trường | Chạy cục bộ trên Windows với Chrome, React/Vite, Express và MySQL 8. Chưa kiểm tra cài đặt trên máy sạch. |
| Kiểm thử tự động | 24 ca kiểm thử đơn vị, 5 bộ tích hợp MySQL và 31 ca trên Chrome dùng API mô phỏng hoặc chặn mạng. |
| Nghiệm thu trên hệ thống thực | 3 ca Chrome kết nối Express và MySQL thật. Các luồng được đối chiếu gồm phân quyền, điểm danh, thay đổi phân công và báo cáo. |
| Phục hồi dữ liệu | Giá trị kiểm tra của 14 bảng khớp với bản gốc trước khi thu hồi phiên. Kết quả và ghi chú điểm danh còn nguyên. Sau khi thu hồi, không còn phiên hoạt động. |
| Hiệu năng | Chưa có phép đo xác nhận thời gian phản hồi tối đa 2 giây hoặc khả năng phục vụ 20 người dùng đồng thời. |

**Tài liệu đối chiếu** gồm [hướng dẫn vận hành](documentation/start.md), [kiến trúc](documentation/architecture.md), [xác thực và phân quyền](documentation/features/F1-accounts.md), [quản lý học sinh](documentation/features/F3-students.md), [phân công chủ nhiệm](documentation/features/F4.2-homeroom.md), [điểm danh](documentation/features/F5-attendance.md), [nhật ký, Excel và sao lưu](documentation/features/F7-utilities.md), [kết quả nghiệm thu](documentation/testing/test-matrix.md), [tiến độ phiên bản 1.0](documentation/status.md) và [kế hoạch kiểm thử tải](documentation/roadmap.md).
