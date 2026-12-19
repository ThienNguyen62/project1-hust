# Báo cáo khảo sát sự phụ thuộc giữa các chức năng Project I

**Thời điểm khảo sát:** 19/12/2026  
**Phiên bản:** `c45f022` và mã nguồn hiện có trong workspace.  
**Phạm vi:** Phân tích tĩnh, đối chiếu nghiệp vụ, cấu trúc dữ liệu, mã nguồn và bằng chứng kiểm thử hiện có.

Mình đã khảo sát các nhóm tài liệu và mã nguồn được yêu cầu. Không chỉnh sửa file, không chạy migration, không ghi dữ liệu MySQL và không chạy lại các bộ kiểm thử trong đợt khảo sát này.

---

# 1. Tổng quan sự phụ thuộc của hệ thống

## 1.1. Kết luận quan trọng nhất

Dự án hiện tại có ba nhóm chức năng ảnh hưởng lớn nhất đến tính chính xác của toàn hệ thống.

| Nhóm | Vai trò | Mức độ ảnh hưởng |
|---|---|---|
| Năm học, học kỳ, lớp học | Xác định cấu trúc và phạm vi thời gian | Rất cao |
| Xếp lớp, chuyển lớp, phân công chủ nhiệm | Xác định ai thuộc lớp nào, vào thời điểm nào | Rất cao |
| Điểm danh | Tạo dữ liệu nghiệp vụ dùng để thống kê và báo cáo | Rất cao |

Ngoài ra, **tài khoản và phân quyền** là nhóm phụ thuộc xuyên suốt hệ thống, còn **Excel, Dashboard và báo cáo** là những nơi dễ biểu hiện sai lệch khi chức năng nguồn thay đổi.

Điều đáng chú ý là phần lớn sự phụ thuộc giữa các chức năng nằm trong **truy vấn SQL và dữ liệu dùng chung**. Nếu chỉ tìm các câu lệnh `import` giữa các Service thì sẽ bỏ sót nhiều quan hệ quan trọng.

Ví dụ, `ReportService` không cần gọi `AttendanceService` nhưng vẫn phụ thuộc trực tiếp vào cách chức năng điểm danh lưu dữ liệu, cách xếp lớp quản lý lịch sử và cách phân công xác định quyền GVCN.

**Bằng chứng**

