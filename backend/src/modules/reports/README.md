# Thống kê chuyên cần

[Danh sách module](../README.md) · [Ghi chú nghiệp vụ](../../../../documentation/note/management/accounts-reports-excel.md)

## Luồng xử lý

report.routes.js dùng cùng ReportService cho giao diện và tệp Excel. Repository chỉ lấy buổi đã chốt trong khoảng xếp lớp và phân công hợp lệ.

- API sau tiền tố `/api` gồm /management/options, /management/report, /management/excel.
- Dữ liệu liên quan — BUOI_DIEM_DANH, CHI_TIET_DIEM_DANH, XEP_LOP.

## Vai trò từng file

| Thư mục | File | Công việc |
| --- | --- | --- |
| `routes/` | [report.routes.js](routes/report.routes.js) | Lấy bộ lọc, bảng chuyên cần và tệp Excel theo cùng phạm vi truy cập. |
| `services/` | [report.service.js](services/report.service.js) | Lọc theo quyền và thời gian, đếm số buổi có mặt, nghỉ có phép, nghỉ không phép và tính tỷ lệ chuyên cần. |
| `repositories/` | [report.repository.js](repositories/report.repository.js) | Lấy dữ liệu điểm danh đã chốt theo phạm vi được phép. |
