# Tiến độ Project I

## 19/12/2026 · Release Notes V1.0

**Đã hoàn thành và nghiệm thu phạm vi MVP.** Bản bàn giao chờ hợp nhất vào `main`, gắn thẻ `v1.0.0` và đẩy lên GitHub.

- **Admin** quản lý tài khoản, phân quyền, năm học, học kỳ, lớp, học sinh, giáo viên, xếp lớp, chuyển lớp và phân công chủ nhiệm. Dashboard tổng hợp sĩ số, chuyên cần và công việc cần xử lý.
- **Điểm danh và báo cáo** theo phạm vi phân công. Hỗ trợ lưu thủ công, bảo vệ thay đổi chưa lưu, chặn ghi ngày tương lai, chốt buổi, mở khóa bởi Admin, tra cứu lịch sử, báo cáo và Excel. Có nhật ký thao tác và quy trình sao lưu, phục hồi.
- **Nghiệm thu đã ghi nhận** gồm 24 ca unit, 5 bộ tích hợp MySQL độc lập, 31 ca Chrome mô phỏng API hoặc chặn mạng và 3 ca Chrome nối Express, MySQL thật. Luồng Admin/GVCN và phục hồi 14 bảng đã đạt. Xem [ma trận và bằng chứng](testing/test-matrix.md) để biết phạm vi từng đợt. Không chạy lại khi đóng gói.
- **Giới hạn** chưa kiểm thử tải và chưa cài đặt trên máy sạch. Theo dõi tại [backlog sau V1.0](roadmap.md). Xem [cài đặt, vận hành và demo](start.md).

## 19/12/2026 · Chuẩn bị V1.0, FINAL-03 đến FINAL-05

- Nghiệm thu luồng Admin/GVCN và phục hồi MySQL độc lập. Đã sửa BUG-04, chốt DEC-02 và DEC-03. [Kết quả và giới hạn](testing/test-matrix.md) phân biệt kiểm thử thực với mô phỏng.
- Đồng bộ hồ sơ, liên kết, [hướng dẫn chạy và demo](start.md), [sao lưu](features/F7-utilities.md) và [backlog](roadmap.md). Chưa kiểm tra cài mới trên máy sạch hay thử tải. Chưa phát hành hoặc gắn thẻ phiên bản.

## 19/12/2026 · Hồi quy liên chức năng

Bổ sung 10 ca HTTP trên MySQL độc lập và 4 ca unit. [Ma trận và kết quả](testing/test-matrix.md) ghi phạm vi đã chạy và giới hạn nghiệm thu.

## 19/12/2026 · Mã giáo viên, BUG-02 và BUG-03

- Giới hạn mã GV000–GV999 trên biểu mẫu, dịch vụ và nhập Excel. Tách bộ lọc GVCN khỏi trạng thái chưa phân công. Kiểm tra lại tập năm giao khi lưu.
- [Hồi quy](testing/regression.md) đạt 20 ca unit, 2 bộ tích hợp lớp và năm học trên MySQL độc lập, 18 ca Chrome với API mô phỏng. Build frontend đạt. Chưa nghiệm thu trình duyệt nối MySQL thật.

## 19/12/2026 · BR-01 giới hạn điểm danh tương lai