- [report.repository.js:21–40](../backend/src/modules/reports/repositories/report.repository.js#L21-L40)
- [attendance.repository.js:7–36](../backend/src/modules/attendance/repositories/attendance.repository.js#L7-L36)
- [schema.sql:138–204](../database/schema.sql#L138-L204)

## 1.2. Sơ đồ phụ thuộc tổng thể

Mũi tên `A → B` có nghĩa là thay đổi A có thể ảnh hưởng B.

```mermaid
graph TD
    AUTH["Tài khoản và phân quyền"]
    node_YEAR["Năm học"]
    TERM["Học kỳ"]
    node_CLASS["Lớp học"]
    STUDENT["Học sinh"]
    TEACHER["Giáo viên"]
    ENROLL["Xếp lớp"]
    TRANSFER["Chuyển lớp"]
    node_HOME["Phân công chủ nhiệm"]
    ATT["Điểm danh"]
    REPORT["Báo cáo"]
    DASH["Dashboard"]
    NOTI["Thông báo"]
    EXCEL["Xuất Excel"]
    node_IMPORT["Nhập Excel"]
    LOG["Nhật ký"]

    node_YEAR --> TERM
    node_YEAR --> node_CLASS
    node_YEAR --> ENROLL
    node_YEAR --> node_HOME
    node_YEAR --> ATT

    node_CLASS --> ENROLL
    STUDENT --> ENROLL
    ENROLL --> TRANSFER
    node_CLASS --> TRANSFER

    TEACHER --> node_HOME
    node_CLASS --> node_HOME
    AUTH --> node_HOME

    node_HOME --> ATT
    ENROLL --> ATT
    TRANSFER --> ATT

    TERM --> REPORT
    ATT --> REPORT
    node_HOME --> REPORT
    ENROLL --> REPORT

    ATT --> DASH
    ENROLL --> DASH
    node_YEAR --> DASH

    ATT --> NOTI
    node_HOME --> NOTI

    node_CLASS --> EXCEL
    STUDENT --> EXCEL
    node_HOME --> EXCEL
    REPORT --> EXCEL

    node_IMPORT --> STUDENT
    node_IMPORT --> TEACHER

    AUTH --> ATT
    AUTH --> REPORT
    AUTH --> node_IMPORT

    node_YEAR --> LOG
    node_CLASS --> LOG
    TRANSFER --> LOG
    node_HOME --> LOG
    ATT --> LOG

    style node_YEAR fill:#fee2e2,stroke:#dc2626,color:#111827
    style node_CLASS fill:#fee2e2,stroke:#dc2626,color:#111827
    style ENROLL fill:#fef3c7,stroke:#d97706,color:#111827
    style node_HOME fill:#fef3c7,stroke:#d97706,color:#111827
    style ATT fill:#fee2e2,stroke:#dc2626,color:#111827
```

Sơ đồ tập trung vào quan hệ nghiệp vụ chính. Các cạnh phân quyền và nhật ký được giản lược để dễ đọc.

---

# 2. Danh sách module nghiệp vụ hiện có

## 2.1. Phân loại module

Dự án có thể chia thành 16 module logic. Một số module logic hiện được tổ chức chung trong một thư mục backend.

| STT | Module | Chức năng chính | Backend |
|---|---|---|---|
| 1 | Xác thực | Đăng nhập, đăng xuất, phiên | [auth](../backend/src/modules/auth/) |
| 2 | Tài khoản | Quản lý tài khoản, mật khẩu | [accounts](../backend/src/modules/accounts/) |
| 3 | Phân quyền | Quyền theo vai trò | [accounts](../backend/src/modules/accounts/) |
| 4 | F2.1 Năm học | CRUD, năm hiện hành, sao chép lớp | [academics](../backend/src/modules/academics/) |
| 5 | F2.2 Học kỳ | Quản lý khoảng thời gian học kỳ | [academics](../backend/src/modules/academics/) |
| 6 | F2.3 Lớp học | CRUD, sĩ số, GVCN, chi tiết lớp | [academics](../backend/src/modules/academics/) |
| 7 | F3.1 Học sinh | Hồ sơ, trạng thái, tìm kiếm | [students](../backend/src/modules/students/) |
| 8 | Xếp lớp | Ghi nhận giai đoạn học | [students](../backend/src/modules/students/) |
| 9 | Chuyển lớp | Kết thúc và tạo giai đoạn học | [students](../backend/src/modules/students/) |
| 10 | F4.1 Giáo viên | Quản lý hồ sơ giáo viên | [teachers](../backend/src/modules/teachers/) |
| 11 | F4.2 Phân công chủ nhiệm | Phân công, thay GVCN, lịch sử | [teachers](../backend/src/modules/teachers/) |
| 12 | F5.1 Điểm danh | Lưu, chốt, mở khóa, lịch sử | [attendance](../backend/src/modules/attendance/) |
| 13 | Báo cáo | Tổng hợp chuyên cần | [reports](../backend/src/modules/reports/) |
| 14 | Excel | Nhập hồ sơ, xuất danh sách và báo cáo | [excel](../backend/src/modules/excel/) |
| 15 | Dashboard và thông báo | Tổng quan, công việc, nhắc việc | [dashboard](../backend/src/modules/dashboard/), [notifications](../backend/src/modules/notifications/) |
| 16 | Nhật ký | Truy vết thao tác | [audit-logs](../backend/src/modules/audit-logs/) |

Ngoài ra có `health` và `shared` phục vụ hạ tầng kỹ thuật, xử lý HTTP, validation và lỗi dùng chung.

**Bằng chứng đăng ký module**

- [app.js:43–68](../backend/src/app.js#L43-L68)
- [management.routes.js:13–21](../backend/src/modules/management.routes.js#L13-L21)
- [academics.routes.js:15–27](../backend/src/modules/academics/routes/academics.routes.js#L15-L27)
- [Dashboard.jsx:68–89](../frontend/src/Dashboard.jsx#L68-L89)

## 2.2. Mức độ hoàn thiện tài liệu

| Module | Hồ sơ chức năng | Tình trạng bằng chứng kiểm thử |
|---|---|---|
| F2.1 Năm học | [Đã có](features/F2.1-school-years/) | Có Unit, Integration, Playwright và kết quả lịch sử |
| F2.3 Lớp học | [Đã có](features/F2.3-classrooms/) | Có Unit, Integration, Playwright và kết quả lịch sử |
| F3.1–F3.4 Học sinh | [Đã có](features/F3.1-students/) | Có một phần Integration và Playwright |
| F4.1 Giáo viên | [Đã có](features/F4.1-teachers/) | Hồ sơ kiểm thử còn trống theo mốc hiện tại |
| F4.2 Phân công | [Đã có](features/F4.2-homeroom/) | Hồ sơ kiểm thử còn trống theo mốc hiện tại |
| F5.1 Điểm danh | [Đã có](features/F5.1-attendance/) | Hồ sơ kiểm thử còn trống theo mốc hiện tại |
| Các module còn lại | Chủ yếu ghi chú kỹ thuật | Cần bổ sung truy vết và kiểm thử liên chức năng |

Theo [status.md:3–9](status.md#L3-L9), đợt cập nhật ngày 18/12 chủ yếu chuẩn hóa hồ sơ. Tám file kiểm thử mới vẫn để trống.

Điều này có nghĩa là mức độ hoàn thiện tài liệu và mức độ nghiệm thu chức năng đang khác nhau.

---

# 3. Truy vết sự phụ thuộc trong mã nguồn

## 3.1. Kiến trúc xử lý hiện tại

Luồng xử lý phổ biến của hệ thống như sau.

```mermaid
graph LR
    UI["React Component"]
    API["Frontend API"]
    ROUTE["Express Route"]
    AUTH["Middleware xác thực"]
    CTRL["Controller hoặc Handler"]
    SERVICE["Service"]
    REPO["Repository"]
    DB[("MySQL")]

    UI --> API --> ROUTE --> AUTH --> CTRL --> SERVICE --> REPO --> DB
```

Một số đường xử lý hiện tại có đặc điểm riêng.

- Một số Route gọi trực tiếp Service.
- Một số Service chứa truy vấn SQL.
- Một số Repository đồng thời quyết định quy tắc nghiệp vụ.
- Nhiều Repository truy vấn bảng thuộc module khác.
- Một số chức năng Excel tái sử dụng Service của module hồ sơ.

Các khác biệt này cần được ghi nhận khi xây dựng tài liệu phụ thuộc để tránh giả định mọi chức năng đều đi qua đủ các tầng.

**Bằng chứng**

- [enrollment.routes.js:6–18](../backend/src/modules/students/routes/enrollment.routes.js#L6-L18)
- [account.service.js:23–43](../backend/src/modules/accounts/services/account.service.js#L23-L43)
- [academic-year.repository.js:40–53](../backend/src/modules/academics/repositories/academic-year.repository.js#L40-L53)
- [import.service.js:38–72](../backend/src/modules/excel/services/import.service.js#L38-L72)

## 3.2. Bảng truy vết API – Service – Repository – Component

Các API dưới đây được ghi theo đường dẫn sau khi ghép tiền tố `/api`.

| Chức năng | Frontend | API chính | Backend xử lý |
|---|---|---|---|
| Năm học | [AcademicYearsPage.jsx:165–173](../frontend/src/components/academic-years/AcademicYearsPage.jsx#L165-L173) | `/api/academic-years` | [Route:13–16](../backend/src/modules/academics/routes/academic-year.routes.js#L13-L16) → [Service](../backend/src/modules/academics/services/academic-year.service.js) → [Repository:13–121](../backend/src/modules/academics/repositories/academic-year.repository.js#L13-L121) |
| Năm hiện hành | [AcademicYearsPage.jsx:343](../frontend/src/components/academic-years/AcademicYearsPage.jsx#L343) | `/api/management/current/:id` | [Route:8](../backend/src/modules/academics/routes/current-year.routes.js#L8) → [CurrentYearService:17–53](../backend/src/modules/academics/services/current-year.service.js#L17-L53) |
| Học kỳ | Màn hình quản lý năm học | `/api/academic-years/:yearId/semesters` | [Route:24](../backend/src/modules/academics/routes/academics.routes.js#L24) → [SemesterService:16–43](../backend/src/modules/academics/services/semester.service.js#L16-L43) |
| Lớp học | [ClassroomsPage.jsx:91–122](../frontend/src/components/classrooms/ClassroomsPage.jsx#L91-L122) | `/api/academic-years/:yearId/classes` | [Route:18–26](../backend/src/modules/academics/routes/academics.routes.js#L18-L26) → [ClassroomRepository:54–80](../backend/src/modules/academics/repositories/classroom.repository.js#L54-L80) |
| Học sinh | [StudentsPage.jsx:87–143](../frontend/src/components/students/StudentsPage.jsx#L87-L143) | `/api/students` | [Route:16–28](../backend/src/modules/students/routes/student.routes.js#L16-L28) → [StudentRepository:8–82](../backend/src/modules/students/repositories/student.repository.js#L8-L82) |
| Xếp lớp | [EnrollmentDialog.jsx:6–64](../frontend/src/components/students/EnrollmentDialog.jsx#L6-L64) | `/api/students/:studentId/enrollments` | [Route:6–18](../backend/src/modules/students/routes/enrollment.routes.js#L6-L18) → [EnrollmentService:16–53](../backend/src/modules/students/services/enrollment.service.js#L16-L53) |
| Chuyển lớp | [EnrollmentDialog.jsx:61–73](../frontend/src/components/students/EnrollmentDialog.jsx#L61-L73) | `/api/students/:studentId/enrollments/transfer` | [EnrollmentService:32–53](../backend/src/modules/students/services/enrollment.service.js#L32-L53) → [Repository:45–95](../backend/src/modules/students/repositories/enrollment.repository.js#L45-L95) |
| Giáo viên | [TeachersPage.jsx](../frontend/src/components/teachers/TeachersPage.jsx) | `/api/teachers` | [Route:13–15](../backend/src/modules/teachers/routes/teacher.routes.js#L13-L15) → [TeacherRepository:18–42](../backend/src/modules/teachers/repositories/teacher.repository.js#L18-L42) |
| Phân công | [HomeroomPage.jsx](../frontend/src/components/teachers/HomeroomPage.jsx) | `/api/homeroom-assignments` | [Route:6–17](../backend/src/modules/teachers/routes/homeroom.routes.js#L6-L17) → [HomeroomService:13–49](../backend/src/modules/teachers/services/homeroom.service.js#L13-L49) |
| Điểm danh | [AttendancePage.jsx:33–93](../frontend/src/components/teachers/AttendancePage.jsx#L33-L93) | `/api/attendance/*` | [Route:7–14](../backend/src/modules/attendance/routes/attendance.routes.js#L7-L14) → [AttendanceService:15–112](../backend/src/modules/attendance/services/attendance.service.js#L15-L112) |
| Báo cáo | [Reports.jsx:56–64](../frontend/src/components/management/Reports.jsx#L56-L64) | `/api/management/report` | [Route:8–10](../backend/src/modules/reports/routes/report.routes.js#L8-L10) → [ReportService:28–58](../backend/src/modules/reports/services/report.service.js#L28-L58) |
| Excel báo cáo | Reports | `/api/management/excel` | [Route:10](../backend/src/modules/reports/routes/report.routes.js#L10) → [ExportService:19–30](../backend/src/modules/excel/services/export.service.js#L19-L30) |

## 3.3. Những phụ thuộc dễ bị bỏ sót

### A. Đăng nhập phụ thuộc năm học

Đăng nhập thành công có thể kích hoạt đồng bộ năm học hiện hành.

```text
Đăng nhập
    → AuthController
    → CurrentYearService.onLogin()
    → Khóa và đọc các năm học
    → Xác định năm hiện hành
    → Cập nhật nếu cần
    → Ghi nhật ký
```

Vì vậy, khi sửa thuật toán chọn năm học hiện hành, cần kiểm tra lại đăng nhập của cả Admin và GVCN.

**Bằng chứng**

- [auth.controller.js:58](../backend/src/modules/auth/controllers/auth.controller.js#L58)
- [current-year.service.js:17–53](../backend/src/modules/academics/services/current-year.service.js#L17-L53)
- [Quy tắc SY-BR-012 và 013](features/F2.1-school-years/business-rules.md#L39-L40)

### B. Trang chủ GVCN phụ thuộc báo cáo

`Dashboard.jsx` sử dụng màn hình khác nhau tùy vai trò.

- Admin sử dụng `HomePage`.
- GVCN sử dụng `Reports` với chế độ `compact`.

Do đó, sửa component báo cáo có thể làm hỏng Trang chủ GVCN ngay cả khi người dùng không mở mục Báo cáo.

**Bằng chứng:** [Dashboard.jsx:69–72](../frontend/src/Dashboard.jsx#L69-L72).

### C. Nhập Excel phụ thuộc chức năng thêm hồ sơ

`ImportService` sử dụng `StudentService` và `TeacherService` để kiểm tra dữ liệu từng dòng.

Nếu sửa quy tắc mã học sinh, số điện thoại, email hoặc ngày sinh thì nhập Excel cũng có thể thay đổi hành vi.

**Bằng chứng:** [import.service.js:2–6, 38–92](../backend/src/modules/excel/services/import.service.js#L2-L92).

### D. Báo cáo phụ thuộc quyền điểm danh

GVCN cần quyền `attendance.read` để xem báo cáo. Bên cạnh đó, truy vấn báo cáo còn giới hạn dữ liệu theo phân công chủ nhiệm.

Thay đổi quyền điểm danh có thể ảnh hưởng đồng thời đến:

- Màn hình điểm danh.
- Báo cáo chuyên cần.
- Trang chủ GVCN.
- Excel báo cáo.

**Bằng chứng**

- [report.service.js:28–44](../backend/src/modules/reports/services/report.service.js#L28-L44)
- [report.repository.js:21–40](../backend/src/modules/reports/repositories/report.repository.js#L21-L40)
- [Dashboard.jsx:69–72](../frontend/src/Dashboard.jsx#L69-L72)

### E. Điểm danh phụ thuộc ngược trở lại chuyển lớp

Thông thường có thể hiểu xếp lớp tạo danh sách phục vụ điểm danh. Tuy nhiên, dữ liệu điểm danh đã tồn tại cũng quyết định một học sinh có được chuyển lớp hay không.

```mermaid
graph LR
    A["Xếp lớp và chuyển lớp"]
    B["Danh sách điểm danh"]
    C["Kết quả đã lưu"]
    D["Buổi đã chốt"]

    A --> B --> C --> D
    C -->|"Ràng buộc lịch sử"| A
    D -->|"Chặn thay đổi ảnh hưởng dữ liệu"| A
```

Đây là quan hệ phụ thuộc hai chiều ở cấp nghiệp vụ.

**Bằng chứng**

- [enrollment.service.js:32–49](../backend/src/modules/students/services/enrollment.service.js#L32-L49)
- [enrollment.repository.js:72–92](../backend/src/modules/students/repositories/enrollment.repository.js#L72-L92)
- [attendance.repository.js:19–27](../backend/src/modules/attendance/repositories/attendance.repository.js#L19-L27)

---

# 4. Phân tích phụ thuộc dữ liệu

## 4.1. Các bảng dữ liệu

`database/schema.sql` hiện định nghĩa 14 bảng.

| Bảng | Module quản lý chính | Module sử dụng hoặc chịu ảnh hưởng |
|---|---|---|
| `VAI_TRO` | Tài khoản | Xác thực, phân quyền |
| `VAI_TRO_QUYEN` | Phân quyền | Các API có kiểm tra quyền |
| `TAI_KHOAN` | Tài khoản | Xác thực, giáo viên, phân công, nhật ký |
| `PHIEN_DANG_NHAP` | Xác thực | Toàn bộ API cần phiên |
| `GIAO_VIEN` | Giáo viên | Tài khoản, phân công, lớp, điểm danh, báo cáo |
| `NAM_HOC` | Năm học | Học kỳ, lớp, xếp lớp, phân công, điểm danh, Dashboard, báo cáo |
| `HOC_KY` | Học kỳ | Năm học, bộ lọc báo cáo |
| `LOP_HOC` | Lớp học | Xếp lớp, phân công, điểm danh, thống kê, Excel |
| `HOC_SINH` | Học sinh | Xếp lớp, điểm danh, báo cáo, Excel |
| `XEP_LOP` | Xếp lớp, chuyển lớp | Sĩ số, trạng thái, điểm danh, Dashboard, báo cáo |
| `PHAN_CONG_CHU_NHIEM` | Phân công | Lớp, quyền GVCN, điểm danh, thông báo, báo cáo |
| `BUOI_DIEM_DANH` | Điểm danh | Chuyển lớp, Dashboard, thông báo, báo cáo |
| `CHI_TIET_DIEM_DANH` | Điểm danh | Chuyển lớp, chuyên cần, báo cáo, Excel |
| `NHAT_KY_THAO_TAC` | Nhật ký | Truy vết thay đổi nghiệp vụ |

**Nguồn:** [database/schema.sql:9–207](../database/schema.sql#L9-L207).

## 4.2. Sơ đồ quan hệ dữ liệu nghiệp vụ cốt lõi

```mermaid
erDiagram
    NAM_HOC ||--o{ HOC_KY : contains
    NAM_HOC ||--o{ LOP_HOC : contains

    LOP_HOC ||--o{ XEP_LOP : has
    HOC_SINH ||--o{ XEP_LOP : studies

    LOP_HOC ||--o{ PHAN_CONG_CHU_NHIEM : assigned
    GIAO_VIEN ||--o{ PHAN_CONG_CHU_NHIEM : manages

    TAI_KHOAN |o--o| GIAO_VIEN : linked

    LOP_HOC ||--o{ BUOI_DIEM_DANH : organizes
    BUOI_DIEM_DANH ||--o{ CHI_TIET_DIEM_DANH : contains
    XEP_LOP ||--o{ CHI_TIET_DIEM_DANH : identifies
    HOC_SINH ||--o{ CHI_TIET_DIEM_DANH : receives
```

Sơ đồ trên giản lược các khóa ngoại ghép và nhóm bảng xác thực để tập trung vào nghiệp vụ.

## 4.3. Những ràng buộc dữ liệu cần đặc biệt bảo toàn

| ID đề xuất | Ràng buộc | Nơi bảo vệ hiện tại |
|---|---|---|
| INV-01 | Tối đa một năm hiện hành | [schema.sql:74–88](../database/schema.sql#L74-L88) |
| INV-02 | Học kỳ nằm trong năm và đúng thứ tự | [semester.service.js:16–35](../backend/src/modules/academics/services/semester.service.js#L16-L35) |
| INV-03 | Mã lớp và tên lớp duy nhất trong năm | [classroom.repository.js:54–80](../backend/src/modules/academics/repositories/classroom.repository.js#L54-L80) |
| INV-04 | Không làm mất lịch sử khi thay đổi năm | [academic-year.repository.js:13–53](../backend/src/modules/academics/repositories/academic-year.repository.js#L13-L53) |
| INV-05 | Không tồn tại hai giai đoạn học chồng lấn của một học sinh | [enrollment.service.js:46–53](../backend/src/modules/students/services/enrollment.service.js#L46-L53) |
| INV-06 | Không tồn tại hai phân công chồng lấn của cùng lớp | [homeroom.service.js:34–49](../backend/src/modules/teachers/services/homeroom.service.js#L34-L49) |
| INV-07 | Một lớp chỉ có một buổi theo ngày và sáng/chiều | [schema.sql:172–188](../database/schema.sql#L172-L188) |
| INV-08 | Một học sinh chỉ có một kết quả trong mỗi buổi | [schema.sql:189–204](../database/schema.sql#L189-L204) |
| INV-09 | Chi tiết điểm danh phải khớp lớp, học sinh và lần xếp lớp | [schema.sql:189–204](../database/schema.sql#L189-L204) |
| INV-10 | Chỉ chốt khi đủ kết quả hợp lệ | [attendance.service.js:91–102](../backend/src/modules/attendance/services/attendance.service.js#L91-L102) |
| INV-11 | Báo cáo chuyên cần chỉ tính buổi `LOCKED` | [report.repository.js:21–40](../backend/src/modules/reports/repositories/report.repository.js#L21-L40) |
| INV-12 | Các thay đổi liên quan phải thành công hoặc thất bại cùng nhau | [enrollment.repository.js:20–39](../backend/src/modules/students/repositories/enrollment.repository.js#L20-L39), [homeroom.repository.js:58–74](../backend/src/modules/teachers/repositories/homeroom.repository.js#L58-L74) |

Các mã `INV-*` là đề xuất phục vụ quản lý phụ thuộc, chưa được thêm vào dự án.

---

# 5. Các luồng nghiệp vụ xuyên suốt hệ thống

## 5.1. FLOW-01 — Khởi tạo năm học mới

```mermaid
graph TD
    A["Admin tạo năm học"] --> B["Kiểm tra mã và ngày"]
    B --> C{"Giao với năm khác?"}
    C -->|Có| D["Yêu cầu xác nhận"]
    C -->|Không| E["Tạo năm học"]
    D -->|Xác nhận| E

    E --> F["Tạo học kỳ nếu được chọn"]
    E --> G["Sao chép cấu trúc lớp nếu được chọn"]
    F --> H["Đồng bộ năm hiện hành"]
    G --> H

    H --> I["Ghi nhật ký"]
    I --> J["Năm học sẵn sàng sử dụng"]
    J --> K["Xếp học sinh"]
    J --> L["Phân công GVCN"]
```

### Quy tắc cần giữ

- Mã năm học đúng định dạng và duy nhất.
- Khoảng ngày hợp lệ.
- Giao nhau kể cả ngày biên phải được cảnh báo.
- Sao chép lớp phải được Admin lựa chọn.
- Chỉ sao chép cấu trúc lớp.
- Không tự động sao chép học sinh, phân công và điểm danh.
- Không bắt buộc luôn có một năm hiện hành.

**Bằng chứng**

- [SY-BR-003 đến SY-BR-016](features/F2.1-school-years/business-rules.md#L30-L43)
- [AcademicYearsPage.jsx:165–173](../frontend/src/components/academic-years/AcademicYearsPage.jsx#L165-L173)
- [academic-year.repository.js:69–121](../backend/src/modules/academics/repositories/academic-year.repository.js#L69-L121)
- [school-years.spec.js:165–188](../tests/e2e/school-years.spec.js#L165-L188)

### Ảnh hưởng khi sửa

Cần kiểm tra lại học kỳ, danh sách lớp, đăng nhập, năm mặc định của các màn hình, báo cáo và tính nguyên vẹn dữ liệu năm trước.

---

## 5.2. FLOW-02 — Thay đổi năm hiện hành

```text
Admin chọn năm đang diễn ra
    → Xác nhận
    → Kiểm tra năm hợp lệ
    → Bỏ cờ năm hiện hành cũ
    → Đặt cờ năm mới
    → Ghi nhật ký
    → Các màn hình xác định lại năm mặc định
```

Hai khái niệm cần được giữ riêng:

| Khái niệm | Ý nghĩa |
|---|---|
| Năm đang diễn ra | Hôm nay nằm trong khoảng ngày bắt đầu và kết thúc |
| Năm hiện hành | Năm được chọn làm mặc định |

Có thể có nhiều năm đang diễn ra nếu khoảng thời gian giao nhau, nhưng chỉ có tối đa một năm hiện hành.

Việc đổi năm hiện hành phải giữ nguyên toàn bộ liên kết dữ liệu lịch sử.

**Bằng chứng**

- [current-year.service.js:17–42](../backend/src/modules/academics/services/current-year.service.js#L17-L42)
- [schema.sql:74–88](../database/schema.sql#L74-L88)
- [SY-BR-010 đến SY-BR-015](features/F2.1-school-years/business-rules.md#L37-L42)

---

## 5.3. FLOW-03 — Tạo lớp và xếp học sinh

```mermaid
graph TD
    A["Năm học hợp lệ"] --> B["Tạo lớp"]
    C["Hồ sơ học sinh"] --> D["Chọn năm và lớp"]
    B --> D
    D --> E["Chọn ngày vào lớp"]
    E --> F["Kiểm tra khoảng thời gian"]
    F --> G["Kiểm tra lịch sử xếp lớp"]
    G --> H["Kiểm tra buổi đã chốt"]
    H --> I["Tạo XEP_LOP"]

    I --> J["Sĩ số lớp"]
    I --> K["Trạng thái học sinh"]
    I --> L["Danh sách điểm danh"]
    I --> M["Dashboard"]
    I --> N["Excel"]
```

Một hồ sơ học sinh có thể tồn tại độc lập với lớp. Quan hệ giữa học sinh và lớp được xác lập qua `XEP_LOP`.

### Quy tắc cần giữ

- Lớp thuộc đúng năm học.
- Ngày vào lớp nằm trong năm.
- Không chồng lấn giai đoạn học.
- Không thêm học sinh vào khoảng thời gian làm sai buổi đã chốt.
- Trạng thái học sinh được tính theo hiệu lực thời gian.

**Bằng chứng**

- [EnrollmentDialog.jsx:21–73](../frontend/src/components/students/EnrollmentDialog.jsx#L21-L73)
- [enrollment.service.js:16–53](../backend/src/modules/students/services/enrollment.service.js#L16-L53)
- [student.repository.js:8–32](../backend/src/modules/students/repositories/student.repository.js#L8-L32)
- [HS-BR-01 đến HS-BR-08](features/F3.1-students/business-rules.md#L5-L12)

---

## 5.4. FLOW-04 — Chuyển lớp

Đây là một trong những luồng có rủi ro dữ liệu cao nhất.

Giả sử học sinh `HS-2026-0001` chuyển từ lớp 10A sang 10B vào ngày 15/10/2026.

| Giai đoạn | Lớp | Từ ngày | Đến ngày |
|---|---|---|---|
| Cũ | 10A | 01/09/2026 | 15/10/2026 |
| Mới | 10B | 15/10/2026 | NULL |

Ngày kết thúc được loại khỏi khoảng hiệu lực.

| Ngày kiểm tra | Thuộc 10A | Thuộc 10B |
|---|---|---|
| 14/10/2026 | Có | Không |
| 15/10/2026 | Không | Có |
| 16/10/2026 | Không | Có |

### Luồng xử lý

```mermaid
graph TD
    A["Chọn học sinh chuyển lớp"] --> B["Xác định lần xếp lớp nguồn"]
    B --> C["Kiểm tra lớp đích và ngày chuyển"]
    C --> D{"Có dữ liệu điểm danh bị ảnh hưởng?"}

    D -->|Có| E["Từ chối chuyển"]
    D -->|Không| F["Đóng giai đoạn cũ"]
    F --> G["Kiểm tra chồng lấn"]
    G --> H["Tạo giai đoạn mới"]
    H --> I["Ghi nhật ký"]
    I --> J["Commit giao dịch"]

    J --> K["Cập nhật sĩ số hai lớp"]
    J --> L["Danh sách điểm danh theo ngày"]
    J --> M["Bảo toàn báo cáo lịch sử"]
```

### Quy tắc đặc biệt

1. Phải xác định đúng một giai đoạn nguồn đang hiệu lực.
2. Lớp đích khác lớp nguồn và thuộc cùng năm.
3. Ngày chuyển sau ngày bắt đầu giai đoạn nguồn.
4. Kiểm tra dữ liệu điểm danh ở cả lớp nguồn và lớp đích.
5. Không sửa trực tiếp lịch sử thành một lớp duy nhất.
6. Khi một bước thất bại phải rollback toàn bộ giao dịch.

**Bằng chứng**

- [enrollment.service.js:25–53](../backend/src/modules/students/services/enrollment.service.js#L25-L53)
- [enrollment.repository.js:20–39](../backend/src/modules/students/repositories/enrollment.repository.js#L20-L39)
- [enrollment.repository.js:72–95](../backend/src/modules/students/repositories/enrollment.repository.js#L72-L95)
- [report.repository.js:27–32](../backend/src/modules/reports/repositories/report.repository.js#L27-L32)

### Phạm vi hồi quy bắt buộc

- Lịch sử xếp lớp.
- Sĩ số lớp nguồn và đích.
- Chi tiết hai lớp.
- Trạng thái học sinh.
- Điểm danh trước, đúng và sau ngày chuyển.
- Báo cáo lịch sử.
- Xuất Excel liên quan.
- Nhật ký thao tác.

---

## 5.5. FLOW-05 — Phân công và thay giáo viên chủ nhiệm

```mermaid
graph TD
    A["Hồ sơ giáo viên"] --> B["Phân công GVCN"]
    C["Năm học và lớp"] --> B
    B --> D["PHAN_CONG_CHU_NHIEM"]

    E["Tài khoản liên kết"] --> F["Xác định GVCN đăng nhập"]
    D --> F

    F --> G["Danh sách lớp được xem"]
    F --> H["Danh sách học sinh"]
    F --> I["Điểm danh"]
    F --> J["Báo cáo"]
    F --> K["Thông báo"]

    D --> L["Hiển thị GVCN của lớp"]
    D --> M["Excel phân công"]
```

Khi thay GVCN, hệ thống cần bảo toàn lịch sử tương tự chuyển lớp.

Ví dụ GVCN A được thay bằng GVCN B từ 15/10/2026.

| Thời điểm | GVCN chịu trách nhiệm theo lịch sử |
|---|---|
| 14/10/2026 | A |
| 15/10/2026 | B |
| 16/10/2026 | B |

### Điểm quan trọng về quyền

Chức năng điểm danh hiện kiểm tra hai điều kiện thời gian khác nhau.

| Thao tác | Điều kiện nghiệp vụ |
|---|---|
| Xem buổi điểm danh | Có phân công phù hợp tại ngày được chọn |
| Ghi hoặc chốt | Có phạm vi xem hợp lệ và đang phụ trách lớp tại hôm nay |
| Mở khóa | Chỉ Admin |
| Xem báo cáo | Có quyền đọc và dữ liệu thuộc giai đoạn được phụ trách |

Ví dụ, một GVCN cũ có thể có quyền xem dữ liệu thời kỳ mình phụ trách nhưng không còn quyền ghi dữ liệu khi đã bàn giao lớp, tùy quyền tài khoản.

**Bằng chứng**

- [homeroom.service.js:28–49](../backend/src/modules/teachers/services/homeroom.service.js#L28-L49)
- [homeroom.repository.js:58–74](../backend/src/modules/teachers/repositories/homeroom.repository.js#L58-L74)
- [attendance.repository.js:7–36](../backend/src/modules/attendance/repositories/attendance.repository.js#L7-L36)
- [attendance.service.js:40–44](../backend/src/modules/attendance/services/attendance.service.js#L40-L44)
- [report.repository.js:34–38](../backend/src/modules/reports/repositories/report.repository.js#L34-L38)
- [PC-BR-01 đến PC-BR-06](features/F4.2-homeroom/business-rules.md#L5-L10)

Đây là nhóm ca hồi quy cần kiểm tra kỹ mỗi khi sửa phân công hoặc phân quyền.

---

## 5.6. FLOW-06 — Điểm danh, lưu, chốt và mở khóa

```mermaid
stateDiagram-v2
    [*] --> ChuaCoBuoi

    ChuaCoBuoi --> OPEN: Lưu kết quả đầu tiên
    PLANNED --> OPEN: Lưu kết quả
    OPEN --> OPEN: Lưu bổ sung
    OPEN --> LOCKED: Đủ kết quả và chốt
    LOCKED --> OPEN: Admin mở khóa

    LOCKED --> LOCKED: Chốt lại
    CANCELLED --> CANCELLED: Từ chối ghi và chốt
```

Sơ đồ mô tả các trạng thái và hành vi được xử lý trong Service hiện tại. Chưa kết luận có đầy đủ giao diện tạo lịch hoặc hủy buổi.

### Luồng xử lý dữ liệu

1. Chọn năm, lớp, ngày và buổi.
2. Kiểm tra tài khoản và quyền.
3. Xác định học sinh đang thuộc lớp tại ngày đó.
4. Đọc kết quả đã lưu.
5. Người dùng đánh dấu và nhập ghi chú.
6. Kiểm tra dữ liệu có bị thay đổi bởi phiên khác.
7. Lưu kết quả và nhật ký.
8. Kiểm tra độ đầy đủ trước khi chốt.
9. Buổi đã chốt trở thành nguồn dữ liệu báo cáo.

**Bằng chứng**

- [school-records.js:25–38](../frontend/src/api/school-records.js#L25-L38)
- [attendance.routes.js:7–14](../backend/src/modules/attendance/routes/attendance.routes.js#L7-L14)
- [attendance.service.js:51–112](../backend/src/modules/attendance/services/attendance.service.js#L51-L112)
- [DD-BR-01 đến DD-BR-08](features/F5.1-attendance/business-rules.md#L5-L12)

### Ảnh hưởng khi trạng thái thay đổi

| Chức năng | `OPEN` | `LOCKED` |
|---|---|---|
| Sửa kết quả | Được nếu đủ quyền | Bị chặn |
| Báo cáo chuyên cần | Không tính | Được tính nếu thuộc phạm vi |
| Excel báo cáo | Không tính | Được tính nếu thuộc phạm vi |
| Thông báo chưa hoàn tất | Có thể xuất hiện | Không xuất hiện |
| Chuyển lớp | Kiểm tra kết quả bị ảnh hưởng | Có thể bị chặn theo khoảng thời gian |
| Dashboard chuyên cần | Không tính vào tỷ lệ đã chốt | Được tính theo khoảng Dashboard |

**Nguồn**

- [report.repository.js:21–40](../backend/src/modules/reports/repositories/report.repository.js#L21-L40)
- [notification.repository.js:12–27](../backend/src/modules/notifications/repositories/notification.repository.js#L12-L27)
- [dashboard.repository.js:38–54](../backend/src/modules/dashboard/repositories/dashboard.repository.js#L38-L54)
- [enrollment.repository.js:72–92](../backend/src/modules/students/repositories/enrollment.repository.js#L72-L92)

**Hệ quả:** Khi Admin mở khóa một buổi, cần kiểm tra số liệu báo cáo có được tính lại đúng hay không, vì buổi đó đã quay về `OPEN`.

---

## 5.7. FLOW-07 — Báo cáo chuyên cần

```mermaid
graph LR
    A["Năm học và học kỳ"] --> F["Xác định bộ lọc"]
    B["Vai trò và quyền"] --> F
    C["Phân công chủ nhiệm"] --> F

    F --> G["Truy vấn buổi LOCKED"]
    D["Lịch sử xếp lớp"] --> G
    E["Chi tiết điểm danh"] --> G

    G --> H["Tổng hợp kết quả"]
    H --> I["Báo cáo web"]
    H --> J["Excel báo cáo"]
    H --> K["Trang chủ GVCN"]
```

Báo cáo phụ thuộc đồng thời vào:

- Năm học và khoảng ngày.
- Học kỳ.
- Khối và lớp.
- Học sinh.
- Lịch sử xếp lớp tại ngày điểm danh.
- Giai đoạn phân công của GVCN.
- Trạng thái buổi điểm danh.
- Chi tiết kết quả.

Một điểm tốt trong thiết kế hiện tại là API Excel báo cáo gọi lại `reports.report()`. Điều này giúp giảm nguy cơ web và Excel sử dụng hai công thức tổng hợp khác nhau.

**Bằng chứng**

- [report.routes.js:8–10](../backend/src/modules/reports/routes/report.routes.js#L8-L10)
- [report.service.js:28–58](../backend/src/modules/reports/services/report.service.js#L28-L58)
- [report.repository.js:5–40](../backend/src/modules/reports/repositories/report.repository.js#L5-L40)
- [export.service.js:19–30](../backend/src/modules/excel/services/export.service.js#L19-L30)

---

## 5.8. FLOW-08 — Nhập và xuất Excel

### Nhập Excel

```text
Tệp Excel
    → Đọc workbook
    → Chuẩn hóa dữ liệu
    → Kiểm tra nghiệp vụ hồ sơ
    → Kiểm tra trùng trong tệp
    → Kiểm tra trùng trong database
    → Xem trước
    → Xác nhận nhập
    → Ghi dữ liệu và nhật ký
```

Quy tắc quan trọng là khi còn dòng lỗi, hệ thống không thực hiện nhập một phần trong đường xử lý hiện tại.

**Bằng chứng:** [import.service.js:38–92](../backend/src/modules/excel/services/import.service.js#L38-L92).

### Xuất Excel

| Loại Excel | Phụ thuộc nghiệp vụ | Bằng chứng |
|---|---|---|
| Danh sách lớp | Năm, ngày xem, khối, GVCN, từ khóa | [classroom-export.service.js:5–14](../backend/src/modules/excel/services/classroom-export.service.js#L5-L14) |
| Danh sách học sinh | Hồ sơ, năm, lớp, trạng thái, tìm kiếm | [student.routes.js:26–28](../backend/src/modules/students/routes/student.routes.js#L26-L28) |
| Phân công chủ nhiệm | Lớp và giai đoạn phân công | [management.routes.js:17](../backend/src/modules/management.routes.js#L17) |
| Báo cáo chuyên cần | Kết quả tổng hợp và quyền truy cập | [report.routes.js:8–10](../backend/src/modules/reports/routes/report.routes.js#L8-L10) |

### Yêu cầu hồi quy chung cho Excel

- Đúng bộ lọc.
- Đúng phạm vi quyền.
- Đủ toàn bộ kết quả lọc, bao gồm các trang khác.
- Không sai mã có số 0 ở đầu.
- Không sai ngày tháng và tiếng Việt.
- Không xuất dữ liệu ngoài phạm vi lớp.
- File tải về mở và đọc được.
- Kết quả Excel đối chiếu được với dữ liệu trên web.

---

# 6. Business rule cần bảo toàn theo từng chức năng

Bảng dưới đây tổng hợp các quy tắc có ảnh hưởng liên module. Nội dung chi tiết vẫn nên đặt trong hồ sơ nghiệp vụ gốc.

| Module | Business rule quan trọng | Hậu quả nếu vi phạm |
|---|---|---|
| Năm học | SY-BR-005, 008, 010–017 | Sai năm mặc định, mất phạm vi dữ liệu, sai lịch sử |
| Học kỳ | SY-BR-006, 007 | Báo cáo theo kỳ sai hoặc giao nhau |
| Lớp học | CL-BR-03, 05–10, 14–15 | Trùng lớp, sai sĩ số, hỏng dữ liệu lịch sử |
| Học sinh | HS-BR-01–05 | Sai trạng thái, sai Excel, mất liên kết lịch sử |
| Xếp lớp | HS-BR-06 | Một học sinh xuất hiện ở nhiều lớp cùng thời điểm |
| Chuyển lớp | HS-BR-07, 08 | Sai điểm danh, sai sĩ số, thay đổi báo cáo cũ |
| Giáo viên | GV-BR-02, 05, 06 | Sai định danh, mất liên kết tài khoản và phân công |
| Phân công | PC-BR-01–06 | Sai phạm vi quyền, sai lịch sử GVCN |
| Điểm danh | DD-BR-01–08 | Sai kết quả, chốt thiếu, sửa dữ liệu trái quyền |
| Báo cáo | Chỉ tính buổi chốt và đúng phạm vi lịch sử | Sai tỷ lệ chuyên cần |
| Excel | Áp dụng đúng bộ lọc và quyền tương ứng | Sai dữ liệu xuất hoặc lộ dữ liệu |
| Nhật ký | Ghi cùng giao dịch với thay đổi cần truy vết | Khó đối chiếu khi phát sinh lỗi |

### Nguồn quy tắc chính thức

- [F2.1 – Business Rules:28–49](features/F2.1-school-years/business-rules.md#L28-L49)
- [F2.3 – Business Rules:7–21](features/F2.3-classrooms/business-rules.md#L7-L21)
- [F3 – Business Rules:5–12](features/F3.1-students/business-rules.md#L5-L12)
- [F4.1 – Business Rules:5–10](features/F4.1-teachers/business-rules.md#L5-L10)
- [F4.2 – Business Rules:5–10](features/F4.2-homeroom/business-rules.md#L5-L10)
- [F5.1 – Business Rules:5–12](features/F5.1-attendance/business-rules.md#L5-L12)

## 6.1. Quy tắc thời gian dùng chung

Đây là phần mình đánh giá cần được ưu tiên ghi rõ trong tài liệu phụ thuộc.

| Đối tượng | Quy ước |
|---|---|
| Năm học | Bao gồm ngày bắt đầu và ngày kết thúc |
| Học kỳ | Bao gồm ngày bắt đầu và ngày kết thúc |
| Xếp lớp | Bao gồm ngày bắt đầu, loại ngày kết thúc |
| Phân công GVCN | Bao gồm ngày bắt đầu, loại ngày kết thúc |
| Điểm danh | Theo ngày học cụ thể |
| Trạng thái học sinh | Theo hiệu lực hôm nay |
| Báo cáo | Theo khoảng ngày và dữ liệu lịch sử |
| Dashboard | Một số chỉ số tính đến hôm nay |
| Thông báo | Buổi chưa hoàn tất trong phạm vi bảy ngày được truy vấn |

Với xếp lớp và phân công, điều kiện hiệu lực tương ứng với:

```sql
TuNgay <= ngayCanXem
AND (DenNgay IS NULL OR ngayCanXem < DenNgay)
```

Nếu thay nhầm `<` thành `<=`, học sinh hoặc GVCN có thể xuất hiện ở cả giai đoạn cũ lẫn mới tại ngày chuyển giao.

**Bằng chứng**

- [attendance.repository.js:12–34](../backend/src/modules/attendance/repositories/attendance.repository.js#L12-L34)
- [report.repository.js:28–38](../backend/src/modules/reports/repositories/report.repository.js#L28-L38)
- [notification.repository.js:18–25](../backend/src/modules/notifications/repositories/notification.repository.js#L18-L25)

---

# 7. Ma trận kiểm thử hồi quy đề xuất

## 7.1. Quy ước

| Ký hiệu | Ý nghĩa |
|---|---|
| 🔴 | Hồi quy bắt buộc khi thay đổi nghiệp vụ hoặc dữ liệu nguồn |
| 🟠 | Hồi quy khi thay đổi ảnh hưởng đường xử lý tương ứng |
| — | Chưa xác định phụ thuộc đáng kể trong phạm vi khảo sát |

Viết tắt:

- **NH** — Năm học và học kỳ.
- **LH** — Lớp học.
- **HS** — Hồ sơ học sinh.
- **XL** — Xếp lớp, chuyển lớp.
- **GV** — Giáo viên.
- **PC** — Phân công.
- **DD** — Điểm danh.
- **BC** — Báo cáo.
- **DB** — Dashboard và thông báo.
- **EX** — Excel.
- **PQ** — Tài khoản và phân quyền.
- **NK** — Nhật ký.

## 7.2. Ma trận ảnh hưởng tổng thể

Đọc theo hàng. Ví dụ, sửa phân công thì xem hàng `PC` để biết những chức năng cần kiểm tra lại.

| Sửa ↓ / Kiểm tra → | NH | LH | HS | XL | GV | PC | DD | BC | DB | EX | PQ | NK |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **NH** | 🔴 | 🔴 | 🔴 | 🔴 | — | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🟠 | 🔴 |
| **LH** | 🔴 | 🔴 | 🟠 | 🔴 | — | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🟠 | 🔴 |
| **HS** | — | 🟠 | 🔴 | 🔴 | — | — | 🔴 | 🔴 | 🔴 | 🔴 | 🟠 | 🟠 |
| **XL** | 🔴 | 🔴 | 🔴 | 🔴 | — | 🟠 | 🔴 | 🔴 | 🔴 | 🔴 | 🟠 | 🔴 |
| **GV** | — | 🔴 | — | — | 🔴 | 🔴 | 🟠 | 🟠 | 🟠 | 🔴 | 🔴 | 🟠 |
| **PC** | 🔴 | 🔴 | 🟠 | — | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 |
| **DD** | 🔴 | 🔴 | 🟠 | 🔴 | — | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 |
| **BC** | 🟠 | 🟠 | 🟠 | 🟠 | — | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | — |
| **DB** | 🟠 | 🟠 | 🟠 | 🟠 | 🟠 | 🟠 | 🔴 | 🟠 | 🔴 | — | 🔴 | — |
| **EX** | 🟠 | 🔴 | 🔴 | 🟠 | 🔴 | 🔴 | 🟠 | 🔴 | — | 🔴 | 🔴 | 🟠 |
| **PQ** | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 |
| **NK** | 🟠 | 🟠 | — | 🟠 | — | 🟠 | 🟠 | — | — | 🟠 | 🔴 | 🔴 |

Đây là **ma trận đề xuất dựa trên mức độ ảnh hưởng**, chưa phải kết quả kiểm thử.

Nếu chỉ sửa CSS, chính tả hoặc bố cục cục bộ, phạm vi kiểm thử có thể thu hẹp theo thay đổi thực tế.

## 7.3. Ma trận chi tiết theo lý do hồi quy

| ID | Khi thay đổi | Cần kiểm tra lại | Lý do |
|---|---|---|---|
| REG-01 | Ngày bắt đầu, kết thúc năm | Học kỳ, xếp lớp, phân công, điểm danh | Có thể đẩy dữ liệu hiện hữu ra ngoài năm |
| REG-02 | Chọn năm hiện hành | Đăng nhập, danh sách lớp, Dashboard, báo cáo | Nhiều màn hình sử dụng năm mặc định |
| REG-03 | Sao chép lớp | Lớp năm mới, xếp lớp, phân công | Không được sao chép quan hệ lịch sử |
| REG-04 | Học kỳ | Năm học, báo cáo, Excel chuyên cần | Thay đổi khoảng dữ liệu báo cáo |
| REG-05 | Mã hoặc tên lớp | Tìm kiếm, chi tiết, điểm danh, báo cáo, Excel | Các màn hình cùng hiển thị định danh lớp |
| REG-06 | Đổi khối hoặc xóa lớp | Xếp lớp, phân công, điểm danh | Phải bảo toàn dữ liệu phụ thuộc |
| REG-07 | Mã học sinh | CRUD, nhập Excel, điểm danh, báo cáo | Dùng chung validation và định danh hiển thị |
| REG-08 | Trạng thái học sinh | Bảng học sinh, Excel, Dashboard | Có nhiều tiêu chí thời gian |
| REG-09 | Xếp lớp | Sĩ số, trạng thái, điểm danh, Dashboard | Cùng sử dụng `XEP_LOP` |
| REG-10 | Chuyển lớp | Hai lớp, điểm danh, báo cáo lịch sử | Thay đổi hiệu lực theo ngày |
| REG-11 | Giáo viên | Tài khoản, phân công, bộ lọc lớp, Excel | Hồ sơ liên kết định danh và quyền |
| REG-12 | Thay GVCN | GVCN cũ và mới, báo cáo, thông báo | Quyền phụ thuộc giai đoạn phân công |
| REG-13 | Lưu điểm danh | Roster, ghi chú, lịch sử, xung đột phiên | Dữ liệu có thể thay đổi đồng thời |
| REG-14 | Chốt điểm danh | Báo cáo, Dashboard, Excel, chuyển lớp | `LOCKED` thay đổi điều kiện sử dụng dữ liệu |
| REG-15 | Mở khóa | Báo cáo, Dashboard, thông báo, lịch sử | Buổi không còn thuộc tập đã chốt |
| REG-16 | Công thức báo cáo | Trang chủ GVCN, Excel, phạm vi ngày | Dùng chung kết quả tổng hợp |
| REG-17 | Nhập Excel | CRUD học sinh, giáo viên, nhật ký | Dùng chung validator và thao tác ghi |
| REG-18 | Xuất Excel | Bộ lọc trên web, quyền, tổng số dòng | Cần bảo đảm nhất quán |
| REG-19 | Quyền | Tất cả API và menu tương ứng | Có thể mở hoặc chặn nhầm chức năng |
| REG-20 | Nhật ký | Các giao dịch ghi nghiệp vụ | Lỗi nhật ký có thể làm rollback |
| REG-21 | Navigation | Toàn bộ màn hình, đặc biệt điểm danh | Có thể mất trạng thái chưa lưu |
| REG-22 | Component phân trang | Danh sách và điểm danh nhiều trang | Có thể mất lựa chọn hoặc tính thiếu dữ liệu |

---

# 8. Bộ kịch bản hồi quy xuyên chức năng ưu tiên cao

Mình đề xuất tạo một bộ ca hồi quy nghiệp vụ trên cùng tập dữ liệu để phát hiện lỗi liên module.

## 8.1. Dữ liệu giả lập đề xuất

| Đối tượng | Dữ liệu |
|---|---|
| Năm học | 2026–2027 |
| Thời gian | 01/09/2026 – 31/05/2027 |
| Lớp | 10A, 10B |
| GVCN | GV01, GV02 |
| Học sinh | HS-2026-0001 đến HS-2026-0012 |
| Ngày chuyển lớp | 15/10/2026 |
| Ngày thay GVCN | 01/11/2026 |
| Tài khoản | Admin, GVCN cũ, GVCN mới |

Đây là dữ liệu đề xuất cho môi trường kiểm thử độc lập, chưa nạp vào database.

## 8.2. Danh sách ca kiểm thử

| ID | Kịch bản | Kết quả mong đợi | Ưu tiên |
|---|---|---|---|
| CROSS-01 | Tạo năm và sao chép lớp | Có cấu trúc lớp, không có lịch sử học sinh và GVCN từ năm cũ | P0 |
| CROSS-02 | Thu hẹp năm làm mất ngày điểm danh | Từ chối thay đổi | P0 |
| CROSS-03 | Đổi năm hiện hành | Dữ liệu lịch sử không thay đổi | P0 |
| CROSS-04 | Xếp học sinh vào lớp | Sĩ số, hồ sơ và danh sách điểm danh đúng ngày | P0 |
| CROSS-05 | Xếp trùng thời gian | Từ chối, không ghi dữ liệu dở dang | P0 |
| CROSS-06 | Chuyển lớp ngày 15/10 | Ngày 14 thuộc lớp cũ, ngày 15 thuộc lớp mới | P0 |
| CROSS-07 | Chuyển khi có buổi đã chốt bị ảnh hưởng | Từ chối, giữ nguyên lịch sử | P0 |
| CROSS-08 | Thay GVCN | Hai tài khoản có phạm vi đúng theo ngày | P0 |
| CROSS-09 | GVCN truy cập lớp ngoài phân công | Backend từ chối hoặc không trả dữ liệu ngoài phạm vi | P0 |
| CROSS-10 | Lưu một phần điểm danh | Cho lưu, chưa cho chốt | P0 |
| CROSS-11 | Chốt đủ kết quả | Báo cáo và Excel cập nhật đúng | P0 |
| CROSS-12 | Admin mở khóa | Buổi bị loại khỏi tập báo cáo đã chốt | P0 |
| CROSS-13 | Chốt lại sau khi sửa | Số liệu cập nhật, không nhân đôi | P0 |
| CROSS-14 | Hai phiên cùng sửa điểm danh | Phát hiện dữ liệu cũ bị thay đổi | P0 |
| CROSS-15 | Điểm danh 12 học sinh rồi chuyển trang bảng | Giữ đầy đủ bản nháp và thống kê | P0 |
| CROSS-16 | Rời màn hình khi chưa lưu | Theo cơ chế bảo vệ bản nháp sau khi thống nhất | P0 |
| CROSS-17 | Lọc giáo viên mã `none` | Web và Excel trả đúng lớp được phân công | P1 |
| CROSS-18 | Nhập Excel có một dòng sai | Không nhập một phần | P0 |
| CROSS-19 | Tắt quyền đọc điểm danh | Kiểm tra điểm danh, báo cáo, Trang chủ và Excel GVCN | P0 |
| CROSS-20 | Ghi nhật ký thất bại trong giao dịch | Dữ liệu nghiệp vụ liên quan được rollback | P0 |
| CROSS-21 | Xác nhận giao năm rồi tập giao thay đổi | Yêu cầu xác nhận lại theo SY-BR-005 | P1 |
| CROSS-22 | Xếp lớp tương lai | Phân biệt trạng thái hôm nay và lịch sử xếp lớp trong năm | P1 |

**Trạng thái toàn bộ 22 ca đề xuất trong đợt khảo sát này: NOT RUN.**

Một số tình huống đã có bằng chứng lịch sử hoặc bài kiểm thử thành phần. Cần ánh xạ chúng trước khi tạo bài mới để tránh trùng lặp.

---

# 9. Đối chiếu với `overview.md`

Mình sử dụng [overview.md ở thư mục gốc](https://github.com/ThienNguyen62/project1-hust/blob/3e31c7dcbc3aca79e48bf63223dc13d41c606df0/overview.md), là báo cáo đánh giá ngày 19/12/2026.

## 9.1. Lỗi hoặc hành vi bất lợi đã có bằng chứng tái hiện

### BUG-01 — Mất bản nháp điểm danh khi rời màn hình

**Mức ưu tiên đề xuất: Cao.**

Báo cáo trước đã tái hiện bằng Chrome với API mô phỏng.

Người dùng đánh dấu điểm danh nhưng chưa lưu, chuyển sang Trang chủ rồi quay lại và mất dữ liệu đã nhập.

**Quan hệ bị ảnh hưởng**

```text
Dashboard điều hướng
    → AttendancePage bị tháo khỏi giao diện
    → Trạng thái bản nháp bị mất
    → Người dùng phải nhập lại
```

Cơ chế bảo vệ khi thay đổi phạm vi nội bộ màn hình chưa bao phủ toàn bộ điều hướng ứng dụng.

**Bằng chứng**

- [overview.md:39–49](https://github.com/ThienNguyen62/project1-hust/blob/3e31c7dcbc3aca79e48bf63223dc13d41c606df0/overview.md#L39-L49)
- [Dashboard.jsx:68–89](../frontend/src/Dashboard.jsx#L68-L89)
- [AttendancePage.jsx:33–93](../frontend/src/components/teachers/AttendancePage.jsx#L33-L93)

**Phạm vi cần kiểm tra khi sửa**

- Đổi lớp, ngày, buổi.
- Chuyển trang bảng.
- Chuyển menu.
- Back/Forward.
- Tải lại trang.
- Đăng xuất.
- Đang lưu hoặc lưu thất bại.

Hành vi mất nháp đã được tái hiện. Cách bảo vệ cụ thể khi rời trang vẫn cần thống nhất.

---

### BUG-02 — Mã giáo viên `none` xung đột bộ lọc

**Mức ưu tiên đề xuất: Cao.**

Quy tắc giáo viên cho phép mã `none`, trong khi bộ lọc lớp sử dụng chuỗi `none` để biểu diễn lớp chưa có GVCN.

| Lớp | GVCN |
|---|---|
| 10A | Giáo viên có mã `none` |
| 10B | Chưa có giáo viên |

Khi lọc giáo viên mã `none`, kết quả đã ghi nhận trước đây trả về 10B thay vì 10A.

Lỗi ảnh hưởng đồng thời web và Excel.

**Bằng chứng**

- [overview.md:65–71](https://github.com/ThienNguyen62/project1-hust/blob/3e31c7dcbc3aca79e48bf63223dc13d41c606df0/overview.md#L65-L71)
- [teacher.service.js:21–33](../backend/src/modules/teachers/services/teacher.service.js#L21-L33)
- [ClassroomsPage.jsx:91–122](../frontend/src/components/classrooms/ClassroomsPage.jsx#L91-L122)
- [classroom-export.service.js:5–14](../backend/src/modules/excel/services/classroom-export.service.js#L5-L14)

**Hướng xử lý đề xuất:** Tách trạng thái chưa phân công khỏi định danh giáo viên, ưu tiên sử dụng `teacherId` và một điều kiện riêng cho trạng thái phân công.

---

### BUG-03 — Xác nhận giao năm học chưa đối chiếu đầy đủ

**Mức ưu tiên đề xuất: Cao.**

Repository hiện kiểm tra danh sách năm đang giao có nằm trong danh sách đã xác nhận hay không.

Khi danh sách giao thực tế bị thu hẹp, xác nhận cũ vẫn có thể được chấp nhận.

Điều này chưa phù hợp hoàn toàn với yêu cầu xác nhận lại khi danh sách giao thay đổi.

**Bằng chứng**

- [overview.md:73–79](https://github.com/ThienNguyen62/project1-hust/blob/3e31c7dcbc3aca79e48bf63223dc13d41c606df0/overview.md#L73-L79)
- [academic-year.repository.js:75–87](../backend/src/modules/academics/repositories/academic-year.repository.js#L75-L87)
- [SY-BR-005](features/F2.1-school-years/business-rules.md#L32)

**Giới hạn bằng chứng:** Đã kiểm tra bằng kết nối giả trong đợt đánh giá trước. Chưa có căn cứ kết luận hệ thống cho phép lưu một năm giao mới chưa được xác nhận.

---

## 9.2. Rủi ro tiềm ẩn suy ra từ mã nguồn

| ID | Rủi ro | Tác động | Bằng chứng |
|---|---|---|---|
| RISK-01 | Hai Admin cùng sửa hồ sơ | Có thể ghi đè thay đổi của nhau | [student.repository.js:62–82](../backend/src/modules/students/repositories/student.repository.js#L62-L82), [teacher.repository.js:18–42](../backend/src/modules/teachers/repositories/teacher.repository.js#L18-L42) |
| RISK-02 | Ràng buộc tên lớp chủ yếu nằm ở Repository | Đường ghi mới có thể tạo tên trùng | [classroom.repository.js:54–80](../backend/src/modules/academics/repositories/classroom.repository.js#L54-L80), [schema.sql:107–118](../database/schema.sql#L107-L118) |
| RISK-03 | Nhiều lớp điểm danh đồng thời khóa cùng năm | Có thể tăng thời gian chờ | [attendance.repository.js:49–69](../backend/src/modules/attendance/repositories/attendance.repository.js#L49-L69) |
| RISK-04 | Ghi lần lượt từng kết quả và nhật ký | Có thể tăng thời gian lưu lớp đông | [attendance.service.js:78–85](../backend/src/modules/attendance/services/attendance.service.js#L78-L85) |
| RISK-05 | Phân trang học sinh phía frontend | Tải nhiều dữ liệu khi trường lớn | [student.repository.js:8–32](../backend/src/modules/students/repositories/student.repository.js#L8-L32), [PaginatedTable.jsx:1–28](../frontend/src/components/shared/PaginatedTable.jsx#L1-L28) |
| RISK-06 | Xây dựng Excel chuyên cần trong bộ nhớ | Có thể tiêu thụ nhiều RAM | [export.service.js:19–30](../backend/src/modules/excel/services/export.service.js#L19-L30) |
| RISK-07 | Điều hướng phụ thuộc thứ tự menu | Đổi thứ tự có thể mở sai màn hình | [Dashboard.jsx:68–89](../frontend/src/Dashboard.jsx#L68-L89) |
| RISK-08 | Import sử dụng repository giả để gọi `save()` | Thay đổi Service có thể làm hỏng xem trước Excel | [import.service.js:38–72](../backend/src/modules/excel/services/import.service.js#L38-L72) |
| RISK-09 | Quy tắc hiệu lực thời gian xuất hiện ở nhiều truy vấn | Có thể sai lệch giữa điểm danh, báo cáo và thông báo | [AttendanceRepository:7–36](../backend/src/modules/attendance/repositories/attendance.repository.js#L7-L36), [ReportRepository:21–40](../backend/src/modules/reports/repositories/report.repository.js#L21-L40) |

Các rủi ro trên chưa được tái hiện đầy đủ bằng kiểm thử đồng thời hoặc đo tải. Chưa nên ghi nhận là lỗi thực tế.

---

## 9.3. Những nghiệp vụ cần người dùng quyết định

### DEC-01 — Có cho phép điểm danh tương lai không?

Đây là quyết định nghiệp vụ quan trọng nhất hiện tại.

Theo đánh giá trước, Admin có thể đi tới thao tác chốt buổi tương lai trong kiểm tra sử dụng Repository giả.

Nếu dữ liệu đó được lưu thật, có thể xảy ra các hệ quả:

- Báo cáo cả năm tính cả buổi tương lai.
- Dashboard chỉ tính đến hôm nay.
- Chuyển lớp bị chặn bởi buổi tương lai đã chốt.
- Excel chuyên cần có thể chứa dữ liệu chưa diễn ra.

**Bằng chứng**

- [overview.md:51–63](https://github.com/ThienNguyen62/project1-hust/blob/3e31c7dcbc3aca79e48bf63223dc13d41c606df0/overview.md#L51-L63)
- [attendance.service.js:15–46](../backend/src/modules/attendance/services/attendance.service.js#L15-L46)
- [dashboard.repository.js:42–54](../backend/src/modules/dashboard/repositories/dashboard.repository.js#L42-L54)
- [enrollment.repository.js:72–92](../backend/src/modules/students/repositories/enrollment.repository.js#L72-L92)

| Phương án | Hệ quả |
|---|---|
| A. Cấm ghi và chốt ngày tương lai | Dễ quản lý, tránh phát sinh chuyên cần trước ngày học |
| B. Cho tạo kế hoạch, cấm ghi kết quả và chốt | Hỗ trợ chuẩn bị lịch học |
| C. Cho phép cả ghi và chốt | Cần bổ sung nhiều quy tắc báo cáo và chuyển lớp |

**Đề xuất:** Phương án B nếu dự kiến quản lý lịch học. Phương án A phù hợp với MVP hiện tại nếu chưa cần lập lịch.

### DEC-02 — Định nghĩa học sinh chưa xếp lớp

Dashboard đang xét học sinh chưa từng được xếp lớp trong năm. Trạng thái hồ sơ xét hiệu lực tại hôm nay.

Ví dụ một học sinh được xếp lớp từ tuần sau:

| Nơi hiển thị | Kết quả có thể xuất hiện |
|---|---|
| Dashboard | Không nằm trong danh sách chưa từng xếp lớp |
| Hồ sơ học sinh | Chưa xếp lớp tại hôm nay |

Hai cách tính phục vụ hai mục đích khác nhau.

**Đề xuất:** Giữ cả hai và đặt tên rõ ràng.

- Chưa có lần xếp lớp trong năm.
- Chưa xếp lớp tại hôm nay.

**Bằng chứng**

- [overview.md:35](https://github.com/ThienNguyen62/project1-hust/blob/3e31c7dcbc3aca79e48bf63223dc13d41c606df0/overview.md#L35)
- [dashboard.repository.js:27–34](../backend/src/modules/dashboard/repositories/dashboard.repository.js#L27-L34)
- [student.repository.js:8–31](../backend/src/modules/students/repositories/student.repository.js#L8-L31)

### DEC-03 — Phạm vi quyền xem thông tin học sinh

Hiện tại có sự tách biệt giữa `students.read` và `attendance.read`.

Nếu tắt quyền xem hồ sơ nhưng giữ quyền điểm danh, GVCN vẫn có thể cần xem mã, tên và kết quả học sinh để thực hiện nhiệm vụ.

Cần thống nhất thông tin tối thiểu được phép xem ở từng màn hình, đặc biệt khi mở rộng hồ sơ học sinh sau này.

**Bằng chứng**

- [student.routes.js:16–26](../backend/src/modules/students/routes/student.routes.js#L16-L26)
- [attendance.routes.js:7–14](../backend/src/modules/attendance/routes/attendance.routes.js#L7-L14)
- [overview.md:119–123](https://github.com/ThienNguyen62/project1-hust/blob/3e31c7dcbc3aca79e48bf63223dc13d41c606df0/overview.md#L119-L123)

### DEC-04 — Bảo vệ bản nháp khi rời màn hình

Cần thống nhất hành vi khi người dùng chưa lưu.

| Phương án | Đặc điểm |
|---|---|
| Cảnh báo và cho phép hủy điều hướng | Dễ triển khai, phù hợp MVP |
| Giữ nháp trong bộ nhớ trong phiên | Trải nghiệm tốt hơn khi chuyển menu |
| Lưu nháp trên máy | Cần cân nhắc dữ liệu học sinh và máy dùng chung |
| Lưu nháp trên server | Cần thiết kế dữ liệu, quyền và vòng đời bản nháp |

**Đề xuất:** Ưu tiên cảnh báo trước khi rời trang, giữ nguyên toàn bộ trạng thái khi người dùng hủy.

### DEC-05 — Xử lý hai người cùng sửa hồ sơ

Nên thống nhất một trong các chính sách sau:

- Người lưu cuối cùng được ưu tiên.
- Phát hiện phiên bản cũ và yêu cầu tải lại.
- Cho phép đối chiếu và hợp nhất thay đổi.

Mình đề xuất phát hiện phiên bản cũ và yêu cầu tải lại đối với hồ sơ học sinh, giáo viên. Đây vẫn là đề xuất nghiệp vụ và kỹ thuật.

---

# 10. Đánh giá hệ thống kiểm thử hiện tại

## 10.1. Các bộ kiểm thử hiện có

```text
tests/
├── unit/
│   ├── school-years.test.js
│   └── classrooms.test.js
├── integration/
│   ├── school-years.test.js
│   ├── classrooms.test.js
│   └── students.test.js
├── e2e/
│   ├── smoke.spec.js
│   ├── school-years.spec.js
│   ├── classrooms.spec.js
│   └── students.spec.js
└── helpers/
    └── isolated-mysql.js
```

| Chức năng | Unit riêng | Integration riêng | Playwright riêng |
|---|---|---|---|
| Năm học | Có | Có | Có |
| Lớp học | Có | Có | Có |
| Hồ sơ học sinh | Chưa thấy | Có một phần | Có một phần |
| Xếp lớp | Chưa thấy | Chưa thấy bộ riêng | Chưa thấy bộ riêng |
| Chuyển lớp | Chưa thấy | Chưa thấy bộ riêng | Chưa thấy bộ riêng |
| Giáo viên | Chưa thấy | Chưa thấy | Chưa thấy |
| Phân công | Chưa thấy | Chưa thấy | Chưa thấy |
| Điểm danh | Chưa thấy | Chưa thấy | Chưa thấy |
| Báo cáo | Chưa thấy | Chưa thấy | Chưa thấy |
| Excel | Chưa thấy bộ riêng | Có kiểm tra trong một số module | Có kiểm tra một phần |
| Phân quyền | Chưa thấy bộ riêng | Cần rà soát độ phủ trong từng bộ | Cần bổ sung |
| Dashboard | Chưa thấy bộ riêng | Chưa thấy bộ riêng | Có thể được chạm tới bởi smoke test |

“Chưa thấy bộ riêng” không đồng nghĩa hoàn toàn chưa được kiểm tra. Một số hành vi có thể đã được kiểm tra gián tiếp trong bộ khác hoặc trong phiên đánh giá trước.

**Bằng chứng**

- [tests/unit/](../tests/unit/)
- [tests/integration/](../tests/integration/)
- [tests/e2e/](../tests/e2e/)
- [students.test.js:8](../tests/integration/students.test.js#L8)
- [students.spec.js:3](../tests/e2e/students.spec.js#L3)
- [classrooms.spec.js:3–70](../tests/e2e/classrooms.spec.js#L3-L70)

## 10.2. Kết quả kiểm thử lịch sử

Theo [overview.md:139–158](https://github.com/ThienNguyen62/project1-hust/blob/3e31c7dcbc3aca79e48bf63223dc13d41c606df0/overview.md#L139-L158), đợt đánh giá trước ghi nhận:

| Kiểm thử | Kết quả lịch sử |
|---|---|
| Unit | PASS 18/18 |
| Integration với MySQL thử độc lập | PASS 3/3 bộ |
| Lint và build | PASS |
| Giữ bản nháp khi phân trang | PASS với API mô phỏng |
| Giữ bản nháp khi rời màn hình | FAIL với API mô phỏng |
| Lọc GVCN mã `none` | FAIL |
| Excel với mã `none` | FAIL |
| Xác nhận đầy đủ danh sách năm giao | FAIL với kết nối giả |
| Web nối Express và MySQL thật toàn luồng | NOT RUN |
| Kiểm thử tải đồng thời | NOT RUN |

Ngoài ra, tài liệu lịch sử ghi nhận 86 ca nghiệp vụ năm học và 16 ca lớp học. Các con số này thuộc mốc kiểm thử khác, không cộng trực tiếp với 18 bài Unit.

**Trong phiên khảo sát hiện tại, mình chưa chạy lại các kết quả trên.**

## 10.3. Khoảng trống kiểm thử lớn nhất

Mình đánh giá dự án đang thiếu nhất **kiểm thử liên chức năng có dữ liệu lịch sử thay đổi theo thời gian**.

Ví dụ, kiểm thử từng chức năng riêng lẻ có thể đều đạt:

- Thêm học sinh thành công.
- Xếp lớp thành công.
- Điểm danh thành công.
- Chuyển lớp thành công.
- Báo cáo hiển thị được.

Nhưng kết quả tổng thể vẫn có thể sai nếu báo cáo ngày trước khi chuyển lớp lấy học sinh theo lớp hiện tại.

Các bài kiểm thử giao dịch và lịch sử xuyên module sẽ kiểm tra được nhóm lỗi này.

---

# 11. Đề xuất cấu trúc tài liệu `documentation/dependencies/`

Mình đồng ý với phương án ba file mà bạn đưa ra. Số lượng này hợp lý và có thể sử dụng lâu dài mà không làm hệ thống tài liệu trở nên quá phân tán.

```text
documentation/
├── README.md
├── status.md
├── database.md
│
├── features/
│   ├── F2.1-school-years/
│   ├── F2.3-classrooms/
│   ├── F3.1-students/
│   ├── F4.1-teachers/
│   ├── F4.2-homeroom/
│   └── F5.1-attendance/
│
├── dependencies/
│   ├── module-dependencies.md
│   ├── business-flows.md
│   └── regression-matrix.md
│
├── testing/
│   └── test-matrix.md
│
└── note/
```

## 11.1. `module-dependencies.md`

**Mục tiêu:** Trả lời câu hỏi khi sửa một module thì module nào có thể bị ảnh hưởng và liên kết đó nằm ở đâu.

### Mục lục đề xuất

```markdown
# Quan hệ phụ thuộc giữa các module

## 1. Mục đích và phạm vi
## 2. Quy ước đọc sơ đồ
## 3. Danh sách module nghiệp vụ
## 4. Sơ đồ phụ thuộc tổng thể
## 5. Phụ thuộc theo từng module
### 5.1. Xác thực và phân quyền
### 5.2. Năm học
### 5.3. Học kỳ
### 5.4. Lớp học
### 5.5. Hồ sơ học sinh
### 5.6. Xếp lớp và chuyển lớp
### 5.7. Giáo viên
### 5.8. Phân công chủ nhiệm
### 5.9. Điểm danh
### 5.10. Báo cáo
### 5.11. Excel
### 5.12. Dashboard và thông báo
### 5.13. Nhật ký

## 6. Ma trận dữ liệu dùng chung
## 7. Ràng buộc dữ liệu liên module
## 8. Phụ thuộc component và API dùng chung
## 9. Rủi ro và điểm cần lưu ý
```

### Mẫu nội dung cho từng module

Ví dụ mục Điểm danh.

| Thuộc tính | Nội dung |
|---|---|
| Module | F5.1 Điểm danh |
| Phụ thuộc trực tiếp | Năm học, lớp, học sinh, xếp lớp, phân công, quyền |
| Chức năng phụ thuộc vào module | Báo cáo, Excel, Dashboard, thông báo, chuyển lớp |
| Dữ liệu đọc | `NAM_HOC`, `LOP_HOC`, `XEP_LOP`, `PHAN_CONG_CHU_NHIEM`, `HOC_SINH` |
| Dữ liệu ghi | `BUOI_DIEM_DANH`, `CHI_TIET_DIEM_DANH`, `NHAT_KY_THAO_TAC` |
| API | `/api/attendance/*` |
| Quy tắc | DD-BR-01–08 |
| Luồng nghiệp vụ | FLOW-04, FLOW-05, FLOW-06, FLOW-07 |
| Hồi quy | REG-10, REG-12–16, REG-19 |
| Bằng chứng | Liên kết đến Route, Service, Repository, Component |

Tài liệu này sẽ là nơi AI và lập trình viên đọc trước khi xác định phạm vi ảnh hưởng của một thay đổi.

---

## 11.2. `business-flows.md`

**Mục tiêu:** Mô tả cách các module phối hợp để hoàn thành một nghiệp vụ xuyên suốt.

### Mục lục đề xuất

```markdown
# Luồng nghiệp vụ xuyên chức năng

## 1. Quy ước thời gian và dữ liệu lịch sử

## 2. FLOW-01 Khởi tạo năm học

## 3. FLOW-02 Thay đổi năm hiện hành

## 4. FLOW-03 Tạo lớp và xếp học sinh

## 5. FLOW-04 Chuyển lớp

## 6. FLOW-05 Phân công và thay GVCN

## 7. FLOW-06 Điểm danh và chốt buổi

## 8. FLOW-07 Báo cáo chuyên cần

## 9. FLOW-08 Nhập và xuất Excel

## 10. FLOW-09 Đăng nhập và xác định quyền

## 11. FLOW-10 Dashboard và thông báo

## 12. Các quyết định nghiệp vụ còn mở
```

Mỗi luồng nên sử dụng chung cấu trúc:

```markdown
### Mục tiêu
### Tác nhân
### Điều kiện bắt đầu
### Module tham gia
### Dữ liệu đầu vào
### Sơ đồ Mermaid
### Luồng xử lý chính
### Luồng ngoại lệ
### Thay đổi dữ liệu
### Ràng buộc giao dịch
### Quy tắc nghiệp vụ liên quan
### Ảnh hưởng đến chức năng khác
### Ca kiểm thử hồi quy liên quan
### Bằng chứng mã nguồn
```

File này cũng có thể phục vụ trực tiếp cho phần phân tích và thiết kế trong báo cáo Project I.

---

## 11.3. `regression-matrix.md`

**Mục tiêu:** Trả lời câu hỏi sau khi sửa chức năng A thì phải kiểm tra lại những gì.

### Mục lục đề xuất

```markdown
# Ma trận kiểm thử hồi quy

## 1. Mục đích
## 2. Quy ước mức độ ảnh hưởng
## 3. Ma trận hồi quy tổng thể
## 4. Ma trận chi tiết theo loại thay đổi
## 5. Bộ ca kiểm thử xuyên chức năng
## 6. Bộ dữ liệu kiểm thử đề xuất
## 7. Phân loại Unit, Integration, E2E và thủ công
## 8. Ánh xạ đến bài kiểm thử tự động
## 9. Khoảng trống kiểm thử
## 10. Điều kiện hoàn thành hồi quy
```

### Mẫu bản ghi hồi quy

| Trường | Ví dụ |
|---|---|
| ID | REG-10 |
| Chức năng thay đổi | Chuyển lớp |
| Phạm vi ảnh hưởng | Lớp học, học sinh, điểm danh, báo cáo |
| Lý do | Thay đổi khoảng hiệu lực của `XEP_LOP` |
| Business Rule | HS-BR-06–08, DD-BR-01 |
| Business Flow | FLOW-04 |
| Test Case | CROSS-06, CROSS-07 |
| Test Level | Integration, E2E |
| Mức ưu tiên | P0 |
| Bài kiểm thử | Liên kết đến file khi có |
| Kết quả | Liên kết đến bằng chứng kiểm thử |

---

## 11.4. Phân biệt `regression-matrix.md` và `test-matrix.md`

Đây là điểm cần làm rõ để tránh trùng lặp tài liệu.

| Tài liệu | Trách nhiệm |
|---|---|
| `features/*/business-rules.md` | Quy tắc nghiệp vụ chuẩn |
| `features/*/technical-design.md` | Thiết kế kỹ thuật của từng chức năng |
| `features/*/test-cases.md` | Ca kiểm thử chi tiết |
| `features/*/test-results.md` | Kết quả thực thi thực tế |
| `dependencies/module-dependencies.md` | Quan hệ giữa các module |
| `dependencies/business-flows.md` | Luồng nghiệp vụ đi qua nhiều module |
| `dependencies/regression-matrix.md` | Phạm vi cần kiểm tra khi có thay đổi |
| `testing/test-matrix.md` | Theo dõi độ phủ và tình trạng kiểm thử |
| `status.md` | Lịch sử tiến độ |

Nên duy trì nguyên tắc Single Source of Truth trong `AGENTS.md`. Ba tài liệu mới liên kết đến quy tắc và ca kiểm thử hiện có, tránh sao chép toàn bộ nội dung.

---

# 12. Đề xuất quy trình áp dụng khi phát triển sau này

Khi ba tài liệu trên được xây dựng, quy trình sửa chức năng có thể tổ chức như sau.

```mermaid
graph TD
    A["Nhận yêu cầu thay đổi"] --> B["Đọc hồ sơ chức năng"]
    B --> C["Tra module-dependencies.md"]
    C --> D["Xác định module chịu ảnh hưởng"]
    D --> E["Tra business-flows.md"]
    E --> F["Xác định quy tắc cần bảo toàn"]
    F --> G["Tra regression-matrix.md"]
    G --> H["Chọn ca kiểm thử"]
    H --> I["Triển khai"]
    I --> J["Kiểm thử chức năng"]
    J --> K["Kiểm thử hồi quy"]
    K --> L{"Đạt yêu cầu?"}
    L -->|Chưa| I
    L -->|Đạt| M["Cập nhật bằng chứng và tài liệu"]
```

Ví dụ khi yêu cầu là **sửa chức năng chuyển lớp**, trước khi viết mã cần xác định:

1. Module nguồn là quản lý học sinh và xếp lớp.
2. Dữ liệu thay đổi là `XEP_LOP`.
3. Quy tắc liên quan là HS-BR-06–08 và DD-BR-01.
4. Luồng chịu ảnh hưởng là FLOW-03, FLOW-04, FLOW-06 và FLOW-07.
5. Chức năng cần kiểm tra gồm sĩ số, trạng thái, điểm danh, báo cáo, Excel và nhật ký.
6. Ca hồi quy ưu tiên là CROSS-04–07.
7. Kiểm thử ghi dữ liệu phải sử dụng MySQL thử độc lập đã xác minh.

Nhờ vậy, việc xác định phạm vi hồi quy sẽ có căn cứ cụ thể ngay cả khi người tiếp nhận dự án chưa quen mã nguồn.

---

# 13. Thứ tự ưu tiên đề xuất

| Ưu tiên | Công việc | Mục tiêu |
|---|---|---|
| **1** | Xây dựng ba tài liệu `dependencies/` | Thiết lập bản đồ ảnh hưởng trước khi sửa chức năng |
| **2** | Thống nhất các quyết định nghiệp vụ còn mở | Tránh viết mã và Test Case theo giả định sai |
| **3** | Bổ sung Test Case chuyển lớp, phân công, điểm danh | Bảo vệ nhóm nghiệp vụ có rủi ro lịch sử cao |
| **4** | Sửa các lỗi đã có bằng chứng trong `overview.md` | Bảo vệ thao tác người dùng và tính chính xác |
| **5** | Bổ sung Integration xuyên chức năng | Kiểm tra giao dịch và toàn vẹn dữ liệu |
| **6** | Kiểm thử web nối backend và MySQL thử thật | Xác minh luồng đầu cuối |
| **7** | Kiểm thử đồng thời và hiệu năng | Đánh giá các rủi ro chưa được đo |

## Kết luận

Dự án đã có nền tảng phân chia module, quản lý dữ liệu lịch sử và giao dịch tương đối rõ. Điểm cần củng cố nhất là **khả năng kiểm soát ảnh hưởng khi thay đổi một chức năng**.

Ba quan hệ cần được bảo vệ đặc biệt là:

- **Năm học → Lớp học → Xếp lớp → Điểm danh → Báo cáo.**
- **Giáo viên → Phân công → Quyền GVCN → Điểm danh và báo cáo.**
- **Điểm danh → Chốt buổi → Báo cáo, Excel và ràng buộc chuyển lớp.**

Mình đề xuất giữ đúng ba tài liệu trong `documentation/dependencies/` như yêu cầu. Cấu trúc này đủ để quản lý quan hệ phụ thuộc, luồng nghiệp vụ và phạm vi hồi quy mà vẫn giữ hệ thống tài liệu gọn.

**Đã dừng ở phạm vi phân tích và đề xuất. Chưa tạo thư mục, chưa sửa mã nguồn, database, tài liệu hoặc chạy lại kiểm thử.**