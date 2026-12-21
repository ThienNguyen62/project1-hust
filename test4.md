## 4.3 Thiết kế chi tiết các gói

### 4.3.1 Tổng quan kiến trúc hệ thống

Website sử dụng React và Vite cho giao diện, Express trên Node.js cho máy chủ và MySQL cho dữ liệu. Hình 4.3.1 thể hiện các phụ thuộc chính của 11 Use Case. Các hình tiếp theo tách riêng từng nhóm nghiệp vụ để làm rõ quan hệ giữa các thành phần.

![Kiến trúc các gói của website quản lý trường THPT](documentation/report/4.3-package-design/svg/4.3.1-overview.svg)

*Hình 4.3.1. Kiến trúc các gói của website quản lý trường THPT*

**Giao diện và điều hướng.** `App` chọn trang đăng nhập hoặc vùng làm việc có kiểm tra phiên. Sau khi `ProtectedDashboard` xác nhận phiên, `Dashboard.jsx` chọn màn hình theo đường dẫn và quyền hiện tại. Các trang dùng chung nhóm hàm gọi HTTP cho xác thực, quản lý năm học, hồ sơ trường học và tác vụ quản trị. Hook `useNavigationGuard` kết nối điều hướng với trạng thái chưa lưu của màn hình điểm danh.

**Tổ chức máy chủ.** `app.js` khởi tạo các đối tượng dùng chung, truyền chúng vào dịch vụ và đăng ký router. Các module hồ sơ, lớp học và điểm danh tập trung quy tắc theo nghiệp vụ. Các module tổng quan, báo cáo và nhập liệu sử dụng lại dữ liệu hoặc dịch vụ của các nhóm này. Chẳng hạn, phần tổng quan đọc danh sách lớp qua `ClassroomRepository`, còn nhập hồ sơ dùng lại bộ kiểm tra của dịch vụ học sinh và giáo viên.

**Truy cập dữ liệu.** Các module dùng `getPool()` để lấy nhóm kết nối MySQL do `mysql2/promise` quản lý. Một số dịch vụ nhận kết nối từ hàm điều phối giao dịch và thực thi SQL ngay trên kết nối đó. Lược đồ trong `schema.sql` quy định các bảng và khóa ngoại. Phiên bản hiện tại không sử dụng Prisma.

Trong các hình, mũi tên nét đứt hướng từ thành phần sử dụng đến thành phần được sử dụng. Các phụ thuộc qua biên giao diện và máy chủ biểu thị yêu cầu HTTP. Đường liền giữa hai bảng thể hiện khóa ngoại. Mỗi hình chỉ trình bày các bảng và phụ thuộc chính của phạm vi đang xét.

### 4.3.2 Xác thực, tài khoản và phân quyền

UC01 và UC02 tách việc xác định người đang đăng nhập khỏi việc cấp quyền cho tài khoản. Hai nghiệp vụ cùng sử dụng thông tin tài khoản và phiên để kiểm tra yêu cầu tại máy chủ.

![Các gói xác thực và quản lý quyền truy cập](documentation/report/4.3-package-design/svg/4.3.2-auth-authorization.svg)

*Hình 4.3.2. Các gói xác thực và quản lý quyền truy cập*

**Giao diện tài khoản.** `LoginPage` và `ProtectedDashboard` dùng chung API xác thực. `HeaderActions` lấy thông tin hồ sơ qua API phần đầu trang. `PasswordPage` và `Accounts` sử dụng cùng thành phần `Form` với hai ngữ cảnh khác nhau. `UserPermissionsPage` dùng `RoleSettings` để hiển thị quyền theo vai trò.

**Xác thực và phiên.** `createAuthController` cung cấp các hàm đăng nhập, đăng xuất và middleware. `AuthService` nhận `AccountRepository` để đối chiếu tài khoản. Module quản lý phiên truy cập pool trực tiếp. Khi xử lý yêu cầu tiếp theo, `requireSession` đọc lại tài khoản và quyền đang có hiệu lực. Nhờ đó thay đổi quyền có thể được áp dụng cho cả phiên đang mở.

**Phân quyền.** `accountRouter` đặt thao tác đổi mật khẩu cá nhân trước phạm vi yêu cầu Admin đối với quản trị tài khoản. `permissionRouter` bảo vệ riêng các thao tác phân quyền. `PermissionService` dùng `PermissionRepository` để kiểm tra và cập nhật quyền trong giao dịch. Trong MySQL, phiên liên kết với tài khoản, tài khoản tham chiếu vai trò và từng quyền cấu hình được lưu theo vai trò.

