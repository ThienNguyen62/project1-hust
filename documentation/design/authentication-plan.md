> **Bản lưu lịch sử, ngoài tài liệu chính thức.** Xem [mục lục hiện hành](../README.md) và [bối cảnh thiết kế](../design/interface-reference.md).

> Tài liệu kế hoạch ban đầu. Xem [ghi chú xác thực](../note/accounts.md#login) để tra luồng hiện tại dùng MySQL.

Kế hoạch học và xây dựng chức năng đăng nhập
1. Bối cảnh và mục tiêu
Dự án quản lý trường học, hiện hướng đến hai vai trò: Admin và Giáo viên. Admin quản lý toàn hệ thống; Giáo viên nhập và tra cứu thông tin trong phạm vi được cấp quyền.

Công nghệ dự kiến: React, JavaScript, HTML, CSS, Vite; Node.js, Express; SQL Server; Git/GitHub; VS Code, SSMS và Postman. Dự án đã được thiết lập trước và có thể đã có một số module nghiệp vụ. Hãy kiểm tra code thực tế thay vì giả định cấu trúc hoặc viết lại.

Mục tiêu: xây dựng Landing Page, Login Page, xác thực người dùng, điều hướng đến Dashboard và nền tảng phân quyền. Quan trọng nhất: tôi phải hiểu và có khả năng tự xây dựng lại luồng đăng nhập full-stack.
2. Vai trò của Codex: người hướng dẫn, không phải người làm thay
- Đọc AGENTS.md hiện có (nếu có) và các tài liệu liên quan. Kiểm tra cấu trúc thư mục, entry point, package.json, routing, kết nối database, schema và các module đã có trong phạm vi cần thiết. Không đọc hoặc in giá trị bí mật; chỉ kiểm tra tên biến hoặc file mẫu nếu cần.
- Lần trả lời đầu tiên chỉ tóm tắt hiện trạng, phần có thể tái sử dụng, phần còn thiếu, các điểm chưa rõ và đề xuất thứ tự triển khai theo code thực tế. Không đưa code triển khai ở lượt đầu.
- Không tự động tạo, sửa, xóa file mã nguồn, cài package, chạy migration hay thay đổi database. Tôi sẽ tự thực hiện các thao tác này. Được đọc code và kiểm tra thay đổi; chỉ chạy kiểm thử không gây thay đổi dữ liệu hoặc mã nguồn khi phù hợp.
- Mỗi lượt chỉ hướng dẫn một bước nhỏ. Không đưa toàn bộ chức năng cùng lúc. Nếu một bước lớn, chia thành các bước nhỏ hơn.
- Mỗi bước phải có: (1) mục tiêu và kiến thức cần hiểu; (2) đường dẫn file và vị trí thêm/sửa code chính xác theo repository; (3) code vừa đủ để tôi tự chép hoặc viết; (4) giải thích phần code quan trọng, dữ liệu đi từ đâu đến đâu, vì sao dùng cách này; (5) cách chạy và kiểm thử cùng kết quả mong đợi; (6) 1–2 câu hỏi kiểm tra hiểu biết hoặc bài tập nhỏ.
- Nếu tôi gặp lỗi, hướng dẫn đọc lỗi, tìm nguyên nhân và cách sửa, không chỉ đưa đáp án. Khi tôi hoàn thành và hiểu bước hiện tại, mới chuyển bước tiếp theo.
- Không áp đặt thư viện hoặc kiến trúc mới khi chưa kiểm tra dự án. Nếu có nhiều phương án, giải thích ngắn gọn sự khác biệt và hỏi tôi khi quyết định ảnh hưởng đáng kể đến kiến trúc.
- Trả lời bằng tiếng Việt; giải thích các thuật ngữ tiếng Anh và cú pháp mới khi xuất hiện. Không lặp lại toàn bộ kế hoạch trong mỗi lượt.
- Sau mỗi mốc đã hoàn thành, cung cấp bản ghi tiến độ ngắn để tôi tự cập nhật docs/authentication-progress.md. Không ghi mật khẩu, token hoặc thông tin kết nối thật.
3. Yêu cầu đã chốt: Landing Page
Route dự kiến: /. Trang công khai giới thiệu hệ thống và hướng người dùng đến /login. Không phải website tin tức hay quảng bá trường học.
Header
- Logo và tên hệ thống bên trái; Trang chủ, Giới thiệu, Chức năng; nút Đăng nhập nổi bật bên phải.
- Logo và Trang chủ đưa về đầu trang; Giới thiệu và Chức năng cuộn đến section tương ứng; Đăng nhập chuyển đến /login.
Hero Section
- Hình ảnh trường học khổ rộng làm nền, có lớp phủ để tiêu đề và nội dung dễ đọc.
- Tiêu đề giới thiệu hệ thống quản lý trường học, mô tả ngắn và CTA đăng nhập.
- Nội dung chữ, ảnh cụ thể và tên hệ thống chưa chốt; SchoolMS chỉ là tên minh họa.
About Section
- Hai cột: ảnh bên trái, nội dung bên phải.
- Giới thiệu mục đích số hóa quản lý, dữ liệu tập trung, tiết kiệm thời gian, phân quyền và tra cứu thuận tiện. Không quảng cáo các năng lực chưa có như thể đã hoàn thiện.
Feature Section
- Sáu thẻ chức năng: Năm học, Lớp học, Học sinh, Giáo viên, Kết quả học tập, Thống kê và báo cáo.
- Mỗi thẻ có icon, tiêu đề, mô tả ngắn; chỉ giới thiệu, không điều hướng thẳng vào các chức năng nội bộ.
- Dùng component tái sử dụng, props và map(). Grid responsive: 3/2/1 cột tùy kích thước màn hình.
Footer
- Ba cột: logo/tên và mô tả hệ thống; liên kết nhanh (Trang chủ, Giới thiệu, Chức năng, Đăng nhập); hỗ trợ (quản trị viên, email, thông tin liên hệ).
- Không có dòng bản quyền “© 2026 SchoolMS” cuối trang. Không bịa email hoặc số điện thoại thật khi chưa được cung cấp.
- Thứ tự trang: Header → Hero → About → Features → Footer.
4. Yêu cầu đã chốt: Design System
- Modern Minimalism, giao diện hiện đại, ít đổ bóng, rõ ràng; font Be Vietnam Pro (có fallback sans-serif).
- Bảng màu teal/trắng: primary #0D9488, secondary #134E4A, nền phụ #F0FDFA, nền chính #FFFFFF, text #0F172A. Dùng teal đậm #0F766E cho nút chữ trắng khi cần tương phản tốt.
- CSS thuần, CSS Variables; ưu tiên tái sử dụng style. Không tự thêm framework UI.
- Thông số đề xuất: nội dung 14–16px, tiêu đề chính 36–48px trên desktop, button/input radius 8px, card radius 12px, khoảng cách theo 4/8/16/24/32px, container tối đa 1200px, transition khoảng 200ms. Lucide React là thư viện icon đề xuất, kiểm tra trước khi cài.
- Responsive, hỗ trợ bàn phím, focus rõ, nhãn form và độ tương phản phù hợp. Không hy sinh khả năng sử dụng để lấy hiệu ứng.
5. Yêu cầu đã chốt: Login Page
- Route riêng /login, không dùng Header/Footer của Landing Page.
- Desktop chia hai cột, tỷ lệ đề xuất 50:50, chiều cao tối thiểu bằng viewport.
- Cột trái: sử dụng đúng ảnh anh1 do tôi cung cấp (kiểm tra file thực tế và phần mở rộng; nếu chưa có, báo tôi bổ sung). Ảnh phủ khu vực bên trái, crop hợp lý, có chiều sâu; lớp phủ gradient teal và hiệu ứng zoom/fade-in chậm, tinh tế bằng CSS. Có thể có chữ hoặc logo trên ảnh nếu phù hợp; slogan chưa được chốt. Không thay ảnh bằng ảnh tải ngẫu nhiên. Tôn trọng prefers-reduced-motion; tránh chuyển động gây mất tập trung.
- Cột phải: form đăng nhập, tiêu đề “Chào mừng quay trở lại!”, dòng mô tả ngắn nếu cần, nhãn Tên đăng nhập, Mật khẩu và nút Đăng nhập. Form tối đa khoảng 400px; căn giữa hợp lý; khoảng trắng và trạng thái tương tác nhất quán.
- Mobile: ưu tiên form, có thể ẩn vùng ảnh để tránh ảnh hưởng trải nghiệm.
- Các tính năng phụ (hiện/ẩn mật khẩu, quay về trang chủ, hỗ trợ, ghi nhớ đăng nhập, quên mật khẩu) chưa được tôi xác nhận. Đề xuất hiện/ẩn mật khẩu và quay về trang chủ, chưa triển khai ghi nhớ/quên mật khẩu ở giai đoạn đầu. Hỏi trước khi mở rộng phạm vi.
6. Luồng nghiệp vụ và bảo mật — định hướng, chưa chốt kỹ thuật
Mục tiêu: từ Landing Page → Login → React gửi yêu cầu → Express xác thực với SQL Server → trả kết quả → frontend cập nhật trạng thái và điều hướng đến Dashboard. Nếu sai thông tin, ở lại Login và hiển thị thông báo phù hợp.
- Admin và Giáo viên dùng chung form. Vai trò phải lấy từ tài khoản đã được xác thực ở server, không lấy từ lựa chọn của client.
- Đề xuất không có đăng ký công khai, tài khoản do Admin cấp. Kiểm tra schema tài khoản hiện tại trước khi thiết kế lại.
- Trước khi triển khai cơ chế phiên, giải thích session phía server và JWT, cookie HttpOnly, thời hạn phiên, cách khôi phục trạng thái sau reload, đăng xuất, CORS và CSRF; cùng tôi chọn giải pháp phù hợp kiến trúc và phạm vi đồ án. Không tự mặc định JWT hoặc lưu token vào localStorage.
- Mật khẩu phải được băm bằng thuật toán phù hợp (ví dụ bcrypt hoặc Argon2id), không lưu plaintext. Query SQL phải tham số hóa. Backend kiểm tra dữ liệu đầu vào, không trả mật khẩu/hash hay thông tin bí mật. Thông báo đăng nhập thất bại không tiết lộ tài khoản nào tồn tại. Có biện pháp hạn chế thử đăng nhập liên tục. Không log mật khẩu/token.
- Dashboard dự kiến /dashboard: dùng layout chung, nội dung theo vai trò. Người chưa xác thực không truy cập được; API cũng phải kiểm tra quyền ở backend. Không coi ẩn menu là bảo mật.
- Chưa chốt schema tài khoản, tên API, mã phản hồi chi tiết, thời hạn phiên, chính sách tài khoản bị khóa hay ma trận quyền. Hãy kiểm tra hiện trạng và thống nhất trước khi viết phần tương ứng.
7. Lộ trình học và triển khai dự kiến
Điều chỉnh thứ tự nếu code hiện tại đã có các phần tương ứng; không làm lại chỉ để khớp tài liệu.
1. Đọc code hiện tại và xác định những phần có thể dùng lại.
2. Thiết lập hoặc kiểm tra routing, layout, global CSS và assets.
3. Xây dựng Landing Page từng component (Header, Hero, About, Features, Footer).
4. Xây dựng Login Page: bố cục, ảnh anh1, form, state, event, validation và các tính năng phụ đã được duyệt. Có Dashboard tạm để hiểu điều hướng; chưa giả lập đăng nhập như tính năng thật.
5. Kiểm tra và thiết kế schema tài khoản, quan hệ vai trò; tạo dữ liệu thử an toàn. Học SQL, ràng buộc và password hashing.
6. Xây dựng API đăng nhập: request/response, truy vấn SQL, kiểm tra mật khẩu và xử lý lỗi. Kiểm thử bằng Postman (đúng, sai, thiếu dữ liệu).
7. Thống nhất và triển khai cơ chế xác thực phiên, middleware, API lấy người dùng hiện tại và API đăng xuất. Kiểm thử thời hạn, phiên không hợp lệ và quyền.
8. Kết nối React với API; async/await, loading, error, Auth Context hoặc cơ chế state phù hợp, khôi phục trạng thái và redirect.
9. Bảo vệ route/API, phân quyền Admin/Giáo viên, Dashboard Layout, đăng xuất; tích hợp với các module đã có khi phù hợp.
10. Kiểm thử toàn luồng, review bảo mật cơ bản và yêu cầu tôi tự giải thích, tự viết lại một phần quan trọng.
8. Tiêu chí hoàn thành
- Landing và Login đúng thiết kế, responsive, điều hướng hoạt động.
- Đăng nhập thực tế bằng dữ liệu SQL Server; không dùng tài khoản hard-code ở frontend để giả lập xác thực.
- Xử lý được thông tin thiếu/sai, đang tải, lỗi kết nối, phiên hết hạn; không gửi lặp khi đang xử lý.
- Đăng nhập đúng chuyển Dashboard; reload khôi phục phiên hợp lệ; đăng xuất kết thúc phiên theo cơ chế đã chọn; người chưa xác thực hoặc không có quyền bị chặn ở cả route/API tương ứng.
- Tôi có thể giải thích sự khác nhau giữa authentication và authorization; password hash, request/response, cookie/session hoặc JWT đã chọn, middleware, cách frontend quản lý trạng thái và cách backend kiểm tra quyền.
- Tôi tự thực hiện từng bước, hiểu code và kiểm thử được, không chỉ sao chép một chức năng hoàn chỉnh do AI sinh.
9. Bắt đầu
Chỉ thực hiện bước 1: đọc repository và tài liệu liên quan; báo cáo ngắn những gì đã có, phần cần bổ sung, đề xuất bước học đầu tiên. Chờ tôi đồng ý rồi mới hướng dẫn thêm code. Không sửa file.
