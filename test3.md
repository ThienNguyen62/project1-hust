## 3.1 Xác định các lớp phân tích

Đối với [11 Use Case cấp 1](test.md), mô hình Boundary – Control – Entity (BCE) được đối chiếu với các thành phần của hệ thống quản lý trường THPT. Tên tệp trong từng bảng dẫn đến mã nguồn tương ứng.

| Vai trò phân tích | Biểu diễn trong dự án |
|---|---|
| Boundary – lớp biên | Các thành phần React trong tệp `.jsx` tiếp nhận thao tác và hiển thị kết quả. |
| Control – điều khiển | Các tệp định tuyến, hàm điều khiển và dịch vụ trong Express phối hợp xử lý nghiệp vụ. Một số luồng dùng trực tiếp hàm xử lý của route. |
| Entity – thực thể | Dùng tên bảng trong [schema.sql](database/schema.sql) để định danh đối tượng nghiệp vụ. Dự án không khai báo một lớp JavaScript riêng cho mỗi bảng. |
| Truy cập dữ liệu | Repository thực hiện truy vấn và các kiểm tra liên quan đến dữ liệu. Cột này giúp tra cứu mã nguồn khi xây dựng biểu đồ trình tự. |

Mỗi hàng mô tả một luồng nghiệp vụ. Hình minh họa nhóm các tệp cùng vai trò trong một ô. Mũi tên thể hiện sự phối hợp ở mức phân tích, không quy định thứ tự gọi hàm. Các thực thể liệt kê là những đối tượng chính của luồng. Cơ chế xác thực dùng chung được trình bày ở UC01.

### 3.1.1 UC01 – Sử dụng tài khoản cá nhân

```mermaid
flowchart LR
    Guest --- B0
    B0["Boundary<br/>LoginPage.jsx"] --> C0["Control<br/>auth.routes.js<br/>auth.controller.js<br/>auth.service.js<br/>session.service.js<br/>current-year.service.js"]
    C0 -.-> E0["Entity<br/>TAI_KHOAN<br/>PHIEN_DANG_NHAP<br/>VAI_TRO<br/>NAM_HOC"]
    Admin --- B1
    GVCN --- B1
    B1["Boundary<br/>HeaderActions.jsx"] --> C1["Control<br/>auth.controller.js<br/>session.service.js<br/>dashboard.routes.js<br/>notification.service.js"]
    C1 -.-> E1["Entity<br/>TAI_KHOAN<br/>GIAO_VIEN<br/>PHIEN_DANG_NHAP"]
    Admin --- B2
    GVCN --- B2
    B2["Boundary<br/>Accounts.jsx"] --> C2["Control<br/>account.routes.js<br/>account.service.js<br/>auth.service.js"]
    C2 -.-> E2["Entity<br/>TAI_KHOAN<br/>PHIEN_DANG_NHAP"]
```

*Hình 3.1. Sử dụng tài khoản cá nhân*

**Guest** — Xác thực tài khoản, tạo phiên và đồng bộ năm hiện hành khi đăng nhập.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`LoginPage.jsx`](frontend/src/components/login/LoginPage.jsx) |
| Control | [`auth.routes.js`](backend/src/modules/auth/routes/auth.routes.js), [`auth.controller.js`](backend/src/modules/auth/controllers/auth.controller.js), [`auth.service.js`](backend/src/modules/auth/services/auth.service.js), [`session.service.js`](backend/src/modules/auth/services/session.service.js), [`current-year.service.js`](backend/src/modules/academics/services/current-year.service.js) |
| Entity | `TAI_KHOAN`, `PHIEN_DANG_NHAP`, `VAI_TRO`, `NAM_HOC` |
| Truy cập dữ liệu | [`account.repository.js`](backend/src/modules/accounts/repositories/account.repository.js) |