### 4.3.3 Quản lý năm học, học kỳ và lớp học

UC03 tổ chức năm học thành phạm vi dùng chung của học kỳ và lớp. Việc chỉ định năm hiện hành sử dụng một đường dẫn quản trị riêng nhưng vẫn áp dụng các quy tắc thời gian của module học vụ.

![Các gói quản lý năm học, học kỳ và lớp học](documentation/report/4.3-package-design/svg/4.3.3-school-management.svg)

*Hình 4.3.3. Các gói quản lý năm học, học kỳ và lớp học*

**Giao diện và định tuyến.** Trang năm học sử dụng `Semesters` để quản lý học kỳ của năm đang chọn. `ClassroomsPage` dùng danh sách năm làm đầu vào cho bộ lọc lớp. Router học vụ chuyển thao tác năm học qua `createAcademicYearController`, đồng thời dùng `recordRouter` cho các thao tác danh mục của học kỳ và lớp.

**Tạo năm và dữ liệu đi kèm.** `AcademicYearService` kiểm tra khoảng ngày và tính hai khoảng học kỳ khi có yêu cầu. `AcademicYearRepository.save` ghi năm, học kỳ và sao chép danh mục lớp bằng SQL trong cùng giao dịch. Vì vậy, thao tác tạo học kỳ tự động không cần gọi lại API quản lý từng học kỳ. `CurrentYearService` đồng bộ năm hiện hành trong quá trình cập nhật và tiếp nhận yêu cầu chỉ định năm từ `currentYearRouter`.

**Tra cứu lớp.** `ClassroomRepository.list` tổng hợp sĩ số và giáo viên chủ nhiệm theo ngày xem từ các giai đoạn xếp lớp và phân công. `exportClasses` nhận dịch vụ lớp để lấy dữ liệu theo cùng phạm vi. Quan hệ giữa năm, lớp và học kỳ được ràng buộc bằng khóa ngoại đến `NAM_HOC`.

### 4.3.4 Quản lý học sinh và xếp lớp

UC04 và UC05 phân biệt thông tin cá nhân với lịch sử học sinh thuộc từng lớp. Dữ liệu điểm danh tham chiếu lần xếp lớp cụ thể, nên một thay đổi về thời gian theo học có thể ảnh hưởng đến kết quả đã ghi.

![Các gói hồ sơ học sinh và lịch sử xếp lớp](documentation/report/4.3-package-design/svg/4.3.4-students.svg)

*Hình 4.3.4. Các gói hồ sơ học sinh và lịch sử xếp lớp*

**Hai phạm vi tra cứu.** Admin quản lý hồ sơ qua `StudentsPage` và biểu mẫu dùng chung `SchoolRecords`. GVCN truy cập từ `HomeroomPage` qua `listHomeroomStudents`. Máy chủ kiểm tra quyền xem học sinh trước khi `StudentService.listForHomeroom` chuyển thông tin tài khoản, lớp và ngày cho `StudentRepository` để giới hạn kết quả.

**Xếp lớp và chuyển lớp.** `EnrollmentDialog` dùng chung API cho lịch sử và yêu cầu cập nhật. `enrollmentRouter` khai báo riêng thao tác chuyển lớp. `EnrollmentService` thực hiện các kiểm tra trong phạm vi giao dịch do `EnrollmentRepository.withEnrollmentContext` cung cấp. Các truy vấn kiểm tra chồng thời gian và ảnh hưởng đến buổi đã chốt được thực hiện trước khi thay đổi giai đoạn học.

**Liên kết dữ liệu.** `XEP_LOP` tham chiếu học sinh và lớp. Khóa ngoại ghép từ `CHI_TIET_DIEM_DANH` đến `XEP_LOP` ràng buộc lần xếp, học sinh và lớp. Một khóa ghép khác đối chiếu buổi với lớp, tránh gắn kết quả vào buổi của lớp khác.

### 4.3.5 Quản lý giáo viên và phân công chủ nhiệm

UC06 quản lý hồ sơ giáo viên, còn UC07 quản lý từng khoảng thời gian giáo viên phụ trách lớp. Hai nhóm cùng thuộc module giáo viên và sử dụng các đối tượng truy cập dữ liệu riêng.

