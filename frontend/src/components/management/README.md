# Tài khoản, báo cáo và tiện ích

[Dashboard.jsx](../../Dashboard.jsx) chọn màn hình theo [navigation.js](../../navigation.js). Các màn hình dùng [management.js](../../api/management.js) để gọi [router Express](../../../../backend/src/modules/management.routes.js).

| File | Khi cần đọc |
| --- | --- |
| [Accounts.jsx](Accounts.jsx) | Cấp tài khoản, đổi tên, khóa hoặc mở khóa, đặt lại và đổi mật khẩu |
| [Reports.jsx](Reports.jsx) | Bộ lọc chuyên cần, biểu đồ, bảng thống kê và trang chủ GVCN |
| [Utilities.jsx](Utilities.jsx) | Nhật ký, tải mẫu và kiểm tra tệp Excel trước khi lưu |
| [Common.jsx](Common.jsx) | Trạng thái tải, bảng phân trang và tải tệp |
| [management.css](management.css) | Kiểu hiển thị của nhóm màn hình |

[Quy tắc nghiệp vụ và ca kiểm thử](../../../../documentation/note/management/accounts-reports-excel.md) · [Các component](../README.md)