**Admin và GVCN** — Xem hồ sơ của phiên hiện tại và đăng xuất.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`HeaderActions.jsx`](frontend/src/components/dashboard/HeaderActions.jsx) |
| Control | [`auth.controller.js`](backend/src/modules/auth/controllers/auth.controller.js), [`session.service.js`](backend/src/modules/auth/services/session.service.js), [`dashboard.routes.js`](backend/src/modules/dashboard/routes/dashboard.routes.js), [`notification.service.js`](backend/src/modules/notifications/services/notification.service.js) |
| Entity | `TAI_KHOAN`, `GIAO_VIEN`, `PHIEN_DANG_NHAP` |
| Truy cập dữ liệu | [`account.repository.js`](backend/src/modules/accounts/repositories/account.repository.js), [`notification.repository.js`](backend/src/modules/notifications/repositories/notification.repository.js) |

**Admin và GVCN** — PasswordPage kiểm tra thông tin đổi mật khẩu qua máy chủ. Đổi thành công sẽ thu hồi các phiên.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`Accounts.jsx`](frontend/src/components/management/Accounts.jsx) |
| Control | [`account.routes.js`](backend/src/modules/accounts/routes/account.routes.js), [`account.service.js`](backend/src/modules/accounts/services/account.service.js), [`auth.service.js`](backend/src/modules/auth/services/auth.service.js) |
| Entity | `TAI_KHOAN`, `PHIEN_DANG_NHAP` |
| Truy cập dữ liệu | [`account.repository.js`](backend/src/modules/accounts/repositories/account.repository.js) |

### 3.1.2 UC02 – Quản lý tài khoản và phân quyền

```mermaid
flowchart LR
    Admin --- B0
    B0["Boundary<br/>Accounts.jsx"] --> C0["Control<br/>account.routes.js<br/>account.service.js"]
    C0 -.-> E0["Entity<br/>TAI_KHOAN<br/>GIAO_VIEN<br/>PHIEN_DANG_NHAP"]
    Admin --- B1
    B1["Boundary<br/>UserPermissionsPage.jsx"] --> C1["Control<br/>permission.routes.js<br/>permission.service.js"]
    C1 -.-> E1["Entity<br/>VAI_TRO<br/>VAI_TRO_QUYEN<br/>TAI_KHOAN<br/>NHAT_KY_THAO_TAC"]
```

*Hình 3.2. Quản lý tài khoản và phân quyền*

**Admin** — Cấp tài khoản cho giáo viên, cập nhật tên đăng nhập, khóa, mở khóa hoặc đặt lại mật khẩu.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`Accounts.jsx`](frontend/src/components/management/Accounts.jsx) |
| Control | [`account.routes.js`](backend/src/modules/accounts/routes/account.routes.js), [`account.service.js`](backend/src/modules/accounts/services/account.service.js) |
| Entity | `TAI_KHOAN`, `GIAO_VIEN`, `PHIEN_DANG_NHAP` |
| Truy cập dữ liệu | [`account.repository.js`](backend/src/modules/accounts/repositories/account.repository.js) |

**Admin** — Cấu hình quyền của vai trò GVCN và gán vai trò cho tài khoản. Quyền Admin được cố định.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`UserPermissionsPage.jsx`](frontend/src/components/permissions/UserPermissionsPage.jsx) |
| Control | [`permission.routes.js`](backend/src/modules/accounts/routes/permission.routes.js), [`permission.service.js`](backend/src/modules/accounts/services/permission.service.js) |
| Entity | `VAI_TRO`, `VAI_TRO_QUYEN`, `TAI_KHOAN`, `NHAT_KY_THAO_TAC` |
| Truy cập dữ liệu | [`permission.repository.js`](backend/src/modules/accounts/repositories/permission.repository.js) |

### 3.1.3 UC03 – Quản lý năm học, học kỳ và lớp học

