# Kiến trúc, điều hướng và dữ liệu mẫu

[← Tra cứu chức năng](README.md) · [Tài liệu](../README.md)

[Kiến trúc và điểm vào](#architecture) · [Dashboard Admin](#dashboard) · [Khởi chạy, MySQL và dữ liệu mẫu](#local-data)

<a id="architecture"></a>

## Kiến trúc và điểm vào

### Luồng chung

Xem [mục lục module](../../backend/src/modules/README.md) và [các hàm dùng chung](../../backend/src/shared/README.md). Mỗi module đặt các file cùng nghiệp vụ cạnh nhau.

React/Vite → lớp gọi Fetch → Express → handler HTTP → Service → Repository → MySQL qua pool mysql2 → JSON → cập nhật React.

- [navigation.js](../../frontend/src/navigation.js) khai báo menu và URL hash. [App.jsx](../../frontend/src/App.jsx) chọn trang theo pathname. [Dashboard.jsx](../../frontend/src/Dashboard.jsx) đọc hash để chọn màn hình trong Dashboard.
- [app.js](../../backend/src/app.js) đăng ký CORS, JSON và route dưới `/api`. [server.js](../../backend/src/server.js) lắng nghe cổng backend.
- Năm học có Controller riêng. Học kỳ và lớp dùng handler HTTP trong [record.routes.js](../../backend/src/shared/http/record.routes.js). Router này chuẩn hóa ID dương và chuyển lỗi nghiệp vụ thành HTTP với JSON `{ message }`.
- [database.js](../../backend/src/config/database.js) khởi tạo pool khi truy vấn lần đầu. `GET /api/health` kiểm tra HTTP và có thể thành công dù DB chưa sẵn sàng.

### Phạm vi hiện tại

- MySQL là database đang kết nối. SQL Server từng được nhắc trong yêu cầu, nhưng repo chưa có driver hoặc Repository SQL Server.
- MVP có Admin và GVCN. Đăng nhập và phiên dùng tài khoản MySQL. Các API năm học, học kỳ, lớp học và hồ sơ học sinh yêu cầu Admin. Xem [Note 6](accounts.md#login).
- Hồ sơ học sinh dùng router quản lý danh sách chung và truy vấn theo ID hồ sơ. Xếp lớp, phân công GVCN, điểm danh và báo cáo có [module riêng](../../backend/src/modules/README.md). Xem [Note 7](students.md#profiles).
- Khi thêm màn hình quản lý, kiểm tra khả năng dùng lại [SchoolRecords.jsx](../../frontend/src/components/shared/SchoolRecords.jsx) cho danh sách, modal và tải lại sau CRUD. Đặt kiểm tra nghiệp vụ ở Service, truy vấn có tham số ở Repository và các ràng buộc dữ liệu ở schema.

[Tra cứu chức năng](README.md) · [Trang chính](../../README.md)

<a id="dashboard"></a>

## Dashboard Admin

### Thanh điều hướng, chuông và hồ sơ · 13/12/2026

- [Sidebar](../../frontend/src/components/dashboard/Sidebar.jsx) đặt nút thu gọn cùng hàng logo, cố định phần đầu, cuộn riêng danh sách. Trên máy tính, thu gọn ẩn các mục con, chỉ hiện biểu tượng Trang chủ và các nhóm có chức năng được phép truy cập. Chọn biểu tượng nhóm sẽ mở thanh bên và hiện nhóm đó. Điện thoại có menu phủ và nút đóng riêng.
- [HeaderActions](../../frontend/src/components/dashboard/HeaderActions.jsx) gọi GET /api/dashboard/header khi tải, mở bảng, chuyển trang hoặc quay lại cửa sổ. Escape, bấm ra ngoài hoặc chọn liên kết để đóng. Hồ sơ chỉ đọc tài khoản của phiên hiện tại và dữ liệu GIAO_VIEN liên kết qua TaiKhoanID, gồm mã, họ tên, email và điện thoại nếu có. Đổi mật khẩu và đăng xuất dùng luồng hiện có.
- [NotificationService.header](../../backend/src/modules/notifications/services/notification.service.js) tính số mục cần xử lý. Mỗi buổi PLANNED hoặc OPEN trong 7 ngày tính đến hôm nay theo giờ Việt Nam là một mục. Admin xem mọi lớp và các nhóm việc thiếu GVCN, học sinh chưa xếp lớp trong năm của dashboard. GVCN phải có attendance.read và phân công còn hiệu lực tại ngày buổi học. Liên kết dẫn đến màn hình nghiệp vụ tương ứng. Không lưu trạng thái đã đọc. Dùng các bảng hiện có, không cần migration hay seed mới.
- Kiểm thử với gvcn-phancong-demo trả về GV-PC-MAU-01. API thiếu phiên trả 401. Kiểm tra service với mốc 07/12/2026 cho thấy Admin nhận nhắc việc ở 11-DB-MAU, 12-DB-MAU, GVCN mẫu không thấy lớp ngoài phân công. Không có quyền đọc thì không nhận nhắc điểm danh. Để thử trên web dùng lớp 10-DD-MAU, lưu buổi hôm nay rồi mở chuông, chốt xong mở lại để kiểm tra mục biến mất. Thử thêm trạng thái trống, lỗi mạng, điều hướng bàn phím và màn hình nhỏ. Đã kiểm tra kết xuất React tĩnh, chưa nghiệm thu tương tác trình duyệt.


Admin mở **Trang chủ**. Giao diện hiển thị tổng học sinh, giáo viên và lớp; tỷ lệ chuyên cần và tiến độ điểm danh hôm nay; biểu đồ 7 ngày, phân bố khối và danh sách việc cần xử lý. Các nhóm việc có thể mở để xem mã lớp, buổi hoặc mã học sinh.

### Phạm vi số liệu

- `GET /api/dashboard/overview` yêu cầu Admin. Ưu tiên năm có `NAM_HOC.HienHanh = 1`. Nếu chưa có cờ, dùng năm chứa ngày hôm nay theo giờ Việt Nam. Nếu nhiều năm cùng chứa ngày, chọn năm bắt đầu gần nhất. Nếu thiếu năm phù hợp, giao diện hiện liên kết đến Quản lý năm học.
- Tổng lớp là số lớp thuộc năm. Tổng học sinh là sĩ số tại ngày xem. Tổng giáo viên là số giáo viên khác nhau đang có phân công chủ nhiệm tại ngày xem, vì hiện phân công chủ nhiệm là quan hệ giáo viên với năm học. Nếu hôm nay ngoài năm đang được đánh dấu hiện hành, số liệu lớp và phân công lấy theo mốc đầu hoặc cuối năm.
- Chuyên cần = lượt có mặt / tổng lượt có mặt, vắng có phép và vắng không phép trong buổi đã chốt của năm đến hôm nay. Tiến độ hôm nay = số buổi đã ghi nhận hoặc đã chốt / số buổi theo lịch hôm nay, bỏ buổi đã hủy. Mẫu số bằng 0 hiển thị `—`.
- Danh sách việc lấy lớp có buổi theo lịch chưa ghi hoặc đã ghi chưa chốt trong hôm nay, hồ sơ chưa có bản ghi xếp lớp trong năm, và lớp chưa có GVCN tại ngày xem. Lớp chưa có buổi trong lịch không tự bị gắn là chưa điểm danh.
- Trang chủ định tuyến theo vai trò. Giáo viên hiện có lối vào **Lớp tôi phụ trách**. Thống kê riêng có thể bổ sung qua endpoint giới hạn theo tài khoản và thời gian phân công.

### Kiểm thử

Seed có bộ minh họa cho năm `2026-2027` gồm 3 lớp, 6 học sinh đang xếp lớp và 2 GVCN. Ngày `07/12/2026` có 3 buổi theo lịch, 2 buổi đã ghi nhận, trong đó 1 đã chốt. Hai buổi đã chốt trong năm có tổng 4 lượt, 3 lượt có mặt. Khi thử sau ngày này, tỷ lệ hôm nay phản ánh lịch ngày thử. Dùng `12-DB-MAU` để tìm lớp thiếu GVCN và buổi chưa ghi vào ngày mẫu.

Đã xác minh API trên MySQL, seed chạy lại, các nhóm công việc, tương tác biểu đồ, bố cục máy tính và điện thoại, cùng quyền Admin/GVCN trên Chrome headless. Frontend qua lint và build.

[Tra cứu chức năng](README.md) · [Trang chính](../../README.md)

<a id="local-data"></a>

## Khởi chạy, MySQL và dữ liệu mẫu

### Chạy và kiểm tra

- Xem [cách chạy trong README](../../README.md#khởi-chạy) và [quy tắc cổng local](../start.md). Launcher dùng cổng cố định 5173 và 3000, kiểm tra kết nối MySQL, xác thực, CORS và cấu hình API của frontend. Khi cổng trả phản hồi sai, kiểm tra tiến trình đang giữ cổng.
- Chạy thủ công trong hai terminal: ở `backend` chạy `npm.cmd start`; ở `frontend` chạy `npm.cmd run dev -- --port 5173 --strictPort`. Mặc định backend dùng 3000 và CORS cho `http://localhost:5173`.
- Backend chạy bằng `npm.cmd start` cần khởi động lại sau khi sửa server. Nếu API lớp hoặc học kỳ trả `404 Route not found` nhưng route đã có trong [app.js](../../backend/src/app.js), kiểm tra tiến trình cũ trước.
- Dùng `npm.cmd run db:check` trong backend để kiểm tra kết nối MySQL. Dùng `GET /api/academic-years` để kiểm tra dữ liệu mà màn hình năm học và lớp học phụ thuộc. Frontend có `npm.cmd run lint` và `npm.cmd run build`.

### Schema và seed

- [schema.sql](../../database/schema.sql) dựng schema mới. [setup-user.sql](../../database/setup-user.sql) cấp quyền cho tài khoản ứng dụng. Database cũ báo thiếu `NAM_HOC.GhiChu` thì áp dụng [migration 001](../../database/migrations/001_academic_year_note.sql) bằng tài khoản quản trị.
- `npm.cmd run db:seed` trong backend chạy [seed-database.js](../../backend/src/scripts/seed-database.js). Script đọc [seed.sql](../../database/seed.sql), tách theo dòng `-- seed:statement`, gửi từng câu trên cùng kết nối và rollback khi lỗi.
- Seed chạy theo thứ tự cha → con. Hiện năm học đã có được bỏ qua cùng học kỳ/lớp mẫu đi kèm. Khi thêm seed, đặt câu lệnh trước `COMMIT` và giữ dấu phân cách.
- Dùng seed trên database phát triển. Xóa hoặc sửa file seed chỉ ảnh hưởng các lần nạp sau. Bản ghi đã lưu vẫn nằm trong MySQL.

[Tra cứu chức năng](README.md) · [Trang chính](../../README.md)
