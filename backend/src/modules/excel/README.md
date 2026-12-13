# Nhập và xuất Excel

[Danh sách module](../README.md) · [Ghi chú nghiệp vụ](../../../../documentation/note/management/accounts-reports-excel.md)

## Luồng xử lý

Admin tải mẫu, kiểm tra từng dòng rồi xác nhận lưu. Import dùng lại kiểm tra hồ sơ của students và teachers. Tệp báo cáo được gọi từ report.routes.js sau khi kiểm tra phạm vi.

- API sau tiền tố `/api` gồm /management/template/:kind, /management/import/:kind, /management/excel.
- Dữ liệu liên quan — HOC_SINH, GIAO_VIEN, NHAT_KY_THAO_TAC.

## Vai trò từng file

| Thư mục | File | Công việc |
| --- | --- | --- |
| `routes/` | [import.routes.js](routes/import.routes.js) | Cung cấp mẫu Excel và tiếp nhận tệp tối đa 2 MB để kiểm tra hoặc lưu. |
| `services/` | [export.service.js](services/export.service.js) | Tạo bảng Excel có định dạng và xuất báo cáo chuyên cần theo bộ lọc. |
| `services/` | [import.service.js](services/import.service.js) | Tạo mẫu, kiểm tra từng dòng và nhập danh sách học sinh hoặc giáo viên từ Excel. |
