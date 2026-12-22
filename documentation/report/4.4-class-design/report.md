## 4.4 Thiết kế chi tiết lớp

Phần này mô tả 29 lớp JavaScript và 38 module hỗ trợ các nhóm nghiệp vụ ở mục 4.3. Mỗi thẻ CRC gắn trách nhiệm với thành phần cộng tác. Bên dưới thẻ là chữ ký lấy từ mã nguồn, gồm cả tham số mặc định và tham số tách từ đối tượng. Các thành phần React viết bằng JSX đã được trình bày tại mục 4.3.

Các ký hiệu được đối chiếu với cấu trúc JavaScript. Dấu + chỉ thành viên công khai của lớp hoặc tên được xuất từ module. Dấu - dành cho thành viên riêng của lớp. Ký hiệu ~ đánh dấu khai báo nội bộ của tệp và [handler] đánh dấu hàm do hàm tạo bộ điều khiển cung cấp. Với module, các biến và hàm thuộc phạm vi tệp, không có constructor của lớp.

Kiểu sau dấu hai chấm chỉ xuất hiện khi xác định được từ mã. Promise biểu thị kết quả bất đồng bộ chưa xác định được kiểu giá trị bên trong. Kiểu Function ở thuộc tính getPool hoặc pool cho biết đối tượng giữ hàm lấy nhóm kết nối. Kiểu repository của StudentService và TeacherService tương ứng với cấu hình quản lý hồ sơ qua API. Khi kiểm tra dữ liệu Excel, hai dịch vụ nhận đối tượng thay thế có phương thức save (mục 4.5.8). Các hàm băm mật khẩu và chọn năm hiện hành được trình bày ở thẻ module riêng dù nằm cùng tệp với lớp dịch vụ.

### 4.4.1 Xác thực, tài khoản và phân quyền

#### AccountRepository

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `AccountRepository` | Tìm tài khoản theo tên đăng nhập hoặc tra lại tài khoản đang hoạt động theo mã của phiên. | `database.js` |

![AccountRepository](svg/01-account-repository.svg)

*Hình 4.4.1. Thiết kế lớp AccountRepository*

#### PermissionRepository

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `PermissionRepository` | Đọc quyền và vai trò, khóa dữ liệu quản trị trong giao dịch, cập nhật quyền và ghi nhật ký. | `database.js`, `input.validator.js` |

![PermissionRepository](svg/02-permission-repository.svg)

*Hình 4.4.2. Thiết kế lớp PermissionRepository*

#### account.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `account.routes.js` | Tách đổi mật khẩu cá nhân khỏi nhóm thao tác tài khoản chỉ dành cho Admin. | `express`, `input.validator.js`, `response.js`, `AccountService`, `auth.controller.js` |

![account.routes.js](svg/03-account-routes.svg)

*Hình 4.4.3. Thiết kế module account.routes.js*

#### permission.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `permission.routes.js` | Giới hạn danh sách vai trò, cấu hình quyền và gán vai trò cho quản trị viên. | `express`, `PermissionService`, `auth.controller.js` |

![permission.routes.js](svg/04-permission-routes.svg)

*Hình 4.4.4. Thiết kế module permission.routes.js*

#### AccountService

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `AccountService` | Cấp, sửa, khóa tài khoản và đổi mật khẩu. Phối hợp kiểm tra thông tin xác thực, thu hồi phiên và ghi nhật ký. | `PermissionRepository`, `AuthService`, `input.validator.js`, `session.service.js` |

![AccountService](svg/05-account-service.svg)

*Hình 4.4.5. Thiết kế lớp AccountService*

#### PermissionService

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `PermissionService` | Đối chiếu quyền trước khi cập nhật, kiểm tra quyền phụ thuộc và bảo đảm còn quản trị viên hoạt động khi đổi vai trò. | `PermissionRepository`, `record-error.js` |

![PermissionService](svg/06-permission-service.svg)

*Hình 4.4.6. Thiết kế lớp PermissionService*

#### auth.controller.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `auth.controller.js` | Tiếp nhận đăng nhập, đăng xuất và cung cấp middleware kiểm tra nguồn yêu cầu, phiên, vai trò và quyền. | `session.service.js`, `AuthService`, `AccountRepository`, `PermissionRepository`, `CurrentYearService` |

![auth.controller.js](svg/07-auth-controller.svg)

*Hình 4.4.7. Thiết kế module auth.controller.js*

#### auth.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `auth.routes.js` | Đăng ký đăng nhập, tra cứu phiên và đăng xuất với các hàm xác thực. | `express`, `auth.controller.js` |

