# Project I · Đánh giá nghiệp vụ và mã nguồn

**Ngày 19/12/2026** · Nhánh `main` · HEAD `c45f022` cùng các thay đổi chưa commit tại thời điểm đọc, bao gồm mã học sinh, xuất Excel, kiểm thử, hồ sơ chức năng và `stop.ps1`.

## 1. Kết luận

**Nên giữ kiến trúc hiện tại và ưu tiên độ tin cậy của quy trình điểm danh.** Điểm mạnh nhất của dự án là cách lưu lịch sử theo thời gian. Một học sinh có thể chuyển lớp, một lớp có thể thay giáo viên chủ nhiệm (GVCN), nhưng vẫn truy được lớp và người phụ trách tại ngày học. Cấu trúc này phù hợp với cả quản lý trên web lẫn tổng hợp chuyên cần cuối kỳ.

Điểm yếu dễ gặp nhất nằm ở thao tác hằng ngày. Giáo viên có thể mất toàn bộ phần điểm danh chưa lưu chỉ vì mở Trang chủ. Một số quy tắc ở giao điểm giữa các chức năng cũng cần được thống nhất trước khi dùng số liệu cho báo cáo chính thức.

| Ưu tiên | Việc cần xử lý | Bằng chứng |
| --- | --- | --- |
| Cao | Giữ bản nháp khi rời trang điểm danh | Tái hiện trên Chrome với API mô phỏng |
| Cao | Chốt quy định ghi và chốt trước ngày học | Đã thử ở service với dữ liệu giả, đối chiếu truy vấn báo cáo |
| Vừa | Phân biệt mã giáo viên `none` với lớp chưa có GVCN | Tái hiện trên Chrome và đọc lại tệp Excel tạo trong bộ nhớ |
| Vừa | Đối chiếu đầy đủ danh sách năm học giao nhau khi lưu | Đã thử service và repository với kết nối giả |
| Vừa | Phòng ghi đè khi hai người cùng sửa hồ sơ, làm rõ phạm vi nhật ký | Nhận định từ mã |
| Sau khi đo tải | Giảm thời gian chờ khi nhiều lớp lưu điểm danh và khi xuất báo cáo lớn | Nhận định từ cấu trúc khóa và truy vấn |

Mức ưu tiên là đề xuất cho lần phát triển tiếp theo. Phần dưới phân biệt lỗi tái hiện được, quyết định nghiệp vụ còn mở và rủi ro cần đo. Phạm vi đánh giá gồm các luồng chính, chưa đủ để kết luận nghiệm thu toàn hệ thống.

## 2. Nghiệp vụ nhìn từ một ngày học

Giả sử học sinh An chuyển từ 10A sang 10B ngày 15/10. Cũng ngày đó, 10B đổi từ cô Lan sang thầy Minh. Khi tra ngày 14/10, An vẫn thuộc 10A. Sang 15/10, An xuất hiện ở 10B và thầy Minh là GVCN của lớp. Mốc kết thúc xếp lớp và phân công **không tính vào khoảng hiệu lực**, còn ngày cuối năm học vẫn được tính. Đây là quy ước quan trọng nhất cần giữ nhất quán.