![Các gói giáo viên và phân công chủ nhiệm](documentation/report/4.3-package-design/svg/4.3.5-teachers.svg)

*Hình 4.3.5. Các gói giáo viên và phân công chủ nhiệm*

**Giao diện.** Trang hồ sơ dùng `SchoolRecords` cho các thao tác danh mục. Trong màn hình chủ nhiệm, `ClassSelection` xác định phạm vi lớp, `History` trình bày các giai đoạn và `HomeroomDialog` tiếp nhận thông tin phân công hoặc thay người. Các thành phần này dùng chung API hồ sơ trường học.

**Xử lý phân công.** `teacherRouter` đăng ký router dùng chung cho hồ sơ và gắn `homeroomRouter` cho phân công. `TeacherRepository` tra cứu liên kết với tài khoản. `HomeroomService` dùng `withClassroom` và `listPeriods` của `HomeroomRepository` để kiểm tra lịch hiệu lực trong phạm vi lớp. Khi thay người, ngày kết thúc cũ được chuyển sang giai đoạn mới và hai thay đổi được ghi trong cùng giao dịch.

**Xuất danh sách.** Yêu cầu xuất đi qua `managementRouter`. Hàm `exportHomeroom` nhận `ClassroomRepository` và gọi `list` với năm học, ngày xem trước khi lọc và tạo tệp. Nhánh này sử dụng dữ liệu tổng hợp của lớp thay vì tự xác định lại giáo viên phụ trách.

### 4.3.6 Quản lý điểm danh

UC08 kết hợp dữ liệu tạm trên giao diện với dữ liệu đã lưu theo lớp, ngày và buổi. Hai phạm vi cần kiểm soát riêng là thay đổi chưa lưu trong trình duyệt và xung đột khi nhiều phiên cùng cập nhật kết quả.

![Các gói quản lý điểm danh học sinh](documentation/report/4.3-package-design/svg/4.3.6-attendance.svg)

*Hình 4.3.6. Các gói quản lý điểm danh học sinh*

**Chọn lớp và giữ bản nháp.** `AttendancePage` dùng hook cục bộ `useRows` để lấy năm, lớp hoặc danh sách phân công. Hàm `assigned` kiểm tra thời gian phụ trách. `AttendancePanel` giữ các dòng đang sửa và cung cấp `allowChange` qua tham chiếu do `Dashboard.jsx` quản lý. `useNavigationGuard` kiểm tra tham chiếu này khi chuyển trang. Hàm `fillPresent` chỉ điền các dòng trống trên giao diện, chưa tạo yêu cầu lưu.

**Truy vấn và phân quyền.** `getAttendanceScope` tải danh sách theo buổi. Thành phần `History` dùng `getAttendanceHistory` để lấy các thay đổi đã ghi. `updateAttendance` gửi yêu cầu lưu, chốt hoặc mở khóa. `attendanceRouter` kiểm tra phiên, áp dụng quyền tương ứng và giới hạn thao tác mở khóa cho Admin. Hàm do `createAttendanceController` tạo ra chuẩn hóa mã lớp và gọi phương thức của `AttendanceService`.

**Giao dịch và nhật ký.** Khi ghi, dịch vụ đối chiếu lần xếp lớp, kết quả trước đó và trạng thái buổi trong phạm vi `AttendanceRepository.withScope`. Repository mở giao dịch, khóa dữ liệu liên quan, ghi thay đổi và gọi `log` trên cùng kết nối. Nếu phát hiện xung đột, giao dịch được hoàn tác. Chốt hoặc mở khóa tác động đến trạng thái của `BUOI_DIEM_DANH`, trong khi kết quả từng học sinh nằm ở `CHI_TIET_DIEM_DANH`.

**Liên kết với dữ liệu trường học.** Danh sách học sinh được xác định từ `XEP_LOP` theo ngày học. `PHAN_CONG_CHU_NHIEM` giới hạn phạm vi lớp của GVCN. Lịch sử thao tác được tra cứu từ nhật ký theo đối tượng và mã buổi, kèm thông tin tài khoản thực hiện.

### 4.3.7 Theo dõi tổng quan, thống kê và báo cáo

