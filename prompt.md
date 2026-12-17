# Giai đoạn 1.1 – Tái cấu trúc dữ liệu Navigation

## 1. Mục tiêu

Tổ chức lại cấu trúc dữ liệu navigation để chuẩn bị phân chia Sidebar theo các nhóm nghiệp vụ.

Đây chỉ là bước chuẩn bị cấu trúc dữ liệu, chưa cập nhật giao diện Sidebar và chưa thay đổi các chức năng hiện tại.

## 2. Cấu trúc menu mục tiêu

- Trang chủ
- Nhà trường
  - Quản lý năm học
  - Quản lý lớp học
- Học sinh
  - Quản lý học sinh
- Giáo viên
  - Quản lý giáo viên
  - Phân công chủ nhiệm
- Quản trị hệ thống
  - Quản lý tài khoản
  - Phân quyền người dùng
    - Danh sách vai trò
    - Phân cấp cho tài khoản
  - Nhật ký thao tác
- Tiện ích
  - Báo cáo chuyên cần
  - Nhập Excel

Chưa bổ sung chức năng Quản lý điểm danh trong giai đoạn này.

## 3. Yêu cầu triển khai

File trọng tâm: `frontend/src/navigation.js`.

- Đọc lại mã nguồn hiện tại và kiểm tra các component đang sử dụng navigation.js.
- Bổ sung cấu trúc dữ liệu nhóm menu tập trung, có thể đặt tên là `navigationGroups`.
- Mỗi nhóm có ID duy nhất, tên hiển thị, icon và danh sách chức năng con.
- Hỗ trợ cấu trúc menu lồng nhau đối với Phân quyền người dùng.
- Tái sử dụng các object chức năng hiện có, tránh tạo object trùng lặp làm mất tính tương thích khi so sánh tham chiếu.
- Giữ nguyên các href và URL hash hiện tại.
- Giữ nguyên các export hiện tại như tasks, permissionItems, utilityItems và pages để không làm ảnh hưởng đến các component đang sử dụng.
- Không thay đổi thứ tự các mảng cũ nếu vẫn có component phụ thuộc vào index.
- Bảo đảm mỗi chức năng được đặt đúng nhóm nghiệp vụ trong cấu trúc mới.
- Giữ nguyên các thông tin phân quyền hiện có.
- Thiết kế cấu trúc dữ liệu dễ mở rộng khi bổ sung chức năng mới trong tương lai.

## 4. Giới hạn phạm vi

- Chỉ chỉnh sửa `frontend/src/navigation.js`.
- Chưa chỉnh sửa Sidebar.jsx, Dashboard.jsx hoặc App.css.
- Chưa thay đổi giao diện.
- Chưa thay đổi cơ chế routing.
- Chưa thay đổi cơ chế phân quyền.
- Chưa tách chức năng điểm danh.
- Không thay đổi backend, API hoặc database.
- Không cài đặt thư viện mới.
- Không refactor các phần không liên quan.
- Không ghi đè các thay đổi có sẵn của tôi.
- Không tự động commit.

Nếu phát hiện cần chỉnh sửa file khác để hoàn thành công việc, hãy báo cáo lý do trước, không tự mở rộng phạm vi.

## 5. Kiểm tra sau khi triển khai

- Kiểm tra tính hợp lệ của cấu trúc navigation mới.
- Kiểm tra không có ID nhóm hoặc route trang bị trùng ngoài chủ đích.
- Kiểm tra các export cũ vẫn tồn tại.
- Kiểm tra các route cũ không bị thay đổi.
- Chạy npm run build và npm run lint tại frontend.
- Đảm bảo không phát sinh lỗi do thay đổi navigation.js.

## 6. Báo cáo kết quả

Sau khi hoàn thành, trả về:

1. Tóm tắt những thay đổi đã thực hiện.
2. Cấu trúc navigation mới.
3. Toàn bộ nội dung navigation.js sau cập nhật.
4. Danh sách các export cũ được giữ lại.
5. Kết quả build và lint.
6. Những phụ thuộc cần xử lý ở giai đoạn 1.2.
7. Các vấn đề còn tồn tại nếu có.

Chỉ thực hiện giai đoạn 1.1. Không tự động chuyển sang giai đoạn tiếp theo.