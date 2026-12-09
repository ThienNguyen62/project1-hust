# Component dùng chung

| File | Nhiệm vụ | File liên quan |
| --- | --- | --- |
| [Icon.jsx](Icon.jsx) | Ánh xạ tên biểu tượng sang đường vẽ SVG cho React. | [Sidebar.jsx](../dashboard/Sidebar.jsx), [AdminOverview.jsx](../dashboard/AdminOverview.jsx), [LandingFeatures.jsx](../landing/LandingFeatures.jsx) |
| [PaginatedTable.jsx](PaginatedTable.jsx) | Chia dữ liệu thành trang tối đa 10 dòng và cung cấp nút chuyển trang. | [App.css](../../App.css), [SchoolRecords.jsx](SchoolRecords.jsx), [AcademicYearsPage.jsx](../academic-years/AcademicYearsPage.jsx), [AttendancePanel.jsx](../teachers/AttendancePanel.jsx) |
| [SchoolRecords.jsx](SchoolRecords.jsx) | Dùng chung luồng tải dữ liệu, bảng, hộp thoại CRUD và gửi biểu mẫu cho hồ sơ. | [PaginatedTable.jsx](PaginatedTable.jsx), [school-records.js](../../api/school-records.js), [AcademicYearsPage.css](../academic-years/AcademicYearsPage.css), [StudentsPage.jsx](../students/StudentsPage.jsx) |

Quay lại [Các màn hình và component](../README.md).