![auth.routes.js](svg/08-auth-routes.svg)

*Hình 4.4.8. Thiết kế module auth.routes.js*

#### AuthService

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `AuthService` | Đối chiếu thông tin đăng nhập với tài khoản đang hoạt động và kiểm tra mật khẩu đã băm. | `AccountRepository`, `node:crypto` |

![AuthService](svg/09-auth-service.svg)

*Hình 4.4.9. Thiết kế lớp AuthService*

#### auth.service.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `auth.service.js` | Cung cấp hàm băm mật khẩu khi tạo tài khoản hoặc thay đổi mật khẩu. | `node:crypto`, `node:util` |

![auth.service.js](svg/10-auth-service.svg)

*Hình 4.4.10. Thiết kế module auth.service.js*

#### session.service.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `session.service.js` | Tạo mã phiên, lưu giá trị băm, tra cứu hạn sử dụng và thu hồi một hoặc toàn bộ phiên. | `node:crypto`, `database.js` |

![session.service.js](svg/11-session-service.svg)

*Hình 4.4.11. Thiết kế module session.service.js*

#### auth.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `auth.js` | Gửi yêu cầu đăng nhập, truy vấn phiên và đăng xuất từ trình duyệt. | `auth.routes.js` |

![auth.js](svg/12-auth.svg)

*Hình 4.4.12. Thiết kế module auth.js*

### 4.4.2 Quản lý năm học, học kỳ và lớp học

#### academic-year.controller.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `academic-year.controller.js` | Tiếp nhận dữ liệu HTTP, chuyển mã năm và thông tin người thao tác cho dịch vụ, trả mã trạng thái cùng kết quả. | `AcademicYearService` |

![academic-year.controller.js](svg/13-academic-year-controller.svg)

*Hình 4.4.13. Thiết kế module academic-year.controller.js*

#### AcademicYearRepository

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `AcademicYearRepository` | Kiểm tra lịch giao nhau, ràng buộc sửa và xóa. Ghi năm, học kỳ và các lớp sao chép trong cùng giao dịch. | `PermissionRepository`, `CurrentYearService`, `current-year.service.js`, `input.validator.js` |

![AcademicYearRepository](svg/14-academic-year-repository.svg)

*Hình 4.4.14. Thiết kế lớp AcademicYearRepository*

#### ClassroomRepository

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `ClassroomRepository` | Tổng hợp sĩ số, giáo viên phụ trách và chi tiết lớp theo ngày. Kiểm tra ràng buộc trước khi sửa hoặc xóa lớp. | `database.js`, `PermissionRepository`, `current-year.service.js`, `record-error.js` |

![ClassroomRepository](svg/15-classroom-repository.svg)

*Hình 4.4.15. Thiết kế lớp ClassroomRepository*

#### SemesterRepository

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `SemesterRepository` | Khóa năm học khi ghi, đọc và cập nhật các học kỳ thuộc năm đã chọn. | `database.js` |

![SemesterRepository](svg/16-semester-repository.svg)

*Hình 4.4.16. Thiết kế lớp SemesterRepository*

#### academic-year.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `academic-year.routes.js` | Khởi tạo dịch vụ, kho dữ liệu và bộ điều khiển cho các thao tác năm học. | `express`, `database.js`, `academic-year.controller.js`, `AcademicYearRepository`, `AcademicYearService` |

![academic-year.routes.js](svg/17-academic-year-routes.svg)

*Hình 4.4.17. Thiết kế module academic-year.routes.js*

#### academics.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `academics.routes.js` | Gắn các router năm, học kỳ và lớp cùng nhánh xem chi tiết và xuất lớp. | `express`, `database.js`, `record.routes.js`, `academic-year.routes.js`, `SemesterRepository`, `SemesterService`, `ClassroomService`, `input.validator.js`, `response.js`, `classroom-export.service.js`, `auth.controller.js`, `ClassroomRepository` |

![academics.routes.js](svg/18-academics-routes.svg)

*Hình 4.4.18. Thiết kế module academics.routes.js*

#### current-year.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `current-year.routes.js` | Chuyển yêu cầu chỉ định năm hiện hành cho dịch vụ đồng bộ. | `express`, `input.validator.js`, `response.js`, `CurrentYearService` |

![current-year.routes.js](svg/19-current-year-routes.svg)

*Hình 4.4.19. Thiết kế module current-year.routes.js*

