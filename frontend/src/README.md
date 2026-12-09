# Mã nguồn frontend

Luồng khởi động đi từ `main.jsx` đến `App.jsx`. Với trang đăng nhập đã thành công, đọc tiếp `ProtectedDashboard.jsx`, `Dashboard.jsx` rồi đến component của chức năng.

| File | Nhiệm vụ | File liên quan |
| --- | --- | --- |
| [App.css](App.css) | Định dạng khung dashboard, điều hướng, bảng và phân trang dùng chung. | [Dashboard.jsx](Dashboard.jsx), [PaginatedTable.jsx](components/shared/PaginatedTable.jsx) |
| [App.jsx](App.jsx) | Chọn trang giới thiệu, đăng nhập hoặc dashboard theo URL. | [main.jsx](main.jsx), [LoginPage.jsx](components/login/LoginPage.jsx), [ProtectedDashboard.jsx](components/dashboard/ProtectedDashboard.jsx), [landing](components/landing/README.md) |
| [Dashboard.jsx](Dashboard.jsx) | Dựng khung dashboard, theo dõi hash, chọn màn hình và kiểm tra quyền truy cập ở UI. | [ProtectedDashboard.jsx](components/dashboard/ProtectedDashboard.jsx), [Sidebar.jsx](components/dashboard/Sidebar.jsx), [navigation.js](navigation.js), [components](components/README.md) |
| [index.css](index.css) | Thiết lập font, màu nền, kiểu mặc định và viền focus toàn ứng dụng. | [main.jsx](main.jsx) |
| [main.jsx](main.jsx) | Gắn ứng dụng React vào root và nạp CSS chung. | [index.html](../index.html), [App.jsx](App.jsx), [index.css](index.css) |
| [navigation.js](navigation.js) | Khai báo hash, nhãn và biểu tượng cho trang chủ, tác vụ và tiện ích. | [Dashboard.jsx](Dashboard.jsx), [Sidebar.jsx](components/dashboard/Sidebar.jsx), [DashboardPages.jsx](components/dashboard/DashboardPages.jsx) |

### Thư mục con

- [api](api/README.md) · Gọi API từ frontend.
- [assets](assets/README.md) · Ảnh và biểu tượng.
- [components](components/README.md) · Các màn hình và component.

Quay lại [Frontend](../README.md).