```mermaid
flowchart LR
    Admin --- B0
    B0["Boundary<br/>AcademicYearsPage.jsx"] --> C0["Control<br/>academic-year.routes.js<br/>academic-year.controller.js<br/>academic-year.service.js<br/>current-year.service.js"]
    C0 -.-> E0["Entity<br/>NAM_HOC<br/>HOC_KY<br/>LOP_HOC<br/>NHAT_KY_THAO_TAC"]
    Admin --- B1
    B1["Boundary<br/>Semesters.jsx"] --> C1["Control<br/>academics.routes.js<br/>record.routes.js<br/>semester.service.js"]
    C1 -.-> E1["Entity<br/>NAM_HOC<br/>HOC_KY"]
    Admin --- B2
    B2["Boundary<br/>ClassroomsPage.jsx"] --> C2["Control<br/>academics.routes.js<br/>record.routes.js<br/>classroom.service.js<br/>classroom-export.service.js"]
    C2 -.-> E2["Entity<br/>NAM_HOC<br/>LOP_HOC<br/>XEP_LOP<br/>PHAN_CONG_CHU_NHIEM<br/>GIAO_VIEN"]
```

*Hình 3.3. Quản lý năm học, học kỳ và lớp học*

**Admin** — Kiểm tra lịch, tạo năm, tùy chọn tạo hai kỳ và sao chép danh mục lớp. Đồng bộ năm hiện hành.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`AcademicYearsPage.jsx`](frontend/src/components/academic-years/AcademicYearsPage.jsx) |
| Control | [`academic-year.routes.js`](backend/src/modules/academics/routes/academic-year.routes.js), [`academic-year.controller.js`](backend/src/modules/academics/controllers/academic-year.controller.js), [`academic-year.service.js`](backend/src/modules/academics/services/academic-year.service.js), [`current-year.service.js`](backend/src/modules/academics/services/current-year.service.js) |
| Entity | `NAM_HOC`, `HOC_KY`, `LOP_HOC`, `NHAT_KY_THAO_TAC` |
| Truy cập dữ liệu | [`academic-year.repository.js`](backend/src/modules/academics/repositories/academic-year.repository.js) |

**Admin** — Kiểm tra số kỳ, thời gian và quan hệ giữa hai kỳ trong năm.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`Semesters.jsx`](frontend/src/components/academic-years/Semesters.jsx) |
| Control | [`academics.routes.js`](backend/src/modules/academics/routes/academics.routes.js), [`record.routes.js`](backend/src/shared/http/record.routes.js), [`semester.service.js`](backend/src/modules/academics/services/semester.service.js) |
| Entity | `NAM_HOC`, `HOC_KY` |
| Truy cập dữ liệu | [`semester.repository.js`](backend/src/modules/academics/repositories/semester.repository.js) |

**Admin** — Quản lý lớp, xem chi tiết và xuất danh sách với sĩ số và giáo viên phụ trách tại ngày chọn.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`ClassroomsPage.jsx`](frontend/src/components/classrooms/ClassroomsPage.jsx) |
| Control | [`academics.routes.js`](backend/src/modules/academics/routes/academics.routes.js), [`record.routes.js`](backend/src/shared/http/record.routes.js), [`classroom.service.js`](backend/src/modules/academics/services/classroom.service.js), [`classroom-export.service.js`](backend/src/modules/excel/services/classroom-export.service.js) |
| Entity | `NAM_HOC`, `LOP_HOC`, `XEP_LOP`, `PHAN_CONG_CHU_NHIEM`, `GIAO_VIEN` |
| Truy cập dữ liệu | [`classroom.repository.js`](backend/src/modules/academics/repositories/classroom.repository.js) |

### 3.1.4 UC04 – Quản lý hồ sơ học sinh

