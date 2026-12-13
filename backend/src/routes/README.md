# Định tuyến API

Tìm endpoint bằng đường dẫn từ tab Network. Route xác định hàm xử lý và middleware cần chạy. Một số route gọi service trực tiếp.

| File | Nhiệm vụ | File liên quan |
| --- | --- | --- |
| [management.routes.js](management.routes.js) | Định tuyến tài khoản, báo cáo, nhật ký và Excel. | [Nghiệp vụ](../services/management.service.js) |
| [academic-year.routes.js](academic-year.routes.js) | Ghép repository, service, controller và ánh xạ endpoint quản lý năm học. | [app.js](../app.js), [academic-year.controller.js](../controllers/academic-year.controller.js), [academic-year.service.js](../services/academic-year.service.js), [academic-year.repository.js](../repositories/academic-year.repository.js) |
| [auth.routes.js](auth.routes.js) | Định tuyến đăng nhập, kiểm tra phiên hiện tại và đăng xuất. | [app.js](../app.js), [auth.controller.js](../controllers/auth.controller.js), [auth.js](../../../frontend/src/api/auth.js) |
| [health.routes.js](health.routes.js) | Định tuyến GET /api/health. | [health.controller.js](../controllers/health.controller.js), [BackendStatus.jsx](../../../frontend/src/components/BackendStatus.jsx), [start.ps1](../../../start.ps1) |
| [homeroom.routes.js](homeroom.routes.js) | Định tuyến xem, tạo và thay phân công GVCN, áp dụng kiểm tra phiên và quyền ghi. | [app.js](../app.js), [homeroom.service.js](../services/homeroom.service.js), [HomeroomPage.jsx](../../../frontend/src/components/teachers/HomeroomPage.jsx) |
| [school-record.routes.js](school-record.routes.js) | Tạo route CRUD dùng chung và nhận yêu cầu tra cứu học sinh, xếp lớp, chuyển lớp, điểm danh. | [app.js](../app.js), [services](../services/README.md), [school-records.js](../../../frontend/src/api/school-records.js) |
| [permission.routes.js](permission.routes.js) | Ánh xạ các endpoint xem và sửa quyền, gán vai trò chỉ dành cho Admin. | [permission.service.js](../services/permission.service.js), [UserPermissionsPage.jsx](../../../frontend/src/components/permissions/UserPermissionsPage.jsx) |

Quay lại [Mã nguồn backend](../README.md).