#### AcademicYearService

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `AcademicYearService` | Kiểm tra mã và lịch năm học, tính khoảng thời gian hai học kỳ nếu được chọn, chuyển dữ liệu cho thao tác lưu. | `AcademicYearRepository`, `date.validator.js` |

![AcademicYearService](svg/20-academic-year-service.svg)

*Hình 4.4.20. Thiết kế lớp AcademicYearService*

#### ClassroomService

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `ClassroomService` | Kiểm tra thông tin lớp, chuẩn hóa yêu cầu tra cứu theo ngày, lưu và xóa lớp học. | `ClassroomRepository`, `record-error.js`, `date.validator.js` |

![ClassroomService](svg/21-classroom-service.svg)

*Hình 4.4.21. Thiết kế lớp ClassroomService*

#### CurrentYearService

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `CurrentYearService` | Đối chiếu ngày hiện tại với các năm học, đồng bộ cờ hiện hành và xử lý lựa chọn của quản trị viên. | `PermissionRepository`, `input.validator.js`, `current-year.service.js` |

![CurrentYearService](svg/22-current-year-service.svg)

*Hình 4.4.22. Thiết kế lớp CurrentYearService*

#### current-year.service.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `current-year.service.js` | Xác định ngày theo giờ Việt Nam và lựa chọn năm học phù hợp từ danh sách. | Không có cộng tác trực tiếp với lớp nghiệp vụ khác. |

![current-year.service.js](svg/23-current-year-service.svg)

*Hình 4.4.23. Thiết kế module current-year.service.js*

#### SemesterService

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `SemesterService` | Kiểm tra số học kỳ, ngày đầu và cuối, phạm vi năm và thứ tự giữa hai học kỳ. | `SemesterRepository`, `record-error.js`, `date.validator.js` |

![SemesterService](svg/24-semester-service.svg)

*Hình 4.4.24. Thiết kế lớp SemesterService*

#### classroom-export.service.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `classroom-export.service.js` | Lọc danh sách lớp theo các tiêu chí trên màn hình và tạo tệp Excel. | `exceljs`, `export.service.js`, `record-error.js`, `ClassroomService` |

![classroom-export.service.js](svg/25-classroom-export-service.svg)

*Hình 4.4.25. Thiết kế module classroom-export.service.js*

#### academic-years.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `academic-years.js` | Chuyển yêu cầu đọc, lưu và xóa năm học từ giao diện tới API. | `academic-year.routes.js` |

![academic-years.js](svg/26-academic-years.svg)

*Hình 4.4.26. Thiết kế module academic-years.js*

### 4.4.3 Quản lý học sinh và xếp lớp

#### EnrollmentRepository

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `EnrollmentRepository` | Khóa dữ liệu trong giao dịch xếp lớp, kiểm tra chồng thời gian, đóng giai đoạn cũ và ghi lần xếp mới cùng nhật ký. | `database.js` |

![EnrollmentRepository](svg/27-enrollment-repository.svg)

*Hình 4.4.27. Thiết kế lớp EnrollmentRepository*

#### StudentRepository

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `StudentRepository` | Lọc học sinh theo hồ sơ và lịch sử lớp. Đối chiếu phân công của giáo viên khi lấy danh sách theo ngày. | `database.js`, `current-year.service.js` |

![StudentRepository](svg/28-student-repository.svg)

*Hình 4.4.28. Thiết kế lớp StudentRepository*

#### enrollment.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `enrollment.routes.js` | Cung cấp lịch sử xếp lớp, tạo lần học và chuyển lớp theo mã học sinh. | `express`, `input.validator.js`, `record.routes.js`, `EnrollmentService` |

![enrollment.routes.js](svg/29-enrollment-routes.svg)

*Hình 4.4.29. Thiết kế module enrollment.routes.js*

#### student.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `student.routes.js` | Phân biệt danh sách lớp chủ nhiệm với hồ sơ toàn trường và yêu cầu xuất Excel. | `express`, `input.validator.js`, `record.routes.js`, `response.js`, `export.service.js`, `StudentService`, `auth.controller.js` |

![student.routes.js](svg/30-student-routes.svg)

*Hình 4.4.30. Thiết kế module student.routes.js*

#### EnrollmentService

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `EnrollmentService` | Kiểm tra thời gian học, lớp nguồn và đích, phát hiện các buổi điểm danh bị ảnh hưởng trước khi chuyển lớp. | `EnrollmentRepository`, `date.validator.js`, `record-error.js` |

![EnrollmentService](svg/31-enrollment-service.svg)