```mermaid
flowchart LR
    Admin --- B0
    B0["Boundary<br/>StudentsPage.jsx<br/>SchoolRecords.jsx"] --> C0["Control<br/>student.routes.js<br/>record.routes.js<br/>student.service.js<br/>export.service.js"]
    C0 -.-> E0["Entity<br/>HOC_SINH<br/>XEP_LOP<br/>LOP_HOC<br/>NAM_HOC"]
    GVCN --- B1
    B1["Boundary<br/>HomeroomPage.jsx<br/>ClassSelection.jsx"] --> C1["Control<br/>student.routes.js<br/>student.service.js"]
    C1 -.-> E1["Entity<br/>HOC_SINH<br/>LOP_HOC<br/>XEP_LOP<br/>PHAN_CONG_CHU_NHIEM"]
```

*Hình 3.4. Quản lý hồ sơ học sinh*

**Admin** — Quản lý hồ sơ, tra cứu theo lịch sử lớp và xuất danh sách. Không xóa học sinh đã có lần xếp lớp.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`StudentsPage.jsx`](frontend/src/components/students/StudentsPage.jsx), [`SchoolRecords.jsx`](frontend/src/components/shared/SchoolRecords.jsx) |
| Control | [`student.routes.js`](backend/src/modules/students/routes/student.routes.js), [`record.routes.js`](backend/src/shared/http/record.routes.js), [`student.service.js`](backend/src/modules/students/services/student.service.js), [`export.service.js`](backend/src/modules/excel/services/export.service.js) |
| Entity | `HOC_SINH`, `XEP_LOP`, `LOP_HOC`, `NAM_HOC` |
| Truy cập dữ liệu | [`student.repository.js`](backend/src/modules/students/repositories/student.repository.js) |

**GVCN** — Xem danh sách lớp phụ trách theo ngày qua /homeroom/students khi có quyền students.read.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`HomeroomPage.jsx`](frontend/src/components/teachers/HomeroomPage.jsx), [`ClassSelection.jsx`](frontend/src/components/teachers/ClassSelection.jsx) |
| Control | [`student.routes.js`](backend/src/modules/students/routes/student.routes.js), [`student.service.js`](backend/src/modules/students/services/student.service.js) |
| Entity | `HOC_SINH`, `LOP_HOC`, `XEP_LOP`, `PHAN_CONG_CHU_NHIEM` |
| Truy cập dữ liệu | [`student.repository.js`](backend/src/modules/students/repositories/student.repository.js) |

### 3.1.5 UC05 – Xếp lớp và chuyển lớp học sinh

```mermaid
flowchart LR
    Admin --- B0
    B0["Boundary<br/>StudentsPage.jsx<br/>EnrollmentDialog.jsx"] --> C0["Control<br/>enrollment.routes.js<br/>enrollment.service.js"]
    C0 -.-> E0["Entity<br/>HOC_SINH<br/>LOP_HOC<br/>NAM_HOC<br/>XEP_LOP<br/>BUOI_DIEM_DANH<br/>CHI_TIET_DIEM_DANH<br/>NHAT_KY_THAO_TAC"]
```

*Hình 3.5. Xếp lớp và chuyển lớp học sinh*

**Admin** — Chọn học sinh, xem lịch sử và xác định ngày hiệu lực. Kiểm tra trùng thời gian và ảnh hưởng đến điểm danh trước khi ghi thay đổi cùng nhật ký.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`StudentsPage.jsx`](frontend/src/components/students/StudentsPage.jsx), [`EnrollmentDialog.jsx`](frontend/src/components/students/EnrollmentDialog.jsx) |
| Control | [`enrollment.routes.js`](backend/src/modules/students/routes/enrollment.routes.js), [`enrollment.service.js`](backend/src/modules/students/services/enrollment.service.js) |
| Entity | `HOC_SINH`, `LOP_HOC`, `NAM_HOC`, `XEP_LOP`, `BUOI_DIEM_DANH`, `CHI_TIET_DIEM_DANH`, `NHAT_KY_THAO_TAC` |
| Truy cập dữ liệu | [`enrollment.repository.js`](backend/src/modules/students/repositories/enrollment.repository.js) |

### 3.1.6 UC06 – Quản lý hồ sơ giáo viên

