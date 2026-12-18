# Project I · Quy tắc làm việc chung

Áp dụng cho toàn bộ website quản lý trường THPT. MVP có hai tác nhân đã thống nhất là Admin và giáo viên chủ nhiệm (GVCN). File này là nguồn quy tắc chung. AGENTS.md cấp dưới chỉ bổ sung hướng dẫn đặc thù của thư mục, tránh sao chép quy tắc chung.

## Bắt đầu một phiên làm việc

1. Đọc [tiến độ](documentation/status.md) và [mục lục tài liệu](documentation/README.md). Phân biệt mốc lịch sử, hành vi đã triển khai và phần chưa nghiệm thu.
2. Mở hồ sơ chức năng liên quan. Nếu chưa có hồ sơ, tra [ghi chú theo module](documentation/note/README.md). Chỉ đọc phần cần thiết trong yêu cầu, mã nguồn, [thiết kế dữ liệu](documentation/database.md), schema, migration và kiểm thử.
3. Khi chạy dự án, xem [README](README.md) và [hướng dẫn khởi chạy](documentation/start.md). Giữ cổng frontend 5173 và backend 3000. Tìm nguyên nhân khi cổng bận.

## Phạm vi và cách hướng dẫn

- Mặc định chỉ đọc và phân tích. Nếu người dùng chỉ yêu cầu khảo sát, tư vấn hoặc lập kế hoạch, dừng ở sản phẩm được yêu cầu. Chỉ sửa file hoặc chạy lệnh thay đổi dự án trong phạm vi được giao. Không tự mở rộng sang chức năng khác.
- Khi hướng dẫn người học tự làm trong VS Code, chia thành từng bước nhỏ. Nêu mục tiêu, đường dẫn, vị trí và trách nhiệm của từng file. Cung cấp mã đầy đủ cho bước hiện tại, giải thích đầu vào, đầu ra và luồng xử lý. Chờ người học xác nhận đã hiểu và chạy thành công trước khi chuyển bước.
- Khi được giao triển khai, chủ động hoàn thành và kiểm thử trong phạm vi đó. Ghi rõ thư mục chạy lệnh, dữ liệu thử, kết quả mong đợi và cách nhận biết lỗi.
- Trước khi thêm thư viện, giải thích lý do và chờ người dùng đồng ý. Giữ nguyên công việc đang dở của người dùng. Không tự commit, push, deploy hoặc reset dữ liệu.

## Quy trình phát triển chức năng

Thực hiện các bước thuộc phạm vi được giao. Quy trình này không tự cấp quyền triển khai, sửa tài liệu, nạp dữ liệu hoặc nghiệm thu.

1. **Khảo sát hiện trạng.** Đối chiếu yêu cầu, hành vi, dữ liệu và kết quả kiểm thử liên quan.
2. **Thống nhất yêu cầu và quy tắc nghiệp vụ.** Làm rõ tác nhân, điều kiện, ngoại lệ và ảnh hưởng đến dữ liệu.
3. **Lập kế hoạch.** Xác định phạm vi, phụ thuộc, rủi ro và tiêu chí chấp nhận.
4. **Đặc tả nghiệp vụ và thiết kế Test Case.** Gắn từng ca với quy tắc có mã ổn định trước khi viết mã chức năng.
5. **Triển khai.** Tuân thủ kiến trúc và những quyết định đã thống nhất.
6. **Kiểm thử và sửa lỗi.** Đối chiếu thực tế với kỳ vọng, kiểm tra lại sau khi sửa.
7. **Kiểm thử hồi quy.** Kiểm tra chức năng đang sửa và các luồng phụ thuộc bị ảnh hưởng.
8. **Cập nhật và chuẩn hóa tài liệu.** Đồng bộ hồ sơ, kết quả, liên kết và mục lục.
9. **Nghiệm thu chức năng.** Đối chiếu tiêu chí hoàn thành và ghi rõ phần đã được xác nhận, phần còn chờ.

## Xử lý thiếu sót và mâu thuẫn

- Nghiệp vụ đã thống nhất mô tả hành vi mong muốn. Mã nguồn là căn cứ xác minh hành vi đã triển khai. Test Case kiểm chứng sự nhất quán giữa hai bên. Phân biệt suy luận từ mã với kết quả chạy thực tế.
- Khi yêu cầu, quy tắc, mã, kiểm thử hoặc tiến độ không khớp, báo cáo điểm khác biệt, bằng chứng, tác động và hướng xử lý. Không tự đổi nghiệp vụ hoặc sửa kết quả mong đợi để hợp thức hóa hành vi sai. Ghi nhận quyết định đã thống nhất và cập nhật các phần liên quan trong phạm vi cho phép.
- Chủ động nhận diện ngoại lệ còn thiếu. Hỏi trước khi quyết định ảnh hưởng đáng kể đến quyền, bảo mật, tính toàn vẹn, lịch sử dữ liệu hoặc thay đổi khó đảo ngược. Trình bày tình huống, lựa chọn và hệ quả. Tiếp tục các phần độc lập.
- Với chi tiết dễ sửa và suy ra được từ quy ước, chọn phương án phù hợp và ghi rõ giả định có ảnh hưởng đến hành vi. Kiểm tra quyền tại backend, xác thực đầu vào và xử lý lỗi theo luồng hiện có.

