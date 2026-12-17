[← Tra cứu chức năng](README.md) · [Tài liệu](../README.md)

# Tài khoản, năm hiện hành, chuyên cần và tiện ích MVP

Ngày 13/12/2026. [Giao diện](../../frontend/src/components/management) gọi [API](../../frontend/src/api/management.js) dưới tiền tố `/api/management`. [Router](../../backend/src/modules/management.routes.js) kiểm tra phiên và quyền. Các thao tác ghi kiểm tra Origin. Dùng schema hiện có cùng migration 002–005, không thêm bảng.

## F1.3–F1.4 và F2.1

- Admin vào **Quản trị hệ thống → Quản lý tài khoản**. GET accounts trả tài khoản và giáo viên chưa liên kết. POST accounts cấp vai trò GVCN cho một hồ sơ trống. PUT accounts/:id sửa tên, khóa, mở khóa hoặc đặt lại mật khẩu. Gán vai trò vẫn dùng F1.5. Không tự khóa hoặc xóa vật lý. Khóa và đặt lại mật khẩu thu hồi mọi phiên.
- Cả hai vai trò vào **Hồ sơ cá nhân → Đổi mật khẩu**. POST password xác thực mật khẩu cũ, yêu cầu mật khẩu mới khác, từ 8 đến 128 ký tự và kết thúc các phiên. TAI_KHOAN lưu scrypt với salt ngẫu nhiên. PHIEN_DANG_NHAP lưu SHA-256 của mã phiên với hạn 8 giờ. Không ghi mật khẩu vào NHAT_KY_THAO_TAC.
- Admin chọn **Nhà trường → Quản lý năm học → Đặt hiện hành**. PUT current/:id khóa các dòng NAM_HOC theo ID trong giao dịch trước khi chuyển cờ. Không xóa năm hiện hành. Dashboard, lớp, phân công và báo cáo ưu tiên năm này. Trạng thái theo ngày vẫn độc lập.
- Thử cấp tài khoản cho GV-TK-MAU, nhập trùng tên, đổi tên, đăng nhập hai phiên, khóa rồi mở lại. Phiên cũ phải hết hiệu lực. Thử đặt lại mật khẩu và xem nhật ký. Chỉ dùng tài khoản thử.

## F6.1–F6.5

**Tiện ích → Báo cáo chuyên cần** và tổng quan trang chủ GVCN. GET options lấy lớp và học kỳ. GET report và GET excel cùng dùng ReportService, các tham số year, grade, classroom, from, to và search khi xuất. Chọn ngày bắt đầu trước khi bấm tuần hoặc tháng. Nút Excel xuất tất cả trang theo bộ lọc. Tìm học sinh lọc bảng đang xem và tệp xuất, các thẻ tổng quan trên web vẫn theo phạm vi lớp và ngày.

Admin xem toàn trường. GVCN cần attendance.read và chỉ xem các buổi thuộc khoảng phân công theo PHAN_CONG_CHU_NHIEM và GIAO_VIEN. Truy vấn kiểm tra XEP_LOP tại NgayHoc, không tính ngày kết thúc phân công hoặc xếp lớp. Dùng BUOI_DIEM_DANH đã chốt và CHI_TIET_DIEM_DANH. Tỷ lệ bằng P / (P + E + U), mẫu số 0 hiển thị —. Thống kê cá nhân gộp theo mã qua các lần chuyển lớp.

Admin thử 10-DB-MAU năm 2026-2027 từ 04 đến 07/12/2026, có hai buổi mẫu đã chốt. GVCN gvcn-phancong-demo dùng 10-DD-MAU theo [note 12](attendance.md). Chốt một P và một E cho tỷ lệ 50%. Mở khóa loại buổi khỏi báo cáo. Kiểm tra tệp có 5 trang tính và không chứa lớp ngoài quyền.

## F7.1–F7.4

- Admin mở **Quản trị hệ thống → Nhật ký thao tác**. GET logs phân trang 10 dòng, tìm theo tài khoản, hành động hoặc đối tượng. Kiểm tra chi tiết trước và sau thao tác, hiển thị giờ Việt Nam.
- Admin mở **Tiện ích → Nhập Excel**. GET template/students hoặc template/teachers tải mẫu. POST import/:kind nhận dữ liệu nhị phân, kiểm tra lại khi save=1. ExcelJS đọc một trang, tối đa 2 MB và 500 dòng. Dùng quy tắc hồ sơ hiện có, từ chối công thức và trùng mã. Chỉ ghi HOC_SINH hoặc GIAO_VIEN và nhật ký trong cùng giao dịch khi toàn bộ hợp lệ. Thử một dòng sai ngày sinh, một mã trùng và một tệp hợp lệ. Kiểm tra lại danh sách sau khi nhập.
- [Sao lưu và khôi phục MySQL](../setup/backup-restore.md) do quản trị cơ sở dữ liệu thực hiện thủ công ngoài giao diện.

## Kiểm thử

Lint và build frontend đạt. [Bộ kiểm thử HTTP](../../backend/test/mvp.integration.js) chạy trên MySQL 8 riêng, chỉ dùng dữ liệu mẫu. Bản chạy cuối qua 79 yêu cầu HTTP, gồm chuyển lớp, phân quyền theo ngày, thu hồi phiên, lỗi Excel, nhập và đọc lại workbook xuất. Sao lưu và phục hồi vào schema mới đã đối chiếu 14 bảng, 47 học sinh, 8 chi tiết điểm danh và 0 phiên chưa thu hồi.

Chỉ chạy một lần trên một bộ dữ liệu mới vì ca thử chuyển lớp và đổi thông tin tài khoản mẫu. Dùng MySQL cục bộ riêng với thư mục school-mvp- theo sau bởi 32 ký tự hex, cổng khác 3306. Nạp schema.sql và seed.sql vào đó. Trong môi trường riêng đặt DB_HOST=127.0.0.1, DB_PORT, DB_NAME=school_management, DB_USER, DB_PASSWORD và MVP_TEST_DIR trùng @@datadir bỏ dấu phân cách cuối. Từ thư mục gốc chạy `node backend/test/mvp.integration.js`. Ca ghi GVCN cần ngày hệ thống trong năm học mẫu và sau 11/11/2026.

Chưa nghiệm thu trình duyệt. Cần kiểm tra modal, chuyển trang, danh sách trống, lỗi mạng, thao tác tải lên và tải xuống thực tế, hiển thị khi thu nhỏ màn hình.

[Tra cứu chức năng](README.md) · [Trang chính](../../README.md)