```mermaid
flowchart LR
    Admin --- B0
    B0["Boundary<br/>TeachersPage.jsx<br/>SchoolRecords.jsx"] --> C0["Control<br/>teacher.routes.js<br/>record.routes.js<br/>teacher.service.js"]
    C0 -.-> E0["Entity<br/>GIAO_VIEN<br/>TAI_KHOAN<br/>PHAN_CONG_CHU_NHIEM"]
```

*Hình 3.6. Quản lý hồ sơ giáo viên*

**Admin** — Tra cứu, thêm, sửa và xóa hồ sơ. Từ chối xóa khi còn tài khoản liên kết hoặc từng có phân công.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`TeachersPage.jsx`](frontend/src/components/teachers/TeachersPage.jsx), [`SchoolRecords.jsx`](frontend/src/components/shared/SchoolRecords.jsx) |
| Control | [`teacher.routes.js`](backend/src/modules/teachers/routes/teacher.routes.js), [`record.routes.js`](backend/src/shared/http/record.routes.js), [`teacher.service.js`](backend/src/modules/teachers/services/teacher.service.js) |
| Entity | `GIAO_VIEN`, `TAI_KHOAN`, `PHAN_CONG_CHU_NHIEM` |
| Truy cập dữ liệu | [`teacher.repository.js`](backend/src/modules/teachers/repositories/teacher.repository.js) |

### 3.1.7 UC07 – Quản lý phân công chủ nhiệm

```mermaid
flowchart LR
    Admin --- B0
    GVCN --- B0
    B0["Boundary<br/>HomeroomPage.jsx<br/>ClassSelection.jsx"] --> C0["Control<br/>homeroom.routes.js<br/>homeroom.service.js"]
    C0 -.-> E0["Entity<br/>LOP_HOC<br/>GIAO_VIEN<br/>NAM_HOC<br/>PHAN_CONG_CHU_NHIEM"]
    Admin --- B1
    B1["Boundary<br/>HomeroomDialog.jsx"] --> C1["Control<br/>homeroom.routes.js<br/>homeroom.service.js"]
    C1 -.-> E1["Entity<br/>PHAN_CONG_CHU_NHIEM<br/>LOP_HOC<br/>GIAO_VIEN<br/>NAM_HOC<br/>NHAT_KY_THAO_TAC"]
    Admin --- B2
    B2["Boundary<br/>ClassSelection.jsx"] --> C2["Control<br/>management.routes.js<br/>export.service.js"]
    C2 -.-> E2["Entity<br/>LOP_HOC<br/>PHAN_CONG_CHU_NHIEM<br/>GIAO_VIEN"]
```

*Hình 3.7. Quản lý phân công chủ nhiệm*

**Admin và GVCN** — Admin xem lịch sử theo lớp. GVCN chỉ xem các giai đoạn mình được giao.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`HomeroomPage.jsx`](frontend/src/components/teachers/HomeroomPage.jsx), [`ClassSelection.jsx`](frontend/src/components/teachers/ClassSelection.jsx) |
| Control | [`homeroom.routes.js`](backend/src/modules/teachers/routes/homeroom.routes.js), [`homeroom.service.js`](backend/src/modules/teachers/services/homeroom.service.js) |
| Entity | `LOP_HOC`, `GIAO_VIEN`, `NAM_HOC`, `PHAN_CONG_CHU_NHIEM` |
| Truy cập dữ liệu | [`homeroom.repository.js`](backend/src/modules/teachers/repositories/homeroom.repository.js) |

**Admin** — Kiểm tra khoảng hiệu lực. Khi thay GVCN, đóng giai đoạn cũ và tạo giai đoạn mới với mốc kết thúc ban đầu.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`HomeroomDialog.jsx`](frontend/src/components/teachers/HomeroomDialog.jsx) |
| Control | [`homeroom.routes.js`](backend/src/modules/teachers/routes/homeroom.routes.js), [`homeroom.service.js`](backend/src/modules/teachers/services/homeroom.service.js) |
| Entity | `PHAN_CONG_CHU_NHIEM`, `LOP_HOC`, `GIAO_VIEN`, `NAM_HOC`, `NHAT_KY_THAO_TAC` |
| Truy cập dữ liệu | [`homeroom.repository.js`](backend/src/modules/teachers/repositories/homeroom.repository.js) |