UC09 kết hợp ba nguồn dữ liệu phục vụ trang tổng quan, thông báo và báo cáo. Các thành phần cùng sử dụng dữ liệu trường học nhưng tổng hợp theo ngày xem, thời gian phân công hoặc khoảng báo cáo.

![Các gói tổng quan, thông báo và báo cáo chuyên cần](documentation/report/4.3-package-design/svg/4.3.7-reports.svg)

*Hình 4.3.7. Các gói tổng quan, thông báo và báo cáo chuyên cần*

**Tổng quan và thông báo.** `AdminOverview` chuyển chỉ số tổng hợp cho `OverviewCharts`. `HeaderActions` lấy hồ sơ và thông báo qua đường dẫn riêng. Hai yêu cầu do `dashboardRouter` tiếp nhận. `NotificationService.header` đọc hồ sơ và buổi cần xử lý từ `NotificationRepository`, sau đó sử dụng thêm `DashboardService.overview` cho phần công việc quản trị.

**Phụ thuộc giữa các gói.** `DashboardRepository` nhận `ClassroomRepository` khi ứng dụng khởi tạo. Phương thức `findOverview` truyền năm, ngày và kết nối đang dùng cho `ClassroomRepository.list`. Do đó, số liệu lớp và giáo viên chủ nhiệm trên trang tổng quan được xác định theo cùng mốc thời gian.

**Báo cáo và Excel.** Trong `Reports`, bộ lọc và bảng kết quả dùng `Load` và `Download` để gửi yêu cầu. `ReportRepository` truy vấn các buổi đã chốt trong phạm vi phân công. `ReportService` tổng hợp theo học sinh, lớp và khối. Cả đường dẫn trả JSON và đường dẫn xuất Excel dùng `ReportService.report`. Hàm `exportReport` nhận dữ liệu đã tổng hợp để tạo tệp.

### 4.3.8 Nhật ký thao tác và nhập dữ liệu

UC10 và UC11 có cùng điểm kiểm tra quyền quản trị nhưng sử dụng hai cách truy cập dữ liệu. Tra cứu nhật ký đọc dữ liệu có sẵn, còn nhập hồ sơ kết hợp kiểm tra trong bộ nhớ và ghi hàng loạt trong một giao dịch.

![Các gói nhật ký thao tác và nhập hồ sơ Excel](documentation/report/4.3-package-design/svg/4.3.8-utilities.svg)

*Hình 4.3.8. Các gói nhật ký thao tác và nhập hồ sơ Excel*

**Giao diện và quyền truy cập.** `Logs` và `ImportPage` là hai thành phần độc lập trong cùng module. `Logs` dùng `Load` để phân trang. `ImportPage` dùng `Download` để lấy mẫu và gửi tệp qua API quản trị. Máy chủ gắn cả hai router sau các bước kiểm tra phiên và quyền Admin.

**Tra cứu nhật ký.** `auditRouter` gọi trực tiếp `AuditLogRepository.logs`. Truy vấn kết hợp nhật ký với tài khoản, lọc theo từ khóa và trả về trạng thái trước và sau thay đổi. Mã đối tượng trong nhật ký phục vụ truy vết nhiều loại dữ liệu và không phải khóa ngoại đến từng bảng nghiệp vụ.

**Nhập hồ sơ.** `importRouter` gọi `template` để tạo mẫu hoặc `importWorkbook` để xử lý tệp. `readRows` đọc dữ liệu bằng ExcelJS và sử dụng `StudentService.save` hoặc `TeacherService.save` với đối tượng chỉ trả về dòng đã kiểm tra. Nhờ đó, bước kiểm tra không ghi từng hồ sơ vào MySQL.

**Ghi dữ liệu.** `PermissionRepository.runAsAdmin` cung cấp kết nối giao dịch. `importWorkbook` thực thi SQL trực tiếp để đối chiếu mã và chèn hồ sơ theo loại tệp. Nhật ký được ghi bằng `PermissionRepository.log` trên cùng kết nối. Hai mũi tên đến bảng học sinh và giáo viên biểu thị hai nhánh lựa chọn theo loại hồ sơ.

---

[Bản xem trước A4](documentation/report/4.3-package-design/preview.pdf) · [Hướng dẫn và tệp PlantUML](documentation/report/4.3-package-design/README.md) · [Bảng đối chiếu](documentation/report/4.3-package-design/source-mapping.md) · [Bản trước](documentation/report/4.3-package-design/previous.zip)
