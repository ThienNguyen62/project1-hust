# Bối cảnh thiết kế giao diện

[Tài liệu dự án](../README.md) · [Luồng xác thực hiện hành](../note/accounts.md#login) · [Dashboard](../note/core.md#dashboard)

Trang này giữ các quyết định thiết kế có giá trị tham khảo từ giai đoạn dựng giao diện. Khi mô tả bản đang chạy, đối chiếu các thành phần được liên kết dưới đây.

| Màn hình | Mục đích và tiêu chí khi đọc giao diện | Điểm đối chiếu |
|---|---|---|
| Trang công khai | Hướng người xem từ điều hướng, ảnh giới thiệu, thông tin trường và chức năng đến đăng nhập. Các thẻ giới thiệu không cấp quyền truy cập. | [Thành phần trang giới thiệu](../../frontend/src/components/landing/README.md) |
| Đăng nhập | Biểu mẫu riêng, ưu tiên trường nhập và nút đăng nhập khi màn hình hẹp. Kiểm tra nhãn, thao tác bàn phím, phản hồi đang tải, lỗi mạng và đăng nhập sai. | [LoginPage](../../frontend/src/components/login/LoginPage.jsx) |
| Dashboard | Điều hướng thu gọn trên máy tính, mở theo nhu cầu trên điện thoại. Phân biệt dữ liệu trống, lỗi tải và số liệu thực. | [Sidebar](../../frontend/src/components/dashboard/Sidebar.jsx) · [Tổng quan](../../frontend/src/components/dashboard/AdminOverview.jsx) |

## Cơ sở thiết kế ban đầu

Bản phác thảo trang công khai và đăng nhập ưu tiên chữ dễ đọc, ít bóng đổ, tương phản rõ và bố cục co giãn. Màu tham chiếu gồm xanh ngọc `#0D9488`, xanh đậm `#134E4A`, nền `#F0FDFA`, trắng và chữ `#0F172A`. Đây là thông số phác thảo. Kiểu hiện hành xem [CSS trang công khai](../../frontend/src/components/landing/Landing.css) và [CSS đăng nhập](../../frontend/src/components/login/LoginPage.css).

## Tiêu chí kiểm tra phiên

Kiểm tra truy cập Dashboard khi chưa đăng nhập, phục hồi phiên sau tải lại, sử dụng tài khoản bị khóa, hết phiên và đăng xuất. Kiểm tra cả quyền API khi menu bị ẩn. Các tiêu chí này không phải kết quả nghiệm thu. Xem [xác thực và phân quyền](../note/accounts.md) để tra mã xử lý và phạm vi đã kiểm tra.