**Admin** — Xuất danh sách phân công theo ngày và bộ lọc qua exportHomeroom.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`ClassSelection.jsx`](frontend/src/components/teachers/ClassSelection.jsx) |
| Control | [`management.routes.js`](backend/src/modules/management.routes.js), [`export.service.js`](backend/src/modules/excel/services/export.service.js) |
| Entity | `LOP_HOC`, `PHAN_CONG_CHU_NHIEM`, `GIAO_VIEN` |
| Truy cập dữ liệu | [`classroom.repository.js`](backend/src/modules/academics/repositories/classroom.repository.js) |

### 3.1.8 UC08 – Quản lý điểm danh học sinh

```mermaid
flowchart LR
    Admin --- B0
    GVCN --- B0
    B0["Boundary<br/>AttendancePage.jsx<br/>AttendancePanel.jsx"] --> C0["Control<br/>attendance.routes.js<br/>attendance.controller.js<br/>attendance.service.js"]
    C0 -.-> E0["Entity<br/>BUOI_DIEM_DANH<br/>CHI_TIET_DIEM_DANH<br/>HOC_SINH<br/>XEP_LOP<br/>LOP_HOC<br/>PHAN_CONG_CHU_NHIEM<br/>NHAT_KY_THAO_TAC"]
```

*Hình 3.8. Quản lý điểm danh học sinh*

**Admin và GVCN** — Tra cứu và ghi kết quả theo buổi, phát hiện xung đột, chốt và xem lịch sử theo quyền. Chỉ Admin được mở khóa. Mở khóa giữ lại kết quả từng học sinh.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`AttendancePage.jsx`](frontend/src/components/teachers/AttendancePage.jsx), [`AttendancePanel.jsx`](frontend/src/components/teachers/AttendancePanel.jsx) |
| Control | [`attendance.routes.js`](backend/src/modules/attendance/routes/attendance.routes.js), [`attendance.controller.js`](backend/src/modules/attendance/controllers/attendance.controller.js), [`attendance.service.js`](backend/src/modules/attendance/services/attendance.service.js) |
| Entity | `BUOI_DIEM_DANH`, `CHI_TIET_DIEM_DANH`, `HOC_SINH`, `XEP_LOP`, `LOP_HOC`, `PHAN_CONG_CHU_NHIEM`, `NHAT_KY_THAO_TAC` |
| Truy cập dữ liệu | [`attendance.repository.js`](backend/src/modules/attendance/repositories/attendance.repository.js) |

### 3.1.9 UC09 – Theo dõi tổng quan, thống kê và báo cáo

```mermaid
flowchart LR
    Admin --- B0
    B0["Boundary<br/>AdminOverview.jsx<br/>OverviewCharts.jsx"] --> C0["Control<br/>dashboard.routes.js<br/>dashboard.service.js"]
    C0 -.-> E0["Entity<br/>NAM_HOC<br/>LOP_HOC<br/>HOC_SINH<br/>XEP_LOP<br/>PHAN_CONG_CHU_NHIEM<br/>BUOI_DIEM_DANH<br/>CHI_TIET_DIEM_DANH"]
    Admin --- B1
    GVCN --- B1
    B1["Boundary<br/>HeaderActions.jsx"] --> C1["Control<br/>dashboard.routes.js<br/>notification.service.js"]
    C1 -.-> E1["Entity<br/>LOP_HOC<br/>PHAN_CONG_CHU_NHIEM<br/>BUOI_DIEM_DANH<br/>HOC_SINH<br/>XEP_LOP"]
    Admin --- B2
    GVCN --- B2
    B2["Boundary<br/>Reports.jsx"] --> C2["Control<br/>report.routes.js<br/>report.service.js<br/>export.service.js"]
    C2 -.-> E2["Entity<br/>NAM_HOC<br/>HOC_KY<br/>LOP_HOC<br/>HOC_SINH<br/>XEP_LOP<br/>PHAN_CONG_CHU_NHIEM<br/>BUOI_DIEM_DANH<br/>CHI_TIET_DIEM_DANH"]
```

