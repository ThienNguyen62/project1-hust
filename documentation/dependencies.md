# Phụ thuộc liên chức năng

Mũi tên đi từ dữ liệu nguồn đến chức năng chịu ảnh hưởng. [Chi tiết từng chức năng](README.md) · [Chọn ca hồi quy](testing/regression.md)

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

## Luồng và điểm cần đối chiếu

| Luồng | Chuỗi xử lý | Điểm kiểm tra |
|---|---|---|
| FLOW-01 | Tạo năm → kỳ → sao chép lớp tùy chọn | Chỉ lấy cấu trúc lớp, giữ lịch sử ở năm nguồn |
| FLOW-02 | Đăng nhập hoặc đổi năm → đồng bộ cờ → màn hình mặc định | Có thể không có năm hiện hành. Đổi cờ không chuyển dữ liệu |
| FLOW-03 | Hồ sơ → xếp lớp → sĩ số và danh sách | Có lịch trong năm khác với đang học hôm nay |
| FLOW-04 | Kiểm tra điểm danh hai lớp → đóng lần cũ → tạo lần mới | Ngày chuyển D chỉ thuộc lớp mới. Kiểm tra D−1, D và D+1 |
| FLOW-05 | Liên kết giáo viên → phân công → thay GVCN | Xem theo ngày học, ghi và chốt cần thêm quyền phụ trách hôm nay |
| FLOW-06 | [BR-01](features/F5-attendance.md) chỉ cho ghi và chốt đến hôm nay. Lưu một phần → đủ kết quả → chốt → Admin mở khóa | Mở khóa đưa buổi ra khỏi báo cáo, có thể xuất hiện lại trong nhắc việc |
| FLOW-07 | Lọc kỳ, lớp, ngày → buổi chốt → tổng hợp → web và Excel | Đối chiếu giai đoạn học và phân công tại ngày học |
| FLOW-08 | Nhập Excel → kiểm tra hồ sơ → ghi cả tệp | Xuất theo quyền và toàn bộ kết quả lọc, kể cả trang khác |
| FLOW-09 | Phiên → vai trò → quyền → phạm vi | students.read độc lập với attendance.read. Báo cáo GVCN dùng quyền thứ hai |
| FLOW-10 | Dashboard → công việc, biểu đồ, nhắc việc | GVCN dùng Reports thu gọn. Admin tính chuyên cần đến hôm nay |

## Điểm kiểm soát trong mã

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