| Nhóm | Điều mã nguồn đang thực hiện | Đánh giá |
| --- | --- | --- |
| [F1 · Tài khoản và quyền](documentation/note/accounts.md) | Admin quản trị hệ thống. GVCN có năm quyền cấu hình theo vai trò. Backend đọc lại vai trò và quyền khi xác thực phiên. | Tách quyền thực hiện thao tác khỏi phạm vi lớp. Cần kiểm thử việc đổi quyền khi giáo viên đang mở biểu mẫu. |
| [F2 · Năm học](documentation/features/F2.1-school-years/business-rules.md) và [lớp](documentation/features/F2.3-classrooms/business-rules.md) | Phân biệt năm đang diễn ra với năm được chọn làm hiện hành. Sao chép lớp chỉ mang theo mã, tên và khối. Lớp đã có lịch sử bị hạn chế đổi khối, xóa. | Bảo toàn dữ liệu khi chuyển năm. Nên giữ kiểm tra ngày giao nhau trong giao dịch. |
| [F3 · Học sinh](documentation/features/F3.1-students/business-rules.md) | Chuyển lớp đóng giai đoạn cũ và tạo giai đoạn mới. Chặn chuyển nếu ảnh hưởng buổi đã chốt hoặc kết quả gắn lần xếp cũ. | Bộ lọc lớp xét lịch sử, trạng thái xét hôm nay. Vì thế An có thể xuất hiện khi lọc 10A và vẫn mang nhãn “Đang học” dù hiện thuộc 10B. |
| [F4 · Giáo viên](documentation/features/F4.1-teachers/business-rules.md) và [chủ nhiệm](documentation/features/F4.2-homeroom/business-rules.md) | Tách hồ sơ khỏi tài khoản. Chống trùng giai đoạn theo lớp, giữ thời điểm kết thúc cũ khi thay GVCN. | Một giáo viên có thể phụ trách nhiều lớp. Điều này phù hợp PC-BR-03. |
| [F5 · Điểm danh](documentation/features/F5.1-attendance/business-rules.md) | GVCN xem theo ngày phân công. Muốn ghi hay chốt còn phải phụ trách lớp hôm nay và có quyền tương ứng. Có thể lưu từng phần, chốt cần đủ kết quả. | Có kiểm tra xung đột khi lưu. Bản nháp phía trình duyệt vẫn cần được bảo vệ. |
| [F6–F7 · Báo cáo và tiện ích](documentation/note/management.md) | Báo cáo lấy buổi đã chốt. Excel chuyên cần dùng lại cùng service. Nhập hồ sơ kiểm tra toàn tệp trước khi ghi trong giao dịch. | Việc dùng chung cách tính giúp web và Excel nhất quán. Cần hiển thị rõ phạm vi ngày và bộ lọc trên tệp. |