*Hình 3.9. Theo dõi tổng quan, thống kê và báo cáo*

**Admin** — Tổng hợp sĩ số, số giáo viên đang phụ trách lớp, tiến độ điểm danh và các biểu đồ toàn trường.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`AdminOverview.jsx`](frontend/src/components/dashboard/AdminOverview.jsx), [`OverviewCharts.jsx`](frontend/src/components/dashboard/OverviewCharts.jsx) |
| Control | [`dashboard.routes.js`](backend/src/modules/dashboard/routes/dashboard.routes.js), [`dashboard.service.js`](backend/src/modules/dashboard/services/dashboard.service.js) |
| Entity | `NAM_HOC`, `LOP_HOC`, `HOC_SINH`, `XEP_LOP`, `PHAN_CONG_CHU_NHIEM`, `BUOI_DIEM_DANH`, `CHI_TIET_DIEM_DANH` |
| Truy cập dữ liệu | [`dashboard.repository.js`](backend/src/modules/dashboard/repositories/dashboard.repository.js) |

**Admin và GVCN** — Tính thông báo theo vai trò. Admin còn thấy lớp thiếu GVCN và học sinh chưa từng xếp lớp trong năm.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`HeaderActions.jsx`](frontend/src/components/dashboard/HeaderActions.jsx) |
| Control | [`dashboard.routes.js`](backend/src/modules/dashboard/routes/dashboard.routes.js), [`notification.service.js`](backend/src/modules/notifications/services/notification.service.js) |
| Entity | `LOP_HOC`, `PHAN_CONG_CHU_NHIEM`, `BUOI_DIEM_DANH`, `HOC_SINH`, `XEP_LOP` |
| Truy cập dữ liệu | [`notification.repository.js`](backend/src/modules/notifications/repositories/notification.repository.js) |

**Admin và GVCN** — Tổng hợp các buổi đã chốt theo phạm vi được phép. Reports hiển thị bản thu gọn trên trang chủ GVCN và hỗ trợ xuất Excel ở màn hình báo cáo đầy đủ.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`Reports.jsx`](frontend/src/components/management/Reports.jsx) |
| Control | [`report.routes.js`](backend/src/modules/reports/routes/report.routes.js), [`report.service.js`](backend/src/modules/reports/services/report.service.js), [`export.service.js`](backend/src/modules/excel/services/export.service.js) |
| Entity | `NAM_HOC`, `HOC_KY`, `LOP_HOC`, `HOC_SINH`, `XEP_LOP`, `PHAN_CONG_CHU_NHIEM`, `BUOI_DIEM_DANH`, `CHI_TIET_DIEM_DANH` |
| Truy cập dữ liệu | [`report.repository.js`](backend/src/modules/reports/repositories/report.repository.js) |

### 3.1.10 UC10 – Tra cứu nhật ký thao tác

```mermaid
flowchart LR
    Admin --- B0
    B0["Boundary<br/>Utilities.jsx"] --> C0["Control<br/>management.routes.js<br/>audit-log.routes.js"]
    C0 -.-> E0["Entity<br/>NHAT_KY_THAO_TAC<br/>TAI_KHOAN"]
```

*Hình 3.10. Tra cứu nhật ký thao tác*