## Quản lý tài liệu lâu dài

### Đối tượng và nguồn chính thống

| Đối tượng | Tài liệu phải giúp họ |
|---|---|
| Người dùng | Hiểu mục đích, điều kiện, cách thao tác, lưu ý nghiệp vụ và cách xử lý lỗi. |
| AI và lập trình viên | Truy từ nghiệp vụ đến kiến trúc, phân quyền, API, database, ràng buộc và mã nguồn. |
| Người viết báo cáo | Có căn cứ cho phân tích, đặc tả, thiết kế và kiểm thử, kèm ví dụ và bằng chứng. |

Duy trì một nguồn chính thống cho mỗi nội dung (Single Source of Truth). Mục lục trỏ tới hồ sơ chức năng. Tài liệu kiến trúc chung, ghi chú kỹ thuật, ma trận và tiến độ liên kết tới nội dung gốc thay vì chép lại. Khi chuyển tài liệu, hợp nhất thông tin hữu ích, giữ mã quy tắc, mã ca thử và kết quả lịch sử, cập nhật nơi tham chiếu rồi mới loại bỏ bản lỗi thời trong phạm vi được phép.

### Hồ sơ theo chức năng

Dùng thư mục `documentation/features/<mã>-<tên>/` theo [mẫu F2.1 – Quản lý năm học](documentation/features/F2.1-school-years/README.md). Mỗi chức năng hoàn thiện cần đủ sáu nhóm sau. Chức năng đơn giản có thể gộp file nếu vẫn có tiêu đề và mục lục giúp cả ba đối tượng tìm được nội dung.

| File mẫu | Nội dung cần duy trì |
|---|---|
| README.md | Mục đích, phạm vi, tác nhân, quyền, chức năng con, Use Case, phụ thuộc và mục lục. |
| business-rules.md | Quy tắc có mã định danh, luồng chính, validation, trạng thái, ngoại lệ, quyết định nghiệp vụ và ảnh hưởng dữ liệu. |
| user-guide.md | Điểm vào giao diện, điều kiện, từng thao tác, trường dữ liệu, ví dụ, kết quả và cách khắc phục lỗi. |
| technical-design.md | Kiến trúc, luồng xử lý, API, quyền, bảng và quan hệ, giao dịch, migration nếu có, lý do thiết kế và liên kết mã nguồn. |
| test-cases.md | ID, mã quy tắc, tên ca, tiền đề, dữ liệu, bước thực hiện, kết quả mong đợi, ưu tiên và trạng thái. |
| test-results.md | Thời điểm, phiên bản, môi trường, lệnh chạy, mã ca, kết quả thực tế, lỗi, giới hạn và phần chưa nghiệm thu. |

### Trình bày và bảo trì

- Viết tiếng Việt rõ ràng, thuật ngữ nhất quán. Tổ chức tiêu đề phân cấp, bảng gọn, ví dụ và Mermaid khi hữu ích. Kiểm tra khả năng đọc sau khi render Markdown trên GitHub hoặc VS Code.
- Dùng liên kết tương đối giữa tài liệu và mã nguồn. Kiểm tra cả liên kết đến, liên kết đi, neo tiêu đề và sơ đồ sau thay đổi. Tránh đường dẫn phụ thuộc máy cá nhân và sao chép toàn bộ mã nguồn.
- Không lưu prompt, hội thoại, kế hoạch lỗi thời, mật khẩu, token hoặc dữ liệu nhạy cảm trong tài liệu chính thức. Dùng dữ liệu giả lập trong ví dụ và bằng chứng kiểm thử.
- Phân biệt yêu cầu, phần đã triển khai, phần đã kiểm chứng và đề xuất. Không mô tả chức năng chưa triển khai như đã hoàn thành.
- Sau mỗi mốc phát triển có thay đổi, thêm mục có ngày ở đầu [status.md](documentation/status.md), giữ lịch sử. Ghi phần đã làm, kết quả, giới hạn và bước tiếp theo. Nếu nhiệm vụ giới hạn file, tôn trọng giới hạn và báo các cập nhật còn thiếu.

