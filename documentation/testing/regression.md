# Hồi quy liên chức năng

Chọn hàng REG theo thay đổi, tra [luồng](../dependencies.md) và chạy ca CROSS liên quan. P0 ưu tiên trước P1. Đây là thiết kế kiểm thử, chưa có kết quả thực thi cho bộ CROSS.

## Phạm vi

| ID | Khi thay đổi | Cần kiểm tra lại | Lý do |
|---|---|---|---|
| REG-01 | Ngày bắt đầu, kết thúc năm | Học kỳ, xếp lớp, phân công, điểm danh | Có thể đẩy dữ liệu hiện hữu ra ngoài năm |
| REG-02 | Chọn năm hiện hành | Đăng nhập, danh sách lớp, Dashboard, báo cáo | Nhiều màn hình sử dụng năm mặc định |
| REG-03 | Sao chép lớp | Lớp năm mới, xếp lớp, phân công | Không được sao chép quan hệ lịch sử |
| REG-04 | Học kỳ | Năm học, báo cáo, Excel chuyên cần | Thay đổi khoảng dữ liệu báo cáo |
| REG-05 | Mã hoặc tên lớp | Tìm kiếm, chi tiết, điểm danh, báo cáo, Excel | Các màn hình cùng hiển thị định danh lớp |
| REG-06 | Đổi khối hoặc xóa lớp | Xếp lớp, phân công, điểm danh | Phải bảo toàn dữ liệu phụ thuộc |
| REG-07 | Mã học sinh | CRUD, nhập Excel, điểm danh, báo cáo | Dùng chung validation và định danh hiển thị |
| REG-08 | Trạng thái học sinh | Bảng học sinh, Excel, Dashboard | Có nhiều tiêu chí thời gian |
| REG-09 | Xếp lớp | Sĩ số, trạng thái, điểm danh, Dashboard | Cùng sử dụng `XEP_LOP` |
| REG-10 | Chuyển lớp | Hai lớp, điểm danh, báo cáo lịch sử | Thay đổi hiệu lực theo ngày |
| REG-11 | Giáo viên | Tài khoản, phân công, bộ lọc lớp, Excel | Hồ sơ liên kết định danh và quyền |
| REG-12 | Thay GVCN | GVCN cũ và mới, báo cáo, thông báo | Quyền phụ thuộc giai đoạn phân công |
| REG-13 | Lưu điểm danh | Roster, ghi chú, lịch sử, xung đột phiên | Dữ liệu có thể thay đổi đồng thời |
| REG-14 | Chốt điểm danh | Báo cáo, Dashboard, Excel, chuyển lớp | `LOCKED` thay đổi điều kiện sử dụng dữ liệu |
| REG-15 | Mở khóa | Báo cáo, Dashboard, thông báo, lịch sử | Buổi không còn thuộc tập đã chốt |
| REG-16 | Công thức báo cáo | Trang chủ GVCN, Excel, phạm vi ngày | Dùng chung kết quả tổng hợp |
| REG-17 | Nhập Excel | CRUD học sinh, giáo viên, nhật ký | Dùng chung validator và thao tác ghi |
| REG-18 | Xuất Excel | Bộ lọc trên web, quyền, tổng số dòng | Cần bảo đảm nhất quán |
| REG-19 | Quyền | Tất cả API và menu tương ứng | Có thể mở hoặc chặn nhầm chức năng |
| REG-20 | Nhật ký | Các giao dịch ghi nghiệp vụ | Lỗi nhật ký có thể làm rollback |
| REG-21 | Navigation | Toàn bộ màn hình, đặc biệt điểm danh | Có thể mất trạng thái chưa lưu |
| REG-22 | Component phân trang | Danh sách và điểm danh nhiều trang | Có thể mất lựa chọn hoặc tính thiếu dữ liệu |

## Kịch bản và dữ liệu giả lập

| Đối tượng | Dữ liệu |
|---|---|
| Năm học | 2026–2027 |
| Thời gian | 01/09/2026 – 31/05/2027 |
| Lớp | 10A, 10B |
| GVCN | GV01, GV02 |
| Học sinh | HS-2026-0001 đến HS-2026-0012 |
| Ngày chuyển lớp | 15/10/2026 |
| Ngày thay GVCN | 01/11/2026 |
| Tài khoản | Admin, GVCN cũ, GVCN mới |

Đây là dữ liệu đề xuất cho môi trường kiểm thử độc lập, chưa nạp vào database.

| ID | Kịch bản | Kết quả mong đợi | Ưu tiên |
|---|---|---|---|
| CROSS-01 | Tạo năm và sao chép lớp | Có cấu trúc lớp, không có lịch sử học sinh và GVCN từ năm cũ | P0 |
| CROSS-02 | Thu hẹp năm làm mất ngày điểm danh | Từ chối thay đổi | P0 |
| CROSS-03 | Đổi năm hiện hành | Dữ liệu lịch sử không thay đổi | P0 |
| CROSS-04 | Xếp học sinh vào lớp | Sĩ số, hồ sơ và danh sách điểm danh đúng ngày | P0 |
| CROSS-05 | Xếp trùng thời gian | Từ chối, không ghi dữ liệu dở dang | P0 |
| CROSS-06 | Chuyển lớp ngày 15/10 | Ngày 14 thuộc lớp cũ, ngày 15 thuộc lớp mới | P0 |
| CROSS-07 | Chuyển khi có buổi đã chốt bị ảnh hưởng | Từ chối, giữ nguyên lịch sử | P0 |
| CROSS-08 | Thay GVCN | Hai tài khoản có phạm vi đúng theo ngày | P0 |
| CROSS-09 | GVCN truy cập lớp ngoài phân công | Backend từ chối hoặc không trả dữ liệu ngoài phạm vi | P0 |
| CROSS-10 | Lưu một phần điểm danh | Cho lưu, chưa cho chốt | P0 |
| CROSS-11 | Chốt đủ kết quả | Báo cáo và Excel cập nhật đúng | P0 |
| CROSS-12 | Admin mở khóa | Buổi bị loại khỏi tập báo cáo đã chốt | P0 |
| CROSS-13 | Chốt lại sau khi sửa | Số liệu cập nhật, không nhân đôi | P0 |
| CROSS-14 | Hai phiên cùng sửa điểm danh | Phát hiện dữ liệu cũ bị thay đổi | P0 |
| CROSS-15 | Điểm danh 12 học sinh rồi chuyển trang bảng | Giữ đầy đủ bản nháp và thống kê | P0 |
| CROSS-16 | Rời màn hình khi chưa lưu | Theo cơ chế bảo vệ bản nháp sau khi thống nhất | P0 |
| CROSS-17 | Lọc giáo viên mã `none` | Web và Excel trả đúng lớp được phân công | P1 |
| CROSS-18 | Nhập Excel có một dòng sai | Không nhập một phần | P0 |
| CROSS-19 | Tắt quyền đọc điểm danh | Kiểm tra điểm danh, báo cáo, Trang chủ và Excel GVCN | P0 |
| CROSS-20 | Ghi nhật ký thất bại trong giao dịch | Dữ liệu nghiệp vụ liên quan được rollback | P0 |
| CROSS-21 | Xác nhận giao năm rồi tập giao thay đổi | Yêu cầu xác nhận lại theo SY-BR-005 | P1 |
| CROSS-22 | Xếp lớp tương lai | Phân biệt trạng thái hôm nay và lịch sử xếp lớp trong năm | P1 |