*Hình 4.4.31. Thiết kế lớp EnrollmentService*

#### StudentService

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `StudentService` | Chuẩn hóa hồ sơ học sinh, kiểm tra mã, ngày sinh và dữ liệu cá nhân. Giới hạn tra cứu theo lớp chủ nhiệm. | `StudentRepository`, `date.validator.js`, `record-error.js` |

![StudentService](svg/32-student-service.svg)

*Hình 4.4.32. Thiết kế lớp StudentService*

### 4.4.4 Quản lý giáo viên và phân công chủ nhiệm

#### HomeroomRepository

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `HomeroomRepository` | Khóa lớp và giáo viên, đọc các giai đoạn phân công, lưu lịch sử thay người cùng nhật ký. | `database.js` |

![HomeroomRepository](svg/33-homeroom-repository.svg)

*Hình 4.4.33. Thiết kế lớp HomeroomRepository*

#### TeacherRepository

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `TeacherRepository` | Tra cứu giáo viên và tài khoản liên kết. Ghi hồ sơ và kiểm tra ràng buộc khi xóa. | `database.js` |

![TeacherRepository](svg/34-teacher-repository.svg)

*Hình 4.4.34. Thiết kế lớp TeacherRepository*

#### homeroom.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `homeroom.routes.js` | Tra cứu theo phiên, giới hạn lập và thay đổi phân công cho Admin. | `express`, `HomeroomService`, `auth.controller.js` |

![homeroom.routes.js](svg/35-homeroom-routes.svg)

*Hình 4.4.35. Thiết kế module homeroom.routes.js*

#### teacher.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `teacher.routes.js` | Gắn các thao tác hồ sơ giáo viên và router phân công chủ nhiệm. | `express`, `database.js`, `record.routes.js`, `TeacherRepository`, `TeacherService`, `HomeroomRepository`, `HomeroomService`, `homeroom.routes.js`, `auth.controller.js` |

![teacher.routes.js](svg/36-teacher-routes.svg)

*Hình 4.4.36. Thiết kế module teacher.routes.js*

#### HomeroomService

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `HomeroomService` | Xác định phạm vi tra cứu theo vai trò, kiểm tra khoảng phân công và thời điểm thay giáo viên. | `HomeroomRepository`, `date.validator.js`, `record-error.js` |

![HomeroomService](svg/37-homeroom-service.svg)

*Hình 4.4.37. Thiết kế lớp HomeroomService*

#### TeacherService

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `TeacherService` | Kiểm tra mã, họ tên, email và điện thoại trước khi chuyển yêu cầu lưu hồ sơ giáo viên. | `TeacherRepository`, `record-error.js` |

![TeacherService](svg/38-teacher-service.svg)

*Hình 4.4.38. Thiết kế lớp TeacherService*

### 4.4.5 Quản lý điểm danh

#### attendance.controller.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `attendance.controller.js` | Tạo hàm xử lý theo tên nghiệp vụ, đọc phạm vi từ truy vấn hoặc nội dung yêu cầu và bổ sung các cờ quyền cho giao diện. | `input.validator.js`, `AttendanceService` |

![attendance.controller.js](svg/39-attendance-controller.svg)

*Hình 4.4.39. Thiết kế module attendance.controller.js*

#### AttendanceRepository

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `AttendanceRepository` | Đọc danh sách đúng ngày học, quản lý giao dịch của buổi, ghi kết quả từng học sinh, trạng thái buổi và lịch sử thay đổi. | `database.js` |

![AttendanceRepository](svg/40-attendance-repository.svg)

*Hình 4.4.40. Thiết kế lớp AttendanceRepository*

#### attendance.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `attendance.routes.js` | Kiểm tra quyền từng loại thao tác và gắn tên phương thức với hàm xử lý buổi. | `express`, `attendance.controller.js`, `auth.controller.js` |

![attendance.routes.js](svg/41-attendance-routes.svg)

*Hình 4.4.41. Thiết kế module attendance.routes.js*

#### AttendanceService

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `AttendanceService` | Xác định quyền theo ngày và lớp, kiểm tra dữ liệu cũ để phát hiện xung đột, điều phối lưu, chốt, mở khóa và tra cứu lịch sử. | `AttendanceRepository`, `date.validator.js`, `record-error.js` |

![AttendanceService](svg/42-attendance-service.svg)

*Hình 4.4.42. Thiết kế lớp AttendanceService*