Cho phép xem, chặn nhập, lưu và chốt sau hôm nay theo giờ Việt Nam. MySQL phát triển không có buổi tương lai. [Kiểm thử](testing/regression.md#br-01) HTTP với MySQL tạm và 30/30 bài Chrome đạt. Còn nghiệm thu giao diện nối backend thật.

## 19/12/2026 · Cột ghi chú điểm danh

Đã chuyển [ghi chú](features/F5-attendance.md) sang cột sau họ tên. Lint và 9/9 [bài Playwright](../tests/e2e/attendance.spec.js) đạt với API mô phỏng, gồm kiểm tra ở 1440, 768 và 390 px. Còn kiểm tra lưu trên web nối backend thật.

## 19/12/2026 · FIX-01 bảo vệ nháp điểm danh

Đã chặn rời trang trong lúc lưu và hỏi trước khi bỏ thay đổi. [Kiểm thử](testing/regression.md#fix-01) đạt 8/8 bài FIX-01 và 19/19 bài hồi quy trên Chrome. Còn nghiệm thu với backend và MySQL thử thật.

## 19/12/2026 · Điều hướng F6

Đã chuyển [Báo cáo chuyên cần](features/F6-reports.md) sang **Học sinh**, ngay sau Quản lý điểm danh. Giữ nguyên đường dẫn, quyền và xử lý báo cáo. Chưa nghiệm thu trên trình duyệt.

## 19/12/2026 · Nâng cấp Dashboard Admin

Đã cập nhật [Dashboard](features/dashboard.md) với bố cục Bento Grid, hiệu ứng kính mờ và 5 biểu đồ. API bổ sung số học sinh thuộc lớp theo ngày và xu hướng chuyên cần 30 ngày. Lint và build đạt. Đã kiểm tra giao diện trên Chrome với API mô phỏng và đối chiếu riêng số liệu học sinh trên MySQL thật. Còn nghiệm thu trên web nối backend và MySQL thật.

## 19/12/2026 · Khảo sát phụ thuộc và tinh gọn tài liệu

Đã giảm từ 68 xuống 26 file. [Mục lục](README.md) dẫn đến 10 hồ sơ chức năng, [bản đồ phụ thuộc và 10 luồng nghiệp vụ](dependencies.md), [bằng chứng kiểm thử](testing/README.md) và [công việc còn lại](roadmap.md).

- **Đã đối chiếu** đủ 61 mã quy tắc nghiệp vụ và 106 mã ca kiểm thử. Cả 4 sơ đồ Mermaid mới hiển thị được. Đã sửa mô tả khóa chính của bảng `CHI_TIET_DIEM_DANH` theo schema hiện có.
- **Chưa nghiệm thu** trên web nối Express và MySQL thật. Đợt tổ chức tài liệu không thay đổi mã nguồn hay database và không chạy lại kiểm thử ứng dụng. 22 kịch bản CROSS trong [ma trận hồi quy](testing/regression.md) vẫn ở trạng thái NOT RUN.
- **Tiếp theo** rà soát liên kết lịch sử trong tiến độ và [báo cáo khảo sát](overview.md), thống nhất các quyết định còn mở và bổ sung ca tái hiện cho BUG-01 đến BUG-03 trước khi sửa.

## 18/12/2026 · Hồ sơ năm chức năng

Đã đối chiếu mã nguồn và cập nhật [mục lục](README.md) cho lớp, học sinh, giáo viên, phân công và điểm danh. Giữ nguyên hai file kiểm thử F2.3. Tám file kiểm thử mới để trống. Đợt này chỉ cập nhật tài liệu, chưa chạy kiểm thử hoặc nghiệm thu. Khi tiếp tục, đối chiếu các bằng chứng đã lưu trong ghi chú module.

## 18/12/2026 · F3.1 Lọc trạng thái

[Bảng và Excel](features/F3-students.md) lọc theo trạng thái hiện tại. HS-TC-04 đạt trên Chrome mô phỏng API và MySQL tạm. Chưa nghiệm thu web nối backend thật.

## 18/12/2026 · F3.1 Trạng thái và xuất Excel

[Bảng học sinh](features/F3-students.md) cuộn ngang riêng, hiển thị trạng thái theo ngày hiện tại và xuất đủ kết quả lọc. HS-TC-01–03 đạt qua MySQL tạm và Chrome mô phỏng API. Build và lint đạt. Còn kiểm tra tải tệp qua web nối backend thật sau chuyển lớp.


## 18/12/2026 · F3.1 Số thứ tự học sinh

[Danh sách học sinh](features/F3-students.md) dùng cột STT của bảng chung. Kiểm tra trang hai từ 11 và kết quả tìm kiếm từ 1.

## 18/12/2026 · Căn hàng nút F2.3

Đã bỏ khoảng cách trên khác nhau giữa hai nút. [CL-TC-16](testing/F2.3-classrooms.md) đạt trên Chrome mô phỏng API. Còn chờ kiểm tra thiết bị thật.

## 18/12/2026 · Giao diện lớp học

Đã căn phải nhóm nút, sắp lại bộ lọc, bỏ cột năm và chuyển chi tiết vào [hộp thoại](features/F2.3-classrooms.md) giữ bộ lọc và trang lớp. [Hồi quy](testing/F2.3-classrooms.md) đạt sau sửa Esc. Chờ kiểm tra thiết bị thật nối backend thử.


## 18/12/2026 · F2.3 Quản lý lớp học

[Hồ sơ](features/F2.3-classrooms.md) và [kết quả](testing/F2.3-classrooms.md). Đã bổ sung kiểm tra lịch sử, khóa theo năm, nhật ký, lọc GVCN, chi tiết theo ngày và Excel. Unit, MySQL tạm, Chrome mô phỏng API và hồi quy F2.1 đạt. Tiếp theo nghiệm thu trên web nối backend thử thật, gồm thiết bị nhỏ và tải tệp.


## 18/12/2026 · Dữ liệu mẫu 2025–2026

Trong backend, chạy `npm.cmd run db:seed -- --year-2025` khi năm 2025–2026 chưa có lớp và đã có GV001–GV015. Lệnh bỏ qua năm đã có lớp. Đã kiểm tra trên MySQL local và chạy lại không thêm dữ liệu. Chưa kiểm tra trên web.

Chọn năm 2025–2026 trong Quản lý lớp để xem 15 lớp, mỗi lớp 5 học sinh (HS-2025-0001 đến HS-2025-0075). Điểm danh lớp 10A1 buổi sáng 15/10/2025 hoặc 16/03/2026 đã chốt với 3 có mặt, 1 vắng có phép và 1 vắng không phép.

## 18/12/2026 · Chốt F2.1 và F2.1.1

Đã triển khai và kiểm thử tự động. [Hồ sơ F2.1](features/F2.1-school-years.md) là nguồn tra cứu hiện hành, gồm cả bốn trạng thái thời gian. [Kết quả](testing/F2.1-school-years.md) ghi nhận 86/86 ca đạt. Nghiệm thu thủ công trên trình duyệt kết nối backend thật còn mở. Đợt chuẩn hóa chỉ kiểm tra tài liệu. Các mục bên dưới phản ánh từng thời điểm.

## Cập nhật 18/12/2026 · Trạng thái năm học

- Năm tương lai gần nhất hiển thị “Sắp diễn ra”, các năm xa hơn hiển thị “Chưa diễn ra”. Đồng bộ bảng, năm thẻ thống kê, bộ lọc và form. Lint, build và 15/15 bài Playwright F2.1 với API mô phỏng đạt.

## Cập nhật 18/12/2026 · F2.1.1 Chỉnh sửa năm học

- [Quy tắc](features/F2.1-school-years.md) SY-BR-008, 017 và 018. Trường khóa theo trạng thái gốc. Khi đổi lịch, kiểm tra học kỳ, xếp lớp, phân công, điểm danh và đồng bộ năm hiện hành trước khi ghi ảnh sau chỉnh sửa. Không tự đổi dữ liệu liên quan.
- [Ma trận](testing/test-matrix.md) và [kết quả](testing/F2.1-school-years.md) đạt 86/86 ca, tăng 18 ca. Unit 7/7, tích hợp HTTP với MySQL tạm đạt, Chrome 16/16 bài gồm smoke test. Build, lint và diff đạt.
- Chưa nghiệm thu trình duyệt kết nối backend thật. Bước tiếp theo là kiểm tra trực tiếp trên môi trường thử riêng.


## Cập nhật 18/12/2026 · F2.1 Quản lý năm học

- [Quy tắc](features/F2.1-school-years.md) và [hướng dẫn](features/F2.1-school-years.md). Admin xác nhận năm giao nhau và có thể sao chép cấu trúc lớp khi thêm. Năm hiện hành đồng bộ theo giờ Việt Nam khi đăng nhập, tải hoặc lưu dữ liệu năm. Nhật ký phân biệt thủ công và tự động. Không đổi schema.
- [Ma trận](testing/test-matrix.md) và [kết quả](testing/F2.1-school-years.md). Đạt 68/68 ca, gồm 7 ca unit, 44 ca API trên MySQL tạm và 17 ca chính trên Chrome với API mô phỏng. Playwright đạt 13/13 bài kể cả smoke test. Build, lint và kiểm tra diff đạt.
- Cần nghiệm thu trên web nối backend thử thật, đặc biệt thao tác liên màn hình và bố cục thiết bị thật.

## Cập nhật 18/12/2026 · Seed Version 1.0

- [Reset và dữ liệu mẫu](testing/seed.md). Đã sao lưu và reset MySQL phát triển, giữ Admin và quyền. 3 năm, 15 lớp, 113 học sinh, 18 giáo viên, 12 phân công, 13 buổi, 95 kết quả và 107 nhật ký. Không thấy bản ghi mồ côi trên 14 khóa ngoại. Lệnh thường chạy lại giữ nguyên dữ liệu.
- HTTP trên Express và MySQL thật đạt đăng nhập GVCN, từ chối tài khoản khóa và lớp ngoài phạm vi, danh sách học sinh và giáo viên, điểm danh, lịch sử, báo cáo 73,33% và Dashboard. Admin tạm trong transaction đã rollback. Chưa thử mật khẩu Admin chính, khôi phục bản sao hoặc giao diện. Tiếp theo cần nghiệm thu trên web và cập nhật bài thử phụ thuộc mã cũ.

## Cập nhật 17/12/2026 · T1

- Thiết lập [Playwright](../tests/README.md) độc lập với frontend và backend. [Smoke test](testing/README.md) đạt 1/1 trên Chrome headless. Chưa thêm kiểm thử nghiệp vụ hoặc cấu hình database thử.


## Cập nhật 17/12/2026

- [Điểm danh theo ngày và buổi](features/F5-attendance.md) có bộ chọn riêng theo vai trò, bảng C/K/P, thống kê bản nháp và điền tự động. Build và lint đạt. Playwright với API mô phỏng đã kiểm tra phạm vi, quyền, lưu, chốt, mở khóa và lịch sử. Chưa thử luồng mới với MySQL thật.


## Cập nhật 13/12/2026

- Thêm mũi tên [về trang chủ](../frontend/src/components/login/README.md) từ trang đăng nhập.

- Chia 52 file trong [12 module backend](../backend/src/modules/README.md) theo vai trò routes, controllers, services và repositories. Chỉ tạo thư mục có file, giữ README ở đầu module. Đã kiểm tra 101 yêu cầu HTTP trên MySQL thử riêng, API health cổng 3000 và trang dashboard cổng 5173. Các liên kết đến file đã di chuyển đều hợp lệ. Chưa kiểm thử thao tác trực tiếp trên trình duyệt sau lần chia thư mục này.

- Chuyển backend sang [12 module nghiệp vụ](../backend/src/modules/README.md), tách [mã dùng chung](../backend/src/shared/README.md) và cập nhật đường dẫn tài liệu. Giữ URL API, schema và mã giao diện. Các ghi chú về đường dẫn trong nhật ký cũ phản ánh cấu trúc từng thời điểm.
- Đã sửa lỗi thiếu hàm chuẩn hóa mã khi tách nhập và xuất Excel. Bộ tích hợp trên MySQL riêng qua 101 yêu cầu HTTP, gồm 20 lượt kiểm tra bổ sung. Kiểm tra cú pháp 64 file JS backend và test, lint và build frontend đạt. Cổng 5173 trả HTTP 200. Trên cổng 3000 đã đăng nhập GVCN mẫu, đọc phiên, thanh công cụ, phân công và lựa chọn báo cáo rồi đăng xuất. Chưa nghiệm thu tương tác trình duyệt sau khi chuyển module.

- Tổ chức lại tài liệu theo nghiệp vụ. [README gốc](../README.md) dẫn đến [cách đọc mã nguồn](architecture.md), [mục lục mới](README.md), [REST API](dependencies.md) và [kiểm thử](testing/README.md). Chỉ thay đổi Markdown, không thay đổi nghiệp vụ.

- [Thanh bên, thông báo và hồ sơ](features/dashboard.md) đã có điều hướng thu gọn cấp một, chuông nhắc việc theo quyền và thông tin tài khoản liên kết. Lint, build, kiểm tra HTML React tĩnh, HTTP GVCN và thiếu phiên đạt. Đã kiểm tra service Admin/GVCN trên MySQL với ngày mẫu. Chưa kiểm tra trực quan và thao tác trên trình duyệt.

- Đã triển khai quản lý tài khoản và mật khẩu, thu hồi phiên trên MySQL, chọn năm hiện hành, báo cáo theo phạm vi quyền, tổng quan GVCN, xuất và nhập ExcelJS, tra cứu nhật ký. Không xóa vật lý tài khoản. Đã nạp seed có GV-TK-MAU. [F1.3–F1.4, F2.1, F6 và F7](README.md).
- Lint và build đạt. Bộ kiểm thử tích hợp qua 79 yêu cầu HTTP trên MySQL riêng. Đã thử [sao lưu và phục hồi](features/F7-utilities.md) vào schema mới, đối chiếu số bảng, học sinh và chi tiết điểm danh.
- Còn nghiệm thu web cả Admin và GVCN. Chrome mở được trang nhưng công cụ đọc giao diện hết thời gian chờ. Chưa xác nhận trực quan, chưa kiểm thử tải lớn. F2.4 và F3.5 để sau MVP theo quyết định của người học.

## Cập nhật 09/12/2026

- Các bảng dashboard dùng chung phân trang tối đa 10 dòng, căn giữa nội dung và viền đậm hơn. Sidebar cho nhãn dài xuống dòng và ẩn biểu tượng cấp 2/3 khi mở rộng. Nhóm **Tiện ích** có hai mục chờ **Chức năng 1** và **Chức năng 2**.
- F1.5 đã triển khai **Danh sách vai trò** và **Phân cấp cho tài khoản**. Admin có các quyền nghiệp vụ cố định. Backend kiểm tra quyền từng API, bảo vệ Admin hoạt động cuối cùng và ghi nhật ký. Đã kiểm thử HTTP trên MySQL riêng, xác nhận migration 005 trên database phát triển, đăng nhập GVCN và đọc danh sách với phiên Admin qua API. Lint và build đạt. Còn nghiệm thu thao tác trên trình duyệt. [Phân quyền người dùng](features/F1-accounts.md)

- F3.2 đã có API tra cứu học sinh theo lớp và ngày cho GVCN, dùng lịch sử phân công và xếp lớp. Đã kiểm tra HTTP trên MySQL với dữ liệu mẫu, gồm ngày chuyển lớp, ngoài phạm vi, thiếu phiên và đầu vào sai. Giao diện **Lớp tôi phụ trách** đã nối API, qua lint và build. Còn nghiệm thu thao tác trên web. [Tra cứu học sinh](features/F3-students.md)
- Bảng học sinh của GVCN đã có thêm ngày sinh và giới tính. Đã đối chiếu hai trường với hồ sơ mẫu trên MySQL và kiểm tra lại phạm vi phân công.
- F5.1–F5.5 đã triển khai chọn lớp/ngày/buổi, ghi và sửa P/E/U cùng ghi chú, chốt đủ danh sách, Admin mở khóa, và lịch sử trước/sau theo buổi. Kiểm thử HTTP trên MySQL đã qua ca lưu, chốt, mở khóa, lịch sử, phân quyền và xung đột khi sửa đồng thời. Đã nạp lớp mẫu và kiểm tra đăng nhập GVCN trên cổng 3000. Frontend qua lint và build. Còn nghiệm thu thao tác lưu/chốt/mở khóa trên trình duyệt. [Quản lý điểm danh](features/F5-attendance.md)

## Nhật ký ngày 07/12/2026

### Đã triển khai

- **Dữ liệu và môi trường phát triển.** Đồng bộ thiết kế MySQL với các migration 002–004, bổ sung bảng phiên đăng nhập, ràng buộc khóa ghép cho chi tiết điểm danh và định dạng mã học sinh `HS-XXXX-YYYY`. Thêm chú thích bảng, dữ liệu mẫu theo chức năng và chế độ tự tải lại frontend/backend khi sửa mã. Backend vẫn lưu phiên đăng nhập trong bộ nhớ.
- **Quản lý học sinh (F3.1–F3.4).** Chuẩn hóa mã học sinh và mở rộng dữ liệu mẫu. Thêm tra cứu theo lớp/năm học dành cho Admin, xếp lớp và chuyển lớp có lịch sử. Giao dịch chuyển lớp giữ liên kết điểm danh trước ngày chuyển. [Hồ sơ và tra cứu](features/F3-students.md) · [Xếp và chuyển lớp](features/F3-students.md)
- **Giáo viên và chủ nhiệm (F4.1–F4.4).** Thêm CRUD giáo viên, phân công, thay GVCN và tra cứu lịch sử theo quyền. Màn phân công hiển thị cả lớp chưa có GVCN, có bộ lọc và thao tác trên từng lớp. Quản lý lớp học hiển thị sĩ số và GVCN theo ngày xem. [Giáo viên](features/F4.1-teachers.md) · [Phân công](features/F4.2-homeroom.md) · [Lớp học](features/F2.3-classrooms.md)
- **Dashboard Admin.** Hiển thị số liệu học sinh, giáo viên chủ nhiệm và lớp theo năm học hiện tại, tỷ lệ chuyên cần, tiến độ điểm danh hôm nay, biểu đồ 7 ngày, phân bố theo khối và bốn nhóm việc cần xử lý. Trang chủ GVCN đã tách riêng và có lối vào các lớp được phân công. [Dashboard](features/dashboard.md)

### Kiểm thử

- Đã kiểm tra API trên MySQL cho xếp/chuyển lớp, tra cứu học sinh, CRUD giáo viên, phân công GVCN và dashboard. Đã kiểm tra các trường hợp xếp hoặc phân công trùng, giữ lịch sử, phân quyền và dữ liệu mẫu khi chạy lại seed.
- Đã thao tác phân công, thay GVCN, mở lịch sử và tra cứu theo quyền trên Chrome headless. Đã kiểm tra hai cột sĩ số/GVCN theo ngày và dashboard ở chiều rộng máy tính, điện thoại. Lint và build frontend đều đạt.
- Các hộp thoại xếp/chuyển lớp và thao tác CRUD giáo viên vẫn cần nghiệm thu qua trình duyệt. Backend chạy trên cổng 3000 đã được khởi động lại và xác nhận API giáo viên trả dữ liệu mẫu.

### Việc còn lại

- Dùng lịch sử phân công để giới hạn tra cứu học sinh của GVCN, rồi triển khai lịch buổi, ghi/sửa, chốt/mở khóa và lịch sử điểm danh. Dashboard hiện đọc dữ liệu điểm danh từ MySQL và có dữ liệu seed để minh họa.
- Bổ sung quản lý tài khoản/mật khẩu, chuyển lưu phiên sang MySQL, thao tác đặt năm học hiện hành, thống kê riêng của GVCN và báo cáo chuyên cần.

---

## Các ghi chú đã lưu trước đó


Cập nhật 05/12/2026. MVP quản lý trường THPT có hai vai trò Admin và GVCN. React/Vite phục vụ giao diện, Express cung cấp API và MySQL lưu dữ liệu qua `mysql2`. Xem [điểm vào mã nguồn](architecture.md) và [cách chạy](../README.md#khởi-chạy).

| Phạm vi | Hiện trạng |
| --- | --- |
| Trang công khai và Dashboard | Có trang giới thiệu, đăng nhập và dashboard Admin lấy số liệu từ MySQL. Trang chủ GVCN có lối vào các lớp được phân công. [Dashboard Admin](features/dashboard.md) |
| F1.1, F1.2 | Có đăng nhập, kiểm tra phiên và đăng xuất. API quản lý năm học, học kỳ và lớp yêu cầu Admin. [Xác thực](features/F1-accounts.md) |
| F2.1–F2.3 | Đã có CRUD năm học, học kỳ và lớp. Danh sách lớp hiển thị sĩ số và GVCN theo ngày xem. Tại mốc này chưa có thao tác đặt năm hiện hành. Xem cập nhật F2.1 ngày 18/12/2026. [Năm học](features/F2.1-school-years.md) · [Học kỳ](features/F2.1-school-years.md) · [Lớp học](features/F2.3-classrooms.md) |
| F3.1 | Admin có thể thêm, xem, sửa, tìm và xóa hồ sơ chưa xếp lớp. Hồ sơ có liên kết xếp lớp được giữ lại. [Hồ sơ học sinh](features/F3-students.md) |
| Phần còn lại | Chưa có luồng hoàn chỉnh cho quản lý tài khoản/mật khẩu, tra cứu học sinh theo phạm vi GVCN, điểm danh, báo cáo và tra cứu nhật ký thao tác. Đề cương |

## Cập nhật 07/12/2026

- F3.3 có hộp thoại xếp lớp cho Admin và lịch sử theo học sinh. Giao dịch MySQL kiểm tra khoảng trùng và ghi nhật ký cùng bản ghi xếp lớp. Đã kiểm tra API trên MySQL, lint và build. Hộp thoại chưa được kiểm tra qua trình duyệt. [Xếp lớp học sinh](features/F3-students.md)
- F3.4 có hộp thoại chuyển lớp trong cùng năm học. API lưu hai giai đoạn và nhật ký trong một giao dịch, từ chối chuyển làm ảnh hưởng điểm danh và giữ lịch sử cũ. Đã kiểm tra API trên MySQL, lint và build. Hộp thoại chưa được kiểm tra qua trình duyệt. [Chuyển lớp học sinh](features/F3-students.md)
- F3.2 có bộ lọc theo lớp/năm học cho Admin, kết hợp tìm mã/tên và tra cứu được lịch sử lớp. Đã xác minh API trên MySQL, seed chạy lại, lint và build. Bộ lọc chưa được kiểm tra qua trình duyệt. [Tra cứu học sinh](features/F3-students.md)
- F4.1 có CRUD hồ sơ giáo viên cho Admin. Đã xác minh API trên MySQL, seed chạy lại, lint và build. Hộp thoại chưa được kiểm tra qua trình duyệt. [Quản lý giáo viên](features/F4.1-teachers.md)
- F4.2–F4.4 có phân công, thay GVCN và tra cứu lịch sử theo quyền. Đã kiểm tra API trên MySQL và thao tác trên Chrome headless. Seed chạy lại, lint và build đều đạt. [Phân công chủ nhiệm](features/F4.2-homeroom.md)
- Màn phân công hiển thị toàn bộ lớp trong năm học cho Admin, có trạng thái theo ngày và lịch sử theo lớp. Đã kiểm tra lại màn phân công và hai cột sĩ số/GVCN trên Chrome headless.
- Dashboard Admin hiển thị tổng số theo năm hiện tại, chỉ số chuyên cần/điểm danh, biểu đồ 7 ngày và công việc cần xử lý. Đã kiểm tra API MySQL và Chrome headless ở hai chiều rộng. Luồng ghi/chốt điểm danh và thống kê riêng của GVCN thuộc các bước tiếp theo.

## Kiểm tra gần nhất

- Lần chạy local ngày 05/12/2026 ghi nhận frontend `5173` trả HTTP 200, API health trên `3000` phản hồi và `db:check` kết nối được MySQL `school_management`.
- Backend trả `401` cho yêu cầu kiểm tra phiên và truy cập học kỳ/lớp khi chưa đăng nhập. Origin frontend và CORS hỗ trợ gửi cookie đã được kiểm tra.
- F3.1 đã qua kiểm thử API, kiểm thử đăng nhập và CRUD trên Edge headless với Admin, và kiểm tra GVCN bị chặn. Đã kiểm tra API từ chối xóa hồ sơ đã xếp lớp, API đọc học kỳ/lớp vẫn phản hồi, và frontend qua lint/build.
- CRUD năm học, học kỳ và lớp qua trình duyệt chưa được xác minh trong đợt làm F3.1.

## Bước tiếp theo

- Nghiệm thu điểm danh trên web, sau đó triển khai bảng chuyên cần và báo cáo F6.
- Theo dõi phần còn thiếu của F2.1 là chọn năm học hiện hành. Khi làm báo cáo, đối chiếu lại đề cương vì tài liệu còn nhắc Giáo vụ và SQL Server, trong khi MVP hiện dùng Admin/GVCN và MySQL.
