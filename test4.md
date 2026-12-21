## 4.3 Thiết kế chi tiết các gói

### 4.3.1 Tổng quan kiến trúc hệ thống

Hệ thống gồm giao diện React chạy với Vite, máy chủ Express trên Node.js và cơ sở dữ liệu MySQL. Sơ đồ tổng hợp các phụ thuộc chính của 11 Use Case, từ nơi người dùng thao tác đến nơi lưu dữ liệu.

![Kiến trúc các gói của website quản lý trường THPT](documentation/report/4.3-package-design/svg/4.3.1-overview.svg)

*Hình 4.3.1. Kiến trúc các gói của website quản lý trường THPT*

**Gói giao diện.** `App.jsx` và `Dashboard.jsx` chọn màn hình theo trạng thái đăng nhập và mục điều hướng. `navigation.js` khai báo các nhóm chức năng. Các thành phần trong `components` sử dụng các hàm gọi HTTP của `api`. Hook `useNavigationGuard.js` hỗ trợ kiểm soát việc rời màn hình khi còn thay đổi chưa lưu.

**Gói máy chủ.** `app.js` khởi tạo dịch vụ, cung cấp các đối tượng truy cập dữ liệu và đăng ký router dưới `/api`. Các module `auth` và `accounts` cung cấp thông tin phiên, vai trò và quyền cho các nhóm nghiệp vụ. Các gói `shared/http`, `shared/validators` và `shared/errors` chuẩn hóa xử lý yêu cầu, kiểm tra đầu vào và biểu diễn lỗi.

**Gói dữ liệu.** `config/database.js` cung cấp `getPool()` qua `mysql2/promise`. Các thành phần truy cập dữ liệu sử dụng kết nối từ pool để thực thi SQL trên các bảng định nghĩa trong `database/schema.sql`. Mã nguồn hiện tại không sử dụng Prisma.

Trong các hình, mũi tên nét đứt hướng từ thành phần sử dụng đến thành phần được sử dụng. Qua ranh giới giao diện và máy chủ, quan hệ này biểu thị lời gọi HTTP. Các tên trong cùng một ô được nhóm theo trách nhiệm. Các bảng dưới MySQL là dữ liệu chính của từng nghiệp vụ.

### 4.3.2 Xác thực, tài khoản và phân quyền

UC01 và UC02 dùng chung thông tin tài khoản nhưng có ba nhóm yêu cầu riêng cho phiên đăng nhập, quản trị tài khoản và cấu hình quyền.

![Các gói xác thực và quản lý quyền truy cập](documentation/report/4.3-package-design/svg/4.3.2-auth-authorization.svg)

*Hình 4.3.2. Các gói xác thực và quản lý quyền truy cập*

**Giao diện.** `LoginPage.jsx` và `ProtectedDashboard.jsx` dùng `auth.js` để đăng nhập, kiểm tra phiên và đăng xuất. `Accounts.jsx` chứa `PasswordPage` và `Accounts`, sử dụng `management.js`. `UserPermissionsPage.jsx` gửi yêu cầu qua `school-records.js` đến `/api/permissions`.

**Xác thực.** `auth.routes.js` chuyển yêu cầu đến các hàm do `createAuthController` cung cấp. `AuthService` đối chiếu thông tin tài khoản qua `AccountRepository`. Các hàm trong `session.service.js` truy cập trực tiếp pool để tạo, đọc hoặc thu hồi phiên. Khi kiểm tra phiên, middleware lấy quyền GVCN từ `PermissionRepository`.

**Tài khoản và quyền.** `account.routes.js` được gắn dưới `/api/management`, còn `permission.routes.js` được gắn dưới `/api`. `AccountService` dùng lại các hàm xác thực và quản lý phiên. `PermissionService` quản lý quyền theo vai trò và việc gán vai trò. Hai dịch vụ sử dụng `PermissionRepository` để kiểm tra quyền quản trị và ghi nhận thay đổi.

### 4.3.3 Quản lý năm học, học kỳ và lớp học

UC03 tập trung các chức năng tổ chức năm học trong module `academics`. Ba nhánh xử lý chính gồm quản lý năm, quản lý các danh mục thuộc năm và chỉ định năm hiện hành.

![Các gói tổ chức năm học, học kỳ và lớp học](documentation/report/4.3-package-design/svg/4.3.3-school-management.svg)

*Hình 4.3.3. Các gói tổ chức năm học, học kỳ và lớp học*

**Giao diện.** `AcademicYearsPage.jsx` dùng `academic-years.js` để quản lý năm và `management.js` khi chỉ định năm hiện hành. `Semesters.jsx` dùng biểu mẫu chung `SchoolRecords.jsx`. `ClassroomsPage.jsx` lấy danh sách năm và lọc lớp theo năm đã chọn.