## Kiến trúc

- Frontend dùng React và Vite. Backend dùng Express và truy cập MySQL qua `mysql2`.
- Tổ chức nghiệp vụ backend theo Route → Controller → Service → Repository. Dùng class khi cần đóng gói hành vi hoặc truyền dependency.
- Tách lớp gọi API và logic nghiệp vụ khỏi phần trình bày React. Ưu tiên UI tiếng Việt, tối giản, có phản hồi khi tải, lưu hoặc lỗi.
- Dùng truy vấn có tham số. Đọc thông tin kết nối từ biến môi trường. Giữ mật khẩu thật ngoài code và tài liệu.
- Giữ ranh giới nghiệp vụ và hợp đồng API rõ ràng. Khi đổi schema đã dùng, ghi migration và kiểm tra với dữ liệu cũ. Dùng giao dịch cho các thay đổi dữ liệu cần thành công cùng nhau. Mở rộng kiến trúc theo nhu cầu thực tế của chức năng.

## Quy tắc cho màn hình danh sách

- Màn hình quản lý danh sách hỗ trợ CRUD gồm thêm, xem, sửa và xóa theo nghiệp vụ đã thống nhất. Nếu có ngoại lệ về phạm vi, làm rõ trước khi bổ sung thao tác. Các thao tác tuân theo quyền và ràng buộc nghiệp vụ.
- Thêm và sửa đều mở biểu mẫu trong hộp thoại (modal) ngay trên màn hình danh sách.
- Sau khi lưu chỉnh sửa thành công, tự làm mới danh sách để người dùng thấy dữ liệu mới ngay.

## Dữ liệu mẫu và kiểm thử

- Khi triển khai chức năng, tận dụng dữ liệu mẫu hiện có. Nếu thiếu và được phép cập nhật seed, bổ sung vào `database/seed.sql` đủ dữ liệu nền và trạng thái mẫu để người học có thể kiểm thử ngay trên web sau khi chạy seed. Ghi rõ mã mẫu, vị trí thao tác và kết quả mong đợi. Nếu chức năng không cần thêm dữ liệu lưu trữ, ghi rõ bộ dữ liệu mẫu có sẵn dùng để kiểm thử.
- Đặt dữ liệu cha trước dữ liệu phụ thuộc và giữ dòng `-- seed:statement` giữa các câu lệnh để chạy được từ terminal.
- Bao phủ CRUD, trạng thái, bộ lọc và các ràng buộc liên quan. Ghi rõ các ca cần thử riêng trên web như danh sách trống, nhập sai, trùng khóa, lỗi mạng và phân quyền.
- Chỉ khi được giao nạp dữ liệu mẫu trên database phát triển, chạy lệnh `npm.cmd run db:seed` trong backend. Chạy lại phải giữ nguyên bản ghi đã có và không ghi đè dữ liệu người dùng.
- Chỉ chạy kiểm thử ghi dữ liệu trên database thử độc lập đã xác minh. Phân biệt Unit, Integration, E2E và thủ công. Nêu rõ API mô phỏng hay backend và MySQL thật, kể cả khi nhiều tầng cùng kiểm tra một ca.
- Chỉ ghi PASS khi đã thực thi và đạt kỳ vọng. Dùng FAIL nếu sai, BLOCKED khi thiếu điều kiện và NOT RUN nếu chưa chạy. Ghi nguyên nhân và không suy diễn nghiệm thu từ build, lint hay API mô phỏng.

## Điều kiện hoàn thành (Definition of Done)

Chỉ đánh dấu chức năng hoàn thành khi đáp ứng tất cả điều kiện sau.

- [ ] Đáp ứng nghiệp vụ và tiêu chí nghiệm thu đã thống nhất.
- [ ] Đã thực hiện các kiểm thử cần thiết và hồi quy liên quan.
- [ ] Ghi trung thực kết quả, lỗi, hạn chế và phạm vi nghiệm thu.
- [ ] Hồ sơ chức năng đồng bộ với mã nguồn và phục vụ đủ ba đối tượng.
- [ ] Tài liệu cũ đã được hợp nhất hoặc loại bỏ khi hết giá trị.
- [ ] Đã cập nhật README gốc, mục lục tài liệu, ghi chú liên quan, [ma trận kiểm thử](documentation/testing/test-matrix.md) và tiến độ khi bị ảnh hưởng.
- [ ] Không phát sinh liên kết hỏng do thay đổi. Markdown và sơ đồ đã được kiểm tra.

Nếu còn thiếu điều kiện, báo chính xác mốc đã đạt và phần còn thiếu, chẳng hạn đã triển khai nhưng đang chờ nghiệm thu.