**Admin** — Thành phần Logs tìm theo tài khoản, hành động hoặc đối tượng. Route gọi trực tiếp phương thức logs của Repository để lấy dữ liệu phân trang và chi tiết thay đổi.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`Utilities.jsx`](frontend/src/components/management/Utilities.jsx) |
| Control | [`management.routes.js`](backend/src/modules/management.routes.js), [`audit-log.routes.js`](backend/src/modules/audit-logs/routes/audit-log.routes.js) |
| Entity | `NHAT_KY_THAO_TAC`, `TAI_KHOAN` |
| Truy cập dữ liệu | [`audit-log.repository.js`](backend/src/modules/audit-logs/repositories/audit-log.repository.js) |

### 3.1.11 UC11 – Nhập dữ liệu từ Excel

```mermaid
flowchart LR
    Admin --- B0
    B0["Boundary<br/>Utilities.jsx"] --> C0["Control<br/>import.routes.js<br/>import.service.js<br/>student.service.js<br/>teacher.service.js"]
    C0 -.-> E0["Entity<br/>HOC_SINH<br/>GIAO_VIEN<br/>NHAT_KY_THAO_TAC"]
```

*Hình 3.11. Nhập dữ liệu từ Excel*

**Admin** — Thành phần ImportPage cho phép tải mẫu, kiểm tra từng dòng rồi xác nhận lưu. importWorkbook dùng StudentService hoặc TeacherService tùy loại hồ sơ, kiểm tra lại trước khi ghi cả danh sách trong một giao dịch.

| Vai trò | Thành phần tham gia |
|---|---|
| Boundary | [`Utilities.jsx`](frontend/src/components/management/Utilities.jsx) |
| Control | [`import.routes.js`](backend/src/modules/excel/routes/import.routes.js), [`import.service.js`](backend/src/modules/excel/services/import.service.js), [`student.service.js`](backend/src/modules/students/services/student.service.js), [`teacher.service.js`](backend/src/modules/teachers/services/teacher.service.js) |
| Entity | `HOC_SINH`, `GIAO_VIEN`, `NHAT_KY_THAO_TAC` |
| Truy cập dữ liệu | [`permission.repository.js`](backend/src/modules/accounts/repositories/permission.repository.js) |

### Các thành phần dùng chung trong biểu đồ trình tự

- **UC01 và UC02** cùng sử dụng [`Accounts.jsx`](frontend/src/components/management/Accounts.jsx). `PasswordPage` xử lý màn hình đổi mật khẩu cá nhân, còn `Accounts` phục vụ quản trị tài khoản.
- **UC04 và UC07** cùng sử dụng [`HomeroomPage.jsx`](frontend/src/components/teachers/HomeroomPage.jsx). Khi GVCN mở danh sách học sinh, yêu cầu được chuyển sang [`student.routes.js`](backend/src/modules/students/routes/student.routes.js).
- **UC07.2 và UC07.3** cùng dùng [`HomeroomDialog.jsx`](frontend/src/components/teachers/HomeroomDialog.jsx) và `HomeroomService`. Kịch bản thay GVCN cần xác định thêm phân công nguồn.
- **UC08.2 và UC08.6** dùng chung [`attendance.controller.js`](backend/src/modules/attendance/controllers/attendance.controller.js) và `AttendanceService`. Ghi điểm danh làm thay đổi kết quả từng học sinh. Mở khóa thay đổi trạng thái buổi và ghi nhật ký.
- **UC10 và UC11** dùng hai thành phần `Logs` và `ImportPage` trong [`Utilities.jsx`](frontend/src/components/management/Utilities.jsx). Với UC11.2, `importWorkbook` dùng `StudentService` để kiểm tra hồ sơ. [`import.service.js`](backend/src/modules/excel/services/import.service.js) thực hiện truy vấn trực tiếp trong giao dịch do `runAsAdmin` của [`permission.repository.js`](backend/src/modules/accounts/repositories/permission.repository.js) quản lý.

Các kịch bản ở mục 3.2 được chọn theo [bảng đặc tả Use Case](test1.md).