**Một điểm dễ đọc nhầm trên Dashboard.** [Danh sách việc cần xử lý](backend/src/modules/dashboard/repositories/dashboard.repository.js#L27-L34) tìm học sinh chưa từng được xếp lớp trong năm. [Trạng thái hồ sơ](backend/src/modules/students/repositories/student.repository.js#L8-L31) lại xét hiệu lực hôm nay. Nếu An đã được xếp lớp từ tuần sau, An sẽ vắng trong danh sách việc nhưng hồ sơ hôm nay vẫn ghi “Chưa xếp lớp”. Hai cách tính có căn cứ riêng. Nên đặt nhãn tương ứng là “Chưa có lần xếp lớp trong năm” và “Trạng thái hôm nay”.

## 3. Các phát hiện cần xử lý

### 3.1. Rời màn hình làm mất bản nháp điểm danh

**Đã tái hiện trên Chrome với API mô phỏng.** Dùng tài khoản GVCN có quyền xem và ghi, một lớp 12 học sinh, chưa có kết quả lưu.

1. Đánh dấu ở trang 1 và trang 2 rồi quay lại trang 1. Dấu chọn vẫn còn.
2. Chuyển sang buổi chiều và hủy xác nhận. Dấu chọn vẫn còn.
3. Bấm Trang chủ rồi dùng nút Quay lại của trình duyệt. Không có xác nhận mới. Ô đã chọn mất dấu và nút Lưu bị vô hiệu hóa.

[AttendancePanel](frontend/src/components/teachers/AttendancePanel.jsx#L57-L90) giữ bản nháp trong trạng thái React. [AttendancePage](frontend/src/components/teachers/AttendancePage.jsx#L48-L52) gọi `allowChange()` khi đổi phạm vi. [Dashboard](frontend/src/Dashboard.jsx#L33-L49) xử lý thay đổi URL trực tiếp nên có thể tháo cả màn hình trước khi hỏi. Kết quả đã lưu trên máy chủ nằm ngoài phần bị mất.

**Đề xuất** đưa trạng thái có thay đổi chưa lưu lên nơi điều phối chuyển trang. Khi hủy, giữ đúng URL, lớp, ngày, buổi, trang bảng và mọi ô đã nhập. Kiểm tra cả menu, Back/Forward, tải lại trình duyệt, đăng xuất và lúc yêu cầu lưu đang chạy. Tránh tự lưu dữ liệu học sinh lâu dài trên máy dùng chung.

### 3.2. Có thể chốt một buổi trong tương lai

**Cần quyết định nghiệp vụ.** DD-BR-01, 02 và 06 quy định ngày thuộc năm, quyền và độ đầy đủ của kết quả. Hồ sơ chưa quy định rõ có được chốt trước ngày học hay không.

[AttendanceService](backend/src/modules/attendance/services/attendance.service.js#L15-L46) và [truy vấn phạm vi](backend/src/modules/attendance/repositories/attendance.repository.js#L7-L36) không đặt giới hạn ngày học đến hôm nay cho Admin. Khi mô phỏng một buổi mở có đủ kết quả ngày 01/09/2090, service đã yêu cầu chuyển sang `LOCKED`. Đây là kiểm tra logic với repository giả.

Hệ quả có thể thấy ở ba nơi nếu buổi đó được lưu thật.

- [Báo cáo chuyên cần](backend/src/modules/reports/repositories/report.repository.js#L21-L40) tính buổi đã chốt trong khoảng chọn. [Bộ lọc ban đầu](frontend/src/components/management/Reports.jsx#L56-L64) chọn cả năm.
- [Dashboard Admin](backend/src/modules/dashboard/repositories/dashboard.repository.js#L42-L54) chỉ cộng đến hôm nay. Hai nơi có thể cho tỷ lệ khác nhau dù hiện cùng năm.
- [Xếp và chuyển lớp](backend/src/modules/students/repositories/enrollment.repository.js#L72-L92) có thể bị chặn vì buổi tương lai đã chốt.

**Khuyến nghị** cho phép xem lịch tương lai, chỉ ghi nhận thực tế và chốt từ ngày học theo giờ Việt Nam. Nếu nhà trường cho phép ghi trước, cần xác định rõ khi nào số liệu được tính và khi nào việc chuyển lớp bị khóa. Kiểm thử hôm qua, hôm nay, ngày mai và thời điểm qua nửa đêm cho cả hai vai trò sau khi thống nhất.

### 3.3. Bộ lọc GVCN có thể trả sai lớp trên web và Excel

[TeacherService](backend/src/modules/teachers/services/teacher.service.js#L21-L33) chấp nhận mã `none` theo GV-BR-02. [Bộ lọc lớp](frontend/src/components/classrooms/ClassroomsPage.jsx#L91-L122) và [dịch vụ xuất lớp](backend/src/modules/excel/services/classroom-export.service.js#L5-L14) dùng chính chuỗi này để chỉ lớp chưa có giáo viên.

**Đã tái hiện** với 10A có GVCN mã `none`, 10B chưa phân công. Chọn giáo viên đó trên Chrome làm ô lọc quay về “Chưa có GVCN” và chỉ hiện 10B. Gọi riêng hàm xuất với cùng bộ lọc, đọc lại workbook cũng chỉ thấy 10B. Theo CL-BR-12 và 14, kết quả cần là 10A.

**Đề xuất** tách điều kiện chưa phân công khỏi định danh giáo viên, chẳng hạn dùng `assigned=false` hoặc `teacherId` tùy lựa chọn. Kiểm tra ba trường hợp tất cả, chưa phân công và giáo viên cụ thể trên cả bảng lẫn Excel. Giữ nguyên mã giáo viên hiện có.

### 3.4. Xác nhận giao nhau của năm học mới được kiểm tra một chiều

Theo [SY-BR-005 và phần ngoại lệ](documentation/features/F2.1-school-years/business-rules.md), nếu danh sách giao nhau thay đổi thì cần xác nhận lại. [AcademicYearRepository](backend/src/modules/academics/repositories/academic-year.repository.js#L75-L87) kiểm tra mọi mã đang giao có trong danh sách đã xác nhận. Khi một mã cũ biến mất, kiểm tra này vẫn đạt.

**Thử với kết nối giả.** Sửa ngày cuối năm 2090–2091 thành 01/09/2091 và gửi xác nhận giao với 2091–2092. Khi năm sau bắt đầu 01/09 rồi trong ca khác bắt đầu 02/09, cả hai lần service đều trả 200 và gọi ghi. Ở ca sau, danh sách giao thực tế đã rỗng. Chưa có bằng chứng một năm giao mới chưa xác nhận được chấp nhận.

**Đề xuất** so hai tập mã trong giao dịch nếu cần xác nhận lại mọi thay đổi. Nếu chỉ muốn cảnh báo khi phát sinh giao nhau mới, cần ghi rõ giới hạn đó trong đặc tả. Thử hai Admin cùng thao tác với trường hợp thêm, bớt và giữ nguyên mã giao.

### 3.5. Cùng sửa hồ sơ có thể ghi đè thay đổi của người trước

[Học sinh](backend/src/modules/students/repositories/student.repository.js#L62-L82) và [giáo viên](backend/src/modules/teachers/repositories/teacher.repository.js#L18-L42) cập nhật nhiều trường theo ID. Nếu hai Admin mở cùng hồ sơ, một người sửa địa chỉ rồi người kia lưu họ tên từ biểu mẫu cũ, địa chỉ cũ có thể được ghi trở lại. Hai đường ghi này cũng chưa ghi nhật ký riêng như chuyển lớp và thay GVCN. Đây là rủi ro suy ra từ mã, chưa chạy hai phiên đồng thời.

Có thể áp dụng cách [điểm danh kiểm tra giá trị trước khi lưu](backend/src/modules/attendance/services/attendance.service.js#L63-L76) hoặc thêm phiên bản bản ghi. Khi phát hiện dữ liệu cũ, trả xung đột và giúp người dùng đối chiếu. Cần thống nhất những thay đổi phải lưu vết, ai được xem và thời gian giữ nhật ký trước khi bổ sung thông tin cá nhân.

## 4. Kiến trúc và cách sắp xếp dự án

Dự án là một ứng dụng Express chia theo module nghiệp vụ, giao diện React chạy qua Vite và một cơ sở dữ liệu MySQL. Với hai tác nhân và nhiều thao tác phải cùng thành công trong một giao dịch, cấu trúc này phù hợp với quy mô hiện tại.

| Vị trí | Điểm nên giữ | Cải tiến cụ thể |
| --- | --- | --- |
| [Gốc dự án](README.md) | Tách frontend, backend, database, tests và documentation. Có hướng dẫn vào dự án. | Bổ sung đường dẫn đến tests trong bảng cấu trúc. Phân biệt rõ tài liệu chính thức với `prompt.md` và `test.md` ở gốc. |
| [Backend](backend/src/modules/) | Chia theo nghiệp vụ trước rồi mới chia routes, controllers, services, repositories. [Điểm danh](backend/src/modules/attendance/) là ví dụ dễ lần theo từ HTTP tới SQL. | [app.js](backend/src/app.js) tạo nhiều dependency, trong khi [router giáo viên](backend/src/modules/teachers/routes/teacher.routes.js) tự khởi tạo một số lớp. Chọn một nơi lắp ghép cho mỗi module để thay repository khi test dễ hơn. |
| [Mã dùng chung backend](backend/src/shared/) | Dùng lại kiểm tra ngày, ID và route CRUD. | [recordRouter](backend/src/shared/http/record.routes.js) ghép danh sách đối số tùy `createOnly`, `actorAware` và tên tham số URL. Nên truyền một đối tượng có tên trường khi cần mở rộng, tránh thêm cờ và phụ thuộc thứ tự. |
| [Giao diện](frontend/src/components/) | [SchoolRecords](frontend/src/components/shared/SchoolRecords.jsx) dùng chung hộp thoại, trạng thái tải, lưu và làm mới. | Điểm danh đang nằm trong `teachers/` dù cả Admin và GVCN đều dùng. Khi chỉnh chức năng này, gom trang, bảng, lịch sử và CSS vào `components/attendance/`. Tách dần phần khóa khối riêng của lớp khỏi biểu mẫu chung. |
| [Lớp gọi API](frontend/src/api/) | Giao diện có các hàm gọi theo nhóm nghiệp vụ. | Nhiều nơi lặp cách tạo URL, gửi cookie, xử lý 401 và tải tệp. [ClassroomsPage](frontend/src/components/classrooms/ClassroomsPage.jsx#L52-L66) còn tự gọi fetch. Dùng chung xử lý HTTP, giữ các hàm nghiệp vụ riêng. |
| [Dữ liệu](database/) | Schema nền, seed và năm migration có vị trí riêng. | Với mỗi thay đổi ràng buộc, kiểm tra cả tạo mới và nâng cấp database cũ có dữ liệu. |
| [Kiểm thử](tests/) và [hồ sơ](documentation/features/) | Có phân tầng unit, integration, trình duyệt và mã quy tắc ổn định. | Tập trung ca mới vào `tests/`. Gắn từng ca với quy tắc và bằng chứng trong hồ sơ. [Bộ HTTP cũ](backend/test/README.md) phụ thuộc dữ liệu cũ. |

### Ranh giới trách nhiệm nên chỉnh trước

- **Quy tắc nghiệp vụ và SQL.** [AcademicYearRepository](backend/src/modules/academics/repositories/academic-year.repository.js#L40-L53) vừa truy vấn vừa quyết định khi nào được đổi mã và ngày. [AccountService](backend/src/modules/accounts/services/account.service.js#L23-L43) lại chứa SQL tạo tài khoản. Nên tách phép quyết định thành hàm có thể thử độc lập, đặt truy vấn trong repository và giữ nguyên phạm vi giao dịch khi di chuyển.
- **Giao diện và điều hướng.** [Dashboard](frontend/src/Dashboard.jsx#L68-L89) chọn màn hình theo vị trí `utilityItems[0..2]`. [navigation.js](frontend/src/navigation.js) cũng phụ thuộc thứ tự này. Một lần đổi thứ tự menu có thể đổi màn hình được mở. Dùng định danh ổn định cho từng mục. Tập trung kiểm tra hiển thị menu và nội dung theo cùng cấu hình.
- **Nhập Excel và xác thực.** [ImportService](backend/src/modules/excel/services/import.service.js#L38-L72) dùng lại quy tắc hồ sơ bằng cách cấp một repository giả cho `save()`. Nếu việc lưu sau này thêm bước đọc hoặc ghi nhật ký, chế độ xem trước sẽ phụ thuộc vào bước đó. Tách hàm chuẩn hóa và kiểm tra dùng chung cho biểu mẫu lẫn nhập tệp.

## 5. Dữ liệu, phân quyền và vận hành

### Tính toàn vẹn và lịch sử

[Schema](database/schema.sql) có 14 bảng. Ba lớp bảo vệ đáng giữ khi phát triển tiếp gồm các ràng buộc sau.

- [Năm học](database/schema.sql#L74-L88) có khóa duy nhất trên cột sinh để giới hạn tối đa một năm hiện hành. Trường hợp không có năm phù hợp vẫn hợp lệ.
- [Buổi và chi tiết điểm danh](database/schema.sql#L172-L204) giới hạn một buổi theo lớp, ngày, sáng hoặc chiều, một kết quả mỗi học sinh trong buổi. Khóa ngoại ghép kiểm tra sự tương ứng giữa buổi, lớp, học sinh và lần xếp lớp.
- [Chuyển lớp](backend/src/modules/students/services/enrollment.service.js#L25-L53) và [thay GVCN](backend/src/modules/teachers/repositories/homeroom.repository.js#L58-L74) lưu giai đoạn cũ, giai đoạn mới và nhật ký trong giao dịch. Điều này giúp đối chiếu đúng người phụ trách tại thời điểm phát sinh dữ liệu.

**Điểm cần theo dõi.** CL-BR-03 yêu cầu cả tên lẫn mã lớp duy nhất theo năm. [Repository](backend/src/modules/academics/repositories/classroom.repository.js#L54-L80) khóa năm và kiểm tra cả hai, còn [schema](database/schema.sql#L107-L118) có khóa duy nhất cho cặp năm và mã. Nếu sau này có đường nạp lớp khác, cần dùng cùng quy tắc. Trước khi thêm ràng buộc cho tên, kiểm tra dữ liệu cũ và cách so sánh chữ hoa, dấu tiếng Việt trong MySQL.

### Tài khoản và dữ liệu cá nhân

[Đăng nhập](backend/src/modules/auth/services/auth.service.js) sử dụng scrypt với salt ngẫu nhiên. [Phiên](backend/src/modules/auth/services/session.service.js) có hạn tám giờ và lưu mã băm trong MySQL. [Controller](backend/src/modules/auth/controllers/auth.controller.js) đặt cookie HttpOnly, kiểm tra Origin và đọc lại tài khoản theo yêu cầu. [Quyền điểm danh](backend/src/modules/attendance/routes/attendance.routes.js) tách đọc, ghi, chốt, lịch sử và mở khóa. Đây là mô tả cơ chế đã đọc trong mã.

Khi kiểm thử quyền, cần phân biệt `students.read` cho danh sách hồ sơ lớp và `attendance.read` cho danh sách phục vụ điểm danh. Tắt quyền thứ nhất trong khi quyền thứ hai còn bật vẫn cho phép thấy mã, tên và kết quả trên màn hình điểm danh. Cần diễn giải rõ điều này cho Admin. Xác nhận phạm vi từng quyền với trường trước khi thay đổi.

### Hiệu năng khi sử dụng đồng thời

| Tình huống | Dấu hiệu trong mã | Nên đo hoặc thử gì |
| --- | --- | --- |
| Nhiều lớp cùng điểm danh đầu buổi | [withScope](backend/src/modules/attendance/repositories/attendance.repository.js#L49-L69) khóa dòng năm trước dòng lớp. [Vòng lưu](backend/src/modules/attendance/services/attendance.service.js#L78-L85) ghi từng kết quả và nhật ký. 40 dòng thay đổi tạo 80 lần gọi ghi ở vòng này. | Cho 1, 5 và 20 lớp cùng năm lưu đồng thời trên MySQL thử. Đo thời gian chờ khóa và thời gian phản hồi ở phân vị 95. Kiểm tra chuyển lớp đồng thời trước khi thu hẹp khóa. |
| Mở danh sách học sinh toàn trường | [Truy vấn](backend/src/modules/students/repositories/student.repository.js#L8-L32) trả hết hồ sơ theo năm và lớp. [Bảng](frontend/src/components/shared/PaginatedTable.jsx#L1-L28) cắt 10 dòng mỗi trang và tạo nút cho mọi trang. | Đo dung lượng phản hồi và thời gian hiển thị với 1.000 và 5.000 hồ sơ. Nếu cần, chuyển tìm kiếm và phân trang về API, giữ Excel xuất đủ kết quả lọc. |
| Xuất chuyên cần cả năm | [ReportService](backend/src/modules/reports/services/report.service.js#L47-L58) tổng hợp nhiều lần trên tập chi tiết. [ExportService](backend/src/modules/excel/services/export.service.js#L19-L30) dựng ma trận học sinh × buổi trong bộ nhớ. | Đo bộ nhớ cao nhất và thời gian tạo file theo tháng, học kỳ và cả năm. Ưu tiên tối ưu truy vấn hoặc cách ghi file theo kết quả đo. |

Đây là các dự báo từ mã. Chưa đo tải và chưa có số liệu kết luận hệ thống đang chậm.

### Khởi động và dừng trên Windows

[start.ps1](start.ps1) kiểm tra MySQL, cổng 3000 và 5173, có cơ chế dọn tiến trình do launcher tạo. [stop.ps1](stop.ps1) hiện là file chưa được Git theo dõi. Script có `-WhatIf`, đối chiếu tiến trình Node, phản hồi HTTP và thời điểm tạo PID trước khi dừng cây tiến trình. Dấu hiệu HTTP và tên lệnh có thể giống nhau giữa hai bản sao dự án. Nên để launcher lưu PID, thời điểm tạo và thư mục dự án nếu cần phân biệt các bản sao. Trong lần đánh giá này chỉ đọc hai script.

## 6. Bằng chứng kiểm thử ngày 19/12/2026

Môi trường Windows, PowerShell, Node.js 24.19.0. Hai lệnh test và lệnh lint dưới đây chạy từ thư mục gốc.

```powershell
node --test tests/unit/classrooms.test.js tests/unit/school-years.test.js
node --test --test-concurrency=1 tests/integration/school-years.test.js tests/integration/classrooms.test.js tests/integration/students.test.js
npm.cmd --prefix frontend run lint
```

| Phạm vi | Kết quả | Ý nghĩa |
| --- | --- | --- |
| Unit | **PASS 18/18** | 11 bài lớp và 7 bài năm học. Lần đầu môi trường chặn tạo tiến trình với EPERM, chạy lại đủ 18 bài. |
| Integration | **PASS 3/3 bộ** | Express và [MySQL thử độc lập](tests/helpers/isolated-mysql.js) cho năm học, lớp, trạng thái học sinh và workbook. Thông báo `test rollback` là [lỗi được tạo có chủ đích](tests/integration/school-years.test.js#L154-L161) để xác nhận dữ liệu không đổi. |
| Lint và build | **PASS** | Oxlint trả mã 0. Vite 8.3.8 build 75 module trong `frontend/` qua API với `write: false`, không xuất thư mục build. |
| Chrome qua Playwright, API mô phỏng | **PASS** giữ dấu chọn khi phân trang và hủy đổi buổi. **FAIL** bảo toàn bản nháp khi rời trang và lọc GVCN mã `none`. | Kịch bản riêng tại mục 3.1 và 3.3, chỉ chạy trong phiên đánh giá. Tiêu chí giữ nháp khi rời màn hình là đề xuất bảo vệ thao tác người dùng. |
| Kiểm tra riêng trong bộ nhớ | **FAIL** bộ lọc Excel và đối chiếu đầy đủ mã năm giao nhau. Đã quan sát chốt buổi tương lai. | ExcelJS tạo và đọc lại workbook thật với dữ liệu giả. Hai ca về thời gian dùng đối tượng mô phỏng, xem mục 3.2 và 3.4. |
| Web nối Express và MySQL thật, toàn bộ Playwright, thiết bị thật, tải đồng thời | **NOT RUN** | Không suy rộng các kết quả trên sang nghiệm thu đầu cuối. |

[Ma trận kiểm thử](documentation/testing/test-matrix.md) ghi nhận trước đây 86 ca F2.1 và 16 ca F2.3. Đây là số ca nghiệp vụ ở mốc trước, không cộng vào số bài chạy lần này. Tại thời điểm đọc, cả `test-cases.md` và `test-results.md` trong bốn hồ sơ F3.1, F4.1, F4.2, F5.1 đều trống. Riêng F3 đã có [kiểm thử tích hợp](tests/integration/students.test.js) và [bài trình duyệt](tests/e2e/students.spec.js). Cần nối bằng chứng hiện có vào hồ sơ để người đọc biết chính xác phần nào còn thiếu.

## 7. Thứ tự thực hiện đề xuất

1. **Bảo vệ thao tác hằng ngày.** Viết ca hồi quy tái hiện việc mất bản nháp và mã giáo viên `none`. Sau khi sửa, kiểm tra trên cả hai trang danh sách, cả hai vai trò và đọc lại nội dung Excel.
2. **Thống nhất quy tắc về ngày.** Quyết định có cho chốt trước ngày học và có bắt buộc xác nhận lại khi bớt năm giao nhau. Gắn quyết định vào DD-BR và SY-BR trước khi đổi hành vi.
3. **Nghiệm thu một luồng xuyên suốt.** Dùng MySQL thử riêng với một Admin và hai tài khoản GVCN trên web thật. Xếp An vào 10A, chuyển sang 10B, thay GVCN, lưu và chốt. Kiểm tra lớp cũ và mới ở hai ngày biên, quyền của hai giáo viên, nhật ký, báo cáo và Excel. Thử chuyển ngược thời điểm làm thay đổi buổi đã chốt và xác nhận toàn bộ dữ liệu vẫn nguyên vẹn.
4. **Củng cố khả năng bảo trì.** Hoàn thiện bằng chứng còn trống, thử hai Admin sửa cùng hồ sơ, đo tải đầu buổi. Tách dần các phần dùng chung khi sửa module tương ứng.

Báo cáo này là ảnh chụp tại thời điểm đánh giá. Các đề xuất chưa được triển khai. Mã nguồn, dữ liệu phát triển, hồ sơ chức năng và tiến độ dự án được giữ nguyên.