**Xử lý nghiệp vụ.** `academics.routes.js` gắn router năm học với `academic-year.controller.js` và `AcademicYearService`. Với học kỳ và lớp, hàm `recordRouter` trong `record.routes.js` tiếp nhận các thao tác dùng chung và chuyển cho `SemesterService` hoặc `ClassroomService`. Thao tác chỉ định năm đi qua `current-year.routes.js` và `CurrentYearService`.

**Dữ liệu.** Các Repository của năm, học kỳ và lớp thao tác trên cùng khóa năm học. `AcademicYearRepository` phối hợp tạo năm, học kỳ và lớp sao chép trong cùng giao dịch. `CurrentYearService` sử dụng `PermissionRepository` để thực hiện cập nhật có kiểm soát và ghi nhật ký.

### 4.3.4 Quản lý học sinh và xếp lớp

UC04 và UC05 cùng sử dụng hồ sơ học sinh. Module `students` tách dữ liệu cá nhân khỏi các giai đoạn học tại từng lớp để tra cứu danh sách theo ngày.

![Các gói hồ sơ học sinh và lịch sử xếp lớp](documentation/report/4.3-package-design/svg/4.3.4-students.svg)

*Hình 4.3.4. Các gói hồ sơ học sinh và lịch sử xếp lớp*

**Giao diện.** `StudentsPage.jsx` dùng `SchoolRecords.jsx` cho danh sách và biểu mẫu, đồng thời mở `EnrollmentDialog.jsx` cho xếp lớp và chuyển lớp. GVCN xem danh sách từ `HomeroomPage.jsx` qua `listHomeroomStudents`. Các yêu cầu này cùng sử dụng `school-records.js`.

**Định tuyến và dịch vụ.** `student.routes.js` phân biệt truy cập hồ sơ của Admin với `/api/homeroom/students` của GVCN. `enrollment.routes.js` sử dụng `recordRouter` cho các thao tác trên lịch sử xếp lớp và khai báo riêng đường dẫn `/transfer`. `StudentService` và `EnrollmentService` dùng chung kiểm tra ngày trong `date.validator.js`.

**Dữ liệu.** `StudentRepository` truy vấn hồ sơ và danh sách theo phạm vi. `EnrollmentService` sử dụng `EnrollmentRepository.withEnrollmentContext` để kiểm tra lớp, thời gian và dữ liệu điểm danh trong cùng giao dịch. Khi chuyển lớp, bản ghi cũ được kết thúc trước khi tạo giai đoạn tiếp theo.

### 4.3.5 Quản lý giáo viên và phân công chủ nhiệm

UC06 và UC07 được triển khai trong module `teachers`. Hồ sơ giáo viên và phân công theo lớp có các dịch vụ riêng, trong khi danh sách phân công xuất Excel dùng lại truy vấn lớp học.

![Các gói quản lý giáo viên và phân công chủ nhiệm](documentation/report/4.3-package-design/svg/4.3.5-teachers.svg)

*Hình 4.3.5. Các gói quản lý giáo viên và phân công chủ nhiệm*

**Giao diện.** `TeachersPage.jsx` sử dụng `SchoolRecords.jsx` để quản lý hồ sơ. `HomeroomPage.jsx` kết hợp `ClassSelection.jsx` để chọn lớp và `HomeroomDialog.jsx` để nhập thời gian phân công. `school-records.js` phục vụ truy vấn và cập nhật, còn `management.js` tải tệp phân công.

**Dịch vụ và dữ liệu.** `teacher.routes.js` đăng ký `recordRouter` với `TeacherService` và gắn `homeroomRouter` với `HomeroomService`. `TeacherRepository` truy cập hồ sơ và tài khoản liên kết. `HomeroomService` dùng `HomeroomRepository.withClassroom` để kiểm tra lịch của lớp, kết thúc phân công cũ và ghi phân công thay thế trong cùng giao dịch.

**Xuất dữ liệu.** `management.routes.js` chuyển yêu cầu `/api/management/homeroom/excel` cho `exportHomeroom` trong `export.service.js`. Hàm này nhận `ClassroomRepository` do `app.js` cung cấp và lấy danh sách theo điều kiện lọc.

### 4.3.6 Quản lý điểm danh

UC08 tập trung vào hai đối tượng dữ liệu gồm buổi điểm danh và kết quả từng học sinh. Các thao tác tra cứu, lưu, chốt và mở khóa dùng chung module `attendance`.

![Các gói ghi nhận và quản lý buổi điểm danh](documentation/report/4.3-package-design/svg/4.3.6-attendance.svg)

*Hình 4.3.6. Các gói ghi nhận và quản lý buổi điểm danh*

