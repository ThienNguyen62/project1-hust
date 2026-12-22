## 4.5 Sơ đồ lớp chi tiết

Hình tổng quan thể hiện các lớp triển khai nghiệp vụ trên máy chủ. Bảy hình tiếp theo sử dụng cùng tên lớp, bổ sung các module giao tiếp và các phương thức tiêu biểu. Chữ ký đầy đủ, tham số mặc định và vị trí khai báo được trình bày tại [mục 4.4](../4.4-class-design/report.md). Ký hiệu (…) rút gọn danh sách tham số dài.

Đường liền có hướng biểu thị tham chiếu đối tượng được lưu trên thuộc tính. Mũi tên nét đứt biểu thị phụ thuộc qua lời gọi, import, kết nối hoặc API. Các module gọi HTTP được nối đến router tiếp nhận theo phạm vi nghiệp vụ. Mã nguồn hiện tại không khai báo quan hệ kế thừa giữa các lớp này. Việc tạo đối tượng bằng new hoặc nhận tham chiếu qua constructor chưa đủ để xác lập quan hệ toàn thể và bộ phận, nên các hình không sử dụng hình thoi.

### 4.5.1 Tổng quan kiến trúc hệ thống

Các đối tượng dịch vụ giữ tham chiếu đến đối tượng truy cập dữ liệu chuyên trách. Cách khởi tạo không hoàn toàn đồng nhất. Máy chủ truyền phần lớn cộng tác viên qua constructor, trong khi AccountService tự tạo AuthService từ đối tượng tài khoản nhận vào. Các lớp quản lý năm và lớp học cũng tạo đối tượng kiểm soát quyền bên trong constructor. Hình tổng quan giữ toàn bộ lớp nghiệp vụ và lược bỏ các chữ ký đã trình bày ở mục 4.4.

![Tổng quan kiến trúc hệ thống](svg/4.5.1-overview.svg)

*Hình 4.5.1. Sơ đồ tổng quan các lớp nghiệp vụ*

### 4.5.2 Xác thực, tài khoản và phân quyền

Phạm vi UC01, UC02. Khi đăng nhập, AuthService dùng AccountRepository để đối chiếu tài khoản. Middleware kiểm tra phiên đọc lại trạng thái và quyền, nên bộ quyền được lấy từ dữ liệu hiện hành. AccountService giữ AuthService để kiểm tra mật khẩu khi người dùng đổi thông tin xác thực. PermissionService dùng PermissionRepository để kiểm tra bộ quyền cũ và cập nhật trong phạm vi khóa quản trị.

![Xác thực, tài khoản và phân quyền](svg/4.5.2-auth-authorization.svg)

*Hình 4.5.2. Sơ đồ lớp của nhóm Xác thực, tài khoản và phân quyền*

### 4.5.3 Quản lý năm học, học kỳ và lớp học

Phạm vi UC03. AcademicYearService chuyển dữ liệu năm cùng các kỳ dự kiến sang AcademicYearRepository. Đối tượng này giữ CurrentYearService để đồng bộ năm ngay trong giao dịch. Với thao tác chỉ định riêng, currentYearRouter sử dụng dịch vụ năm hiện hành do máy chủ cung cấp. SemesterRepository khóa bản ghi năm khi kiểm tra lịch các kỳ. ClassroomRepository xác định sĩ số và người phụ trách theo ngày xem.

![Quản lý năm học, học kỳ và lớp học](svg/4.5.3-school-management.svg)

*Hình 4.5.3. Sơ đồ lớp của nhóm Quản lý năm học, học kỳ và lớp học*

### 4.5.4 Quản lý học sinh và xếp lớp

Phạm vi UC04, UC05. StudentService phục vụ cả hồ sơ toàn trường và danh sách thuộc phạm vi chủ nhiệm. EnrollmentService tách việc thay đổi giai đoạn học khỏi cập nhật hồ sơ. Khi chuyển lớp, dịch vụ dùng các phương thức của EnrollmentRepository trên cùng kết nối để kiểm tra trùng khoảng, xác định ảnh hưởng đến điểm danh và ghi lịch sử. Hai dịch vụ dùng chung phép kiểm tra ngày.

![Quản lý học sinh và xếp lớp](svg/4.5.4-students.svg)

*Hình 4.5.4. Sơ đồ lớp của nhóm Quản lý học sinh và xếp lớp*

### 4.5.5 Quản lý giáo viên và phân công chủ nhiệm

Phạm vi UC06, UC07. TeacherService và HomeroomService lần lượt giữ kho dữ liệu hồ sơ và kho dữ liệu phân công. Khi đổi người phụ trách, withClassroom tạo phạm vi giao dịch để kiểm tra lịch hiện có trước khi lưu hai giai đoạn tiếp giáp. Nhánh xuất danh sách sử dụng ClassroomRepository được truyền qua router quản trị để truy vấn tình trạng phân công tại ngày lựa chọn.

![Quản lý giáo viên và phân công chủ nhiệm](svg/4.5.5-teachers.svg)

*Hình 4.5.5. Sơ đồ lớp của nhóm Quản lý giáo viên và phân công chủ nhiệm*

### 4.5.6 Quản lý điểm danh

Phạm vi UC08. Router gắn từng đường dẫn với một thao tác do hàm handle chuyển tiếp. AttendanceService tập trung các thay đổi qua mutate, còn AttendanceRepository.withScope quản lý kết nối, khóa và giao dịch. Phương thức save kiểm tra kết quả cũ trước khi ghi từng dòng. Các phương thức lock và unlock cập nhật trạng thái buổi. Nhật ký được ghi trên cùng kết nối. Việc tự điền có mặt và cảnh báo rời màn hình thuộc giao diện đã trình bày ở mục 4.3.6.

![Quản lý điểm danh](svg/4.5.6-attendance.svg)

*Hình 4.5.6. Sơ đồ lớp của nhóm Quản lý điểm danh*

### 4.5.7 Theo dõi tổng quan, thống kê và báo cáo

Phạm vi UC09. NotificationService giữ DashboardService để lấy công việc quản trị khi tạo thông báo. DashboardRepository dùng lại ClassroomRepository trên cùng kết nối để tính số liệu lớp. ReportService tổng hợp dữ liệu theo phạm vi do ReportRepository truy vấn. Đường dẫn tải Excel truyền kết quả của cùng phương thức report vào hàm exportReport, nhờ đó thống nhất phạm vi dữ liệu giữa màn hình và tệp.

![Theo dõi tổng quan, thống kê và báo cáo](svg/4.5.7-reports.svg)

*Hình 4.5.7. Sơ đồ lớp của nhóm Theo dõi tổng quan, thống kê và báo cáo*

### 4.5.8 Nhật ký thao tác và nhập dữ liệu

Phạm vi UC10, UC11. Router nhật ký gọi thẳng AuditLogRepository.logs. Ở nhánh nhập Excel, readRows tạo dịch vụ kiểm tra theo loại hồ sơ và truyền đối tượng có hàm save trả về dòng đã kiểm tra. Vì vậy lần kiểm tra không ghi dữ liệu qua StudentRepository hay TeacherRepository. Hàm importWorkbook thực thi SQL chèn hồ sơ và ghi nhật ký trong giao dịch của PermissionRepository.runAsAdmin.

![Nhật ký thao tác và nhập dữ liệu](svg/4.5.8-utilities.svg)

*Hình 4.5.8. Sơ đồ lớp của nhóm Nhật ký thao tác và nhập dữ liệu*