#### useNavigationGuard.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `useNavigationGuard.js` | Kiểm tra thay đổi chưa lưu qua tham chiếu đến bảng điểm danh khi chuyển trang hoặc di chuyển trong lịch sử trình duyệt. | `react`, `AttendancePanel.jsx` |

![useNavigationGuard.js](svg/43-use-navigation-guard.svg)

*Hình 4.4.43. Thiết kế module useNavigationGuard.js*

### 4.4.6 Theo dõi tổng quan, thống kê và báo cáo

#### DashboardRepository

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `DashboardRepository` | Đọc dữ liệu tổng quan trong cùng kết nối và dùng lại truy vấn danh sách lớp theo ngày. | `database.js`, `ClassroomRepository` |

![DashboardRepository](svg/44-dashboard-repository.svg)

*Hình 4.4.44. Thiết kế lớp DashboardRepository*

#### dashboard.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `dashboard.routes.js` | Tách dữ liệu phần đầu trang theo phiên và tổng quan toàn trường của Admin. | `express`, `DashboardService`, `NotificationService`, `auth.controller.js` |

![dashboard.routes.js](svg/45-dashboard-routes.svg)

*Hình 4.4.45. Thiết kế module dashboard.routes.js*

#### DashboardService

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `DashboardService` | Tổng hợp chỉ số toàn trường, tiến độ điểm danh và công việc cần xử lý theo ngày. | `DashboardRepository` |

![DashboardService](svg/46-dashboard-service.svg)

*Hình 4.4.46. Thiết kế lớp DashboardService*

#### export.service.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `export.service.js` | Tạo trang tính và xuất danh sách học sinh, phân công hoặc báo cáo từ dữ liệu đã lọc. | `record-error.js`, `date.validator.js`, `exceljs`, `ClassroomRepository`, `StudentService` |

![export.service.js](svg/47-export-service.svg)

*Hình 4.4.47. Thiết kế module export.service.js*

#### NotificationRepository

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `NotificationRepository` | Lấy hồ sơ của tài khoản và tìm các buổi cần nhắc theo phạm vi phân công. | `database.js` |

![NotificationRepository](svg/48-notification-repository.svg)

*Hình 4.4.48. Thiết kế lớp NotificationRepository*

#### NotificationService

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `NotificationService` | Kết hợp hồ sơ, buổi chưa hoàn tất và công việc quản trị theo vai trò của người đang đăng nhập. | `NotificationRepository`, `DashboardService` |

![NotificationService](svg/49-notification-service.svg)

*Hình 4.4.49. Thiết kế lớp NotificationService*

#### ReportRepository

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `ReportRepository` | Truy vấn lớp, học kỳ và kết quả buổi đã chốt trong khoảng ngày, giới hạn theo phân công khi cần. | `database.js` |

![ReportRepository](svg/50-report-repository.svg)

*Hình 4.4.50. Thiết kế lớp ReportRepository*

#### report.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `report.routes.js` | Dùng cùng kết quả tổng hợp cho bảng chuyên cần và tệp xuất. | `express`, `response.js`, `export.service.js`, `ReportService` |

![report.routes.js](svg/51-report-routes.svg)

*Hình 4.4.51. Thiết kế module report.routes.js*

#### ReportService

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `ReportService` | Xác định phạm vi người xem, kiểm tra bộ lọc, tổng hợp kết quả theo học sinh, lớp và khối. | `ReportRepository`, `date.validator.js`, `input.validator.js` |

![ReportService](svg/52-report-service.svg)

*Hình 4.4.52. Thiết kế lớp ReportService*

### 4.4.7 Nhật ký thao tác và nhập dữ liệu

#### AuditLogRepository

| Tên lớp | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `AuditLogRepository` | Nối nhật ký với tài khoản, tìm theo từ khóa và trả dữ liệu phân trang kèm thay đổi trước, sau. | `database.js` |

![AuditLogRepository](svg/53-audit-log-repository.svg)

*Hình 4.4.53. Thiết kế lớp AuditLogRepository*

#### audit-log.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `audit-log.routes.js` | Gọi trực tiếp kho nhật ký theo từ khóa và số trang. | `express`, `input.validator.js`, `response.js`, `AuditLogRepository` |

![audit-log.routes.js](svg/54-audit-log-routes.svg)

*Hình 4.4.54. Thiết kế module audit-log.routes.js*

#### import.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `import.routes.js` | Gửi mẫu và nhận tệp nhị phân để kiểm tra hoặc xác nhận lưu. | `express`, `response.js`, `import.service.js` |

![import.routes.js](svg/55-import-routes.svg)

