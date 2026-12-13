# Dashboard và điều hướng

| File | Nhiệm vụ | File liên quan |
| --- | --- | --- |
| [HeaderActions.jsx](HeaderActions.jsx) | Chuông nhắc việc, hồ sơ, đổi mật khẩu và đăng xuất. | [Dashboard](../../Dashboard.jsx) |
| [AdminOverview.css](AdminOverview.css) | Định dạng bố cục, thẻ số liệu và biểu đồ tổng quan. | [AdminOverview.jsx](AdminOverview.jsx) |
| [AdminOverview.jsx](AdminOverview.jsx) | Tải tổng quan Admin, hiển thị số liệu, biểu đồ và các việc cần xử lý. | [DashboardPages.jsx](DashboardPages.jsx), [school-records.js](../../api/school-records.js), [AdminOverview.css](AdminOverview.css), [dashboard.service.js](../../../../backend/src/modules/dashboard/services/dashboard.service.js) |
| [DashboardPages.jsx](DashboardPages.jsx) | Trả trang chủ theo vai trò và trang chờ cho các mục chưa triển khai. | [Dashboard.jsx](../../Dashboard.jsx), [navigation.js](../../navigation.js), [AdminOverview.jsx](AdminOverview.jsx) |
| [ProtectedDashboard.jsx](ProtectedDashboard.jsx) | Kiểm tra phiên trước khi mở dashboard và xử lý đăng xuất. | [App.jsx](../../App.jsx), [Dashboard.jsx](../../Dashboard.jsx), [auth.js](../../api/auth.js) |
| [Sidebar.jsx](Sidebar.jsx) | Hiển thị menu người dùng theo vai trò, trạng thái mở/đóng và mục đang chọn. | [Dashboard.jsx](../../Dashboard.jsx), [navigation.js](../../navigation.js), [App.css](../../App.css), [Icon.jsx](../shared/Icon.jsx) |

Quay lại [Các màn hình và component](../README.md).

