# Gọi API từ frontend

| File | Nhiệm vụ | File liên quan |
| --- | --- | --- |
| [management.js](management.js) | Gửi JSON, tải và nhận Excel. | [Màn hình](../components/management/README.md) |
| [academic-years.js](academic-years.js) | Gửi yêu cầu CRUD năm học và xử lý phản hồi có cookie phiên. | [AcademicYearsPage.jsx](../components/academic-years/AcademicYearsPage.jsx), [ClassroomsPage.jsx](../components/classrooms/ClassroomsPage.jsx), [academic-year.routes.js](../../../backend/src/modules/academics/routes/academic-year.routes.js) |
| [auth.js](auth.js) | Gọi các endpoint đăng nhập, đăng xuất và đọc người dùng hiện tại. | [LoginPage.jsx](../components/login/LoginPage.jsx), [ProtectedDashboard.jsx](../components/dashboard/ProtectedDashboard.jsx), [auth.routes.js](../../../backend/src/modules/auth/routes/auth.routes.js) |
| [school-records.js](school-records.js) | Gửi yêu cầu có cookie cho các chức năng hồ sơ, phân công, điểm danh và dashboard. | [SchoolRecords.jsx](../components/shared/SchoolRecords.jsx), [AttendancePanel.jsx](../components/teachers/AttendancePanel.jsx), [record.routes.js](../../../backend/src/shared/http/record.routes.js), [app.js](../../../backend/src/app.js) |

Quay lại [Mã nguồn frontend](../README.md).