*Hình 4.4.55. Thiết kế module import.routes.js*

#### import.service.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `import.service.js` | Đọc và kiểm tra tệp bằng ExcelJS, kiểm tra từng hồ sơ, đối chiếu mã trùng và thực thi SQL chèn dữ liệu trong giao dịch quản trị. | `export.service.js`, `exceljs`, `StudentService`, `TeacherService`, `input.validator.js`, `PermissionRepository` |

![import.service.js](svg/56-import-service.svg)

*Hình 4.4.56. Thiết kế module import.service.js*

### 4.4.8 Các thành phần dùng chung

#### database.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `database.js` | Khởi tạo nhóm kết nối mysql2/promise khi có yêu cầu đầu tiên và trả lại nhóm kết nối dùng chung. | `mysql2/promise`, `dotenv` |

![database.js](svg/57-database.svg)

*Hình 4.4.57. Thiết kế module database.js*

#### health.controller.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `health.controller.js` | Trả thông tin kiểm tra hoạt động HTTP. Kết quả này không xác nhận MySQL đang sẵn sàng. | Không có cộng tác trực tiếp với lớp nghiệp vụ khác. |

![health.controller.js](svg/58-health-controller.svg)

*Hình 4.4.58. Thiết kế module health.controller.js*

#### health.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `health.routes.js` | Cung cấp điểm kiểm tra hoạt động của máy chủ HTTP. | `express`, `health.controller.js` |

![health.routes.js](svg/59-health-routes.svg)

*Hình 4.4.59. Thiết kế module health.routes.js*

#### management.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `management.routes.js` | Gắn các router quản trị theo phạm vi quyền, áp dụng kiểm tra phiên trước kiểm tra Admin và phục vụ xuất phân công. | `response.js`, `export.service.js`, `express`, `account.routes.js`, `report.routes.js`, `import.routes.js`, `audit-log.routes.js`, `current-year.routes.js`, `auth.controller.js`, `ClassroomRepository` |

![management.routes.js](svg/60-management-routes.svg)

*Hình 4.4.60. Thiết kế module management.routes.js*

#### record-error.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `record-error.js` | Tạo đối tượng lỗi có trạng thái nghiệp vụ để lớp HTTP xử lý. | Không có cộng tác trực tiếp với lớp nghiệp vụ khác. |

![record-error.js](svg/61-record-error.svg)

*Hình 4.4.61. Thiết kế module record-error.js*

#### record.routes.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `record.routes.js` | Tạo router danh mục dùng chung, chuyển yêu cầu cho đối tượng dịch vụ được truyền vào và tôn trọng tùy chọn chỉ tạo mới. | `express`, `input.validator.js` |

![record.routes.js](svg/62-record-routes.svg)

*Hình 4.4.62. Thiết kế module record.routes.js*

#### response.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `response.js` | Bao hàm xử lý bất đồng bộ để trả kết quả JSON hoặc tệp bảng tính. | Không có cộng tác trực tiếp với lớp nghiệp vụ khác. |

![response.js](svg/63-response.svg)

*Hình 4.4.63. Thiết kế module response.js*

#### date.validator.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `date.validator.js` | Kiểm tra tính hợp lệ của ngày theo định dạng được máy chủ chấp nhận. | Không có cộng tác trực tiếp với lớp nghiệp vụ khác. |

![date.validator.js](svg/64-date-validator.svg)

*Hình 4.4.64. Thiết kế module date.validator.js*

#### input.validator.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `input.validator.js` | Kiểm tra điều kiện đầu vào, đọc mã định danh và số nguyên dương. | `record-error.js` |

![input.validator.js](svg/65-input-validator.svg)

*Hình 4.4.65. Thiết kế module input.validator.js*

#### management.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `management.js` | Gửi yêu cầu quản trị, hỗ trợ dữ liệu tệp và tải kết quả Excel. | `management.routes.js` |

![management.js](svg/66-management.svg)

*Hình 4.4.66. Thiết kế module management.js*

#### school-records.js

| Tên module | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |
|---|---|---|
| `school-records.js` | Gửi yêu cầu hồ sơ, danh sách học sinh lớp chủ nhiệm, phạm vi buổi, lịch sử và thay đổi điểm danh. | `student.routes.js`, `enrollment.routes.js`, `teacher.routes.js`, `attendance.routes.js`, `permission.routes.js`, `academics.routes.js`, `dashboard.routes.js` |

![school-records.js](svg/67-school-records.svg)

*Hình 4.4.67. Thiết kế module school-records.js*