**Giao diện.** `AttendancePage.jsx` quản lý phạm vi lớp, ngày và buổi. `AttendancePanel.jsx` giữ thay đổi chưa lưu và gọi `getAttendanceScope`, `getAttendanceHistory` hoặc `updateAttendance` trong `school-records.js`.

**Bảo vệ và điều phối yêu cầu.** `attendance.routes.js` dùng middleware từ `auth.controller.js` để kiểm tra phiên và quyền theo từng đường dẫn. `createAttendanceController` tạo hàm xử lý, chuẩn hóa mã định danh qua `input.validator.js` và gọi phương thức tương ứng của `AttendanceService`.

**Dữ liệu.** `AttendanceService` kiểm tra ngày, quyền theo phân công, học sinh thuộc lớp và trạng thái buổi. `AttendanceRepository` cung cấp dữ liệu hiện tại để phát hiện xung đột, sau đó ghi kết quả và lịch sử trong giao dịch. Phương thức `unlock` cập nhật trạng thái buổi và ghi nhật ký, giữ nguyên chi tiết từng học sinh.

### 4.3.7 Theo dõi tổng quan, thống kê và báo cáo

UC09 sử dụng ba module `dashboard`, `notifications` và `reports`. Mỗi module tổng hợp dữ liệu theo phạm vi riêng của màn hình và quyền người dùng.

![Các gói tổng quan, thông báo và báo cáo chuyên cần](documentation/report/4.3-package-design/svg/4.3.7-reports.svg)

*Hình 4.3.7. Các gói tổng quan, thông báo và báo cáo chuyên cần*

**Tổng quan và thông báo.** `AdminOverview.jsx` tải số liệu từ `/api/dashboard/overview` để trình bày qua `OverviewCharts.jsx`. `HeaderActions.jsx` lấy hồ sơ và thông báo qua `/api/dashboard/header`. Cả hai đường dẫn được khai báo trong `dashboard.routes.js`.

**Phối hợp dữ liệu.** `DashboardService` sử dụng `DashboardRepository` để tổng hợp chỉ số của trường. `NotificationService` lấy hồ sơ và các buổi cần xử lý từ `NotificationRepository`. Với Admin, dịch vụ này gọi thêm `DashboardService.overview` để lấy các công việc liên quan đến lớp và học sinh.

**Báo cáo.** `Reports.jsx` dùng các thành phần trong `Common.jsx` để tải dữ liệu và xuất tệp qua `management.js`. `report.routes.js` dùng `ReportService` và `ReportRepository` cho cả bảng trên màn hình lẫn tệp tải xuống. `exportReport` nhận kết quả đã tổng hợp, nhờ đó hai đầu ra dùng chung phạm vi phân công và quy tắc chỉ tính buổi đã chốt.

### 4.3.8 Nhật ký thao tác và nhập dữ liệu

UC10 và UC11 dùng chung `Utilities.jsx` và router quản trị. Hai nhánh có cách truy cập dữ liệu khác nhau do tra cứu chỉ đọc bản ghi, còn nhập hồ sơ cần kiểm tra và ghi nhiều dòng trong một giao dịch.

![Các gói tra cứu nhật ký và nhập hồ sơ từ Excel](documentation/report/4.3-package-design/svg/4.3.8-utilities.svg)

*Hình 4.3.8. Các gói tra cứu nhật ký và nhập hồ sơ từ Excel*

**Giao diện và phân quyền.** `Logs` và `ImportPage` sử dụng `Common.jsx` và `management.js`. Trong `management.routes.js`, kiểm tra phiên được áp dụng trước khi xử lý yêu cầu. Kiểm tra Admin được đặt trước hai router nhật ký và nhập tệp.

**Nhật ký.** `audit-log.routes.js` gọi trực tiếp `AuditLogRepository.logs` để lọc, phân trang và nối `NHAT_KY_THAO_TAC` với `TAI_KHOAN`. Kết quả chứa thông tin người thực hiện cùng dữ liệu trước và sau thay đổi.

**Nhập Excel.** `import.routes.js` chuyển nội dung tệp đến `importWorkbook` trong `import.service.js`. Hàm chọn `StudentService` hoặc `TeacherService` để kiểm tra dòng theo loại hồ sơ. `PermissionRepository.runAsAdmin` cung cấp kết nối cho giao dịch. Mã SQL chèn hồ sơ nằm trong `import.service.js`, còn `PermissionRepository.log` ghi nhật ký trong cùng giao dịch.

---

[Tệp nguồn và hướng dẫn render](documentation/report/4.3-package-design/README.md) · [Đối chiếu với mã nguồn](documentation/report/4.3-package-design/source-mapping.md) · [Ảnh PNG](documentation/report/4.3-package-design/png/)
