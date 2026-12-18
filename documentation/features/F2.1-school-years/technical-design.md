# Thiết kế kỹ thuật F2.1

[Tổng quan](README.md) · [Quy tắc](business-rules.md) · [Mô hình dữ liệu chung](../../database.md)

## Luồng cập nhật

```mermaid
sequenceDiagram
    actor A as Admin
    participant UI as React
    participant API as Express
    participant DB as MySQL
    A->>UI: Sửa lịch và xác nhận nếu giao ngày
    UI->>API: PUT /api/academic-years/:id
    API->>API: Xác thực phiên, vai trò và đầu vào
    API->>DB: Bắt đầu giao dịch, khóa và đọc lại năm
    DB-->>API: Năm hiện tại và giới hạn phụ thuộc
    alt Vi phạm ràng buộc
        API->>DB: ROLLBACK
        API-->>UI: Lý do không thể lưu
    else Hợp lệ
        API->>DB: Cập nhật năm, đồng bộ cờ, ghi nhật ký
        API->>DB: COMMIT
        API-->>UI: Bản ghi đã lưu
        UI->>API: GET /api/academic-years
    end
```

## REST API

Các đường dẫn dưới đây tính từ `/api`. React gửi cookie phiên. Backend yêu cầu đăng nhập và vai trò Admin cho toàn bộ bảng. Mã 401 chỉ phiên thiếu hoặc hết hạn, 403 chỉ quyền không phù hợp.

| Phương thức | Đường dẫn | Phản hồi thành công |
|---|---|---|
| GET | `/academic-years` | 200, đồng bộ rồi trả danh sách và giới hạn |
| POST | `/academic-years` | 201, năm mới |
| PUT | `/academic-years/:id` | 200, năm sau khi đồng bộ |
| DELETE | `/academic-years/:id` | 200, `data.id` |
| PUT | `/management/current/:id` | 200, ID năm được chọn |
| GET, POST | `/academic-years/:yearId/semesters` | Danh sách hoặc kỳ mới |
| PUT, DELETE | `/academic-years/:yearId/semesters/:id` | Sửa hoặc xóa kỳ |
| GET | `/academic-years/:yearId/classes` | Lớp của năm, hỗ trợ tham số `date` |

Ví dụ thân yêu cầu POST khi năm liền trước có lớp và lịch giao với 2026-2027.

```json
{
  "code": "2027-2028",
  "startDate": "2027-05-15",
  "endDate": "2028-05-31",
  "note": "Lịch đã xác nhận",
  "createSemesters": true,
  "copyClasses": true,
  "confirmed": ["2026-2027"]
}
```

PUT gửi đủ mã, hai ngày và ghi chú cần giữ. Bỏ hai tùy chọn tạo mới hoặc đặt chúng bằng `false`. Mảng `confirmed` liệt kê các mã đã được xác nhận. Dữ liệu sai trả 400, ID không tồn tại trả 404, mã trùng hoặc xung đột nghiệp vụ trả 409 kèm `message`.

Trong `data`, mỗi năm có `id`, `code`, `startDate`, `endDate`, `note`, `designated`, `classCount` và `semesterCount`. GET còn trả `limits` theo loại dữ liệu, gồm `label`, `firstDay`, `lastDay` và `nextDay`. React tính bốn nhãn thời gian từ danh sách trước khi lọc, kiểm tra ngày mỗi 30 giây và khi cửa sổ lấy lại tiêu điểm. Chỉ cờ hiện hành được lưu trong MySQL.

## Quan hệ và tính nhất quán

| Bảng | Vai trò |
|---|---|
| NAM_HOC | Khóa chính NamHocID, mã duy nhất, cờ HienHanh có ràng buộc duy nhất qua cột sinh |
| HOC_KY, LOP_HOC | Cùng tham chiếu NamHocID. Khi sao chép, INSERT SELECT chỉ lấy MaLop, TenLop và Khoi. |
| XEP_LOP, PHAN_CONG_CHU_NHIEM | Nối qua LopHocID. Truy vấn giới hạn đổi ngày cuối loại trừ thành ngày hiệu lực cuối cùng. |
| BUOI_DIEM_DANH, CHI_TIET_DIEM_DANH | Ngày lấy từ buổi của lớp. Chi tiết tiếp tục tham chiếu buổi và lần xếp lớp. |
| TAI_KHOAN, NHAT_KY_THAO_TAC | Lưu tài khoản kích hoạt, đối tượng NAM_HOC, khóa, thời điểm UTC và dữ liệu JSON trước/sau. |

[Schema](../../../database/schema.sql) không cần migration cho F2.1.1. Giao dịch quản trị kiểm tra lại Admin hoạt động và khóa năm bằng `FOR UPDATE`. Dữ liệu từ form có thể cũ nên repository đọc lại các mốc trong giao dịch. Nếu lưu thất bại, thay đổi và nhật ký cùng hoàn tác.

Khi đăng nhập, đồng bộ tự động có giao dịch riêng. Khi chọn năm, hệ thống hạ cờ cũ rồi bật cờ mới. Không có lịch chạy nền. Mã nhật ký là `CREATE_YEAR`, `UPDATE_YEAR`, `DELETE_YEAR`, `SET_CURRENT_YEAR` và `AUTO_SET_CURRENT_YEAR`. Hai thao tác đổi cờ lưu ID cũ và mới, có thể là `null`.

## Tra mã nguồn theo luồng

| Tầng | Điểm đọc |
|---|---|
| React | [AcademicYearsPage.jsx](../../../frontend/src/components/academic-years/AcademicYearsPage.jsx) · [Semesters.jsx](../../../frontend/src/components/academic-years/Semesters.jsx) · [PaginatedTable.jsx](../../../frontend/src/components/shared/PaginatedTable.jsx) |
| HTTP | [academic-years.js](../../../frontend/src/api/academic-years.js) · [management.js](../../../frontend/src/api/management.js) |
| Định tuyến | [app.js](../../../backend/src/app.js) · [academics.routes.js](../../../backend/src/modules/academics/routes/academics.routes.js) · [academic-year.routes.js](../../../backend/src/modules/academics/routes/academic-year.routes.js) · [academic-year.controller.js](../../../backend/src/modules/academics/controllers/academic-year.controller.js) |
| Kiểm tra và lưu | [AcademicYearService](../../../backend/src/modules/academics/services/academic-year.service.js) · [AcademicYearRepository](../../../backend/src/modules/academics/repositories/academic-year.repository.js) · [SemesterService](../../../backend/src/modules/academics/services/semester.service.js) |
| Đồng bộ và quyền | [Đăng nhập](../../../backend/src/modules/auth/controllers/auth.controller.js) · [Router quản trị](../../../backend/src/modules/management.routes.js) · [CurrentYearService](../../../backend/src/modules/academics/services/current-year.service.js) · [Khóa và nhật ký](../../../backend/src/modules/accounts/repositories/permission.repository.js) |
| Đọc dữ liệu | [Dashboard](../../../backend/src/modules/dashboard/repositories/dashboard.repository.js) · [Lớp](../../../frontend/src/components/classrooms/ClassroomsPage.jsx) · [Báo cáo](../../../backend/src/modules/reports/repositories/report.repository.js) · [Nhập Excel](../../../backend/src/modules/excel/services/import.service.js) |

Dashboard chỉ xét năm chứa ngày hôm nay. Khi không có năm phù hợp, API trả `year: null`. Danh sách lớp có thể chọn năm khác. Báo cáo lấy tùy chọn từ các lớp trong phạm vi được cấp, vì vậy năm trống lớp có thể không xuất hiện.
