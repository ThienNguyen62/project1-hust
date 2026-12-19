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
| CROSS-16 | Rời màn hình khi chưa lưu | DD-BR-09–10 · Hủy giữ nguyên nháp và trang, đồng ý bỏ nháp, không hỏi trùng | P0 |
| CROSS-17 | Lọc giáo viên cũ mã `none` | Web và Excel trả đúng lớp được phân công | P1 |
| CROSS-18 | Nhập Excel có một dòng sai | Không nhập một phần | P0 |
| CROSS-19 | Tắt quyền đọc điểm danh | Kiểm tra điểm danh, báo cáo, Trang chủ và Excel GVCN | P0 |
| CROSS-20 | Ghi nhật ký thất bại trong giao dịch | Dữ liệu nghiệp vụ liên quan được rollback | P0 |
| CROSS-21 | Xác nhận giao năm rồi tập giao thay đổi | Yêu cầu xác nhận lại theo SY-BR-005 | P1 |
| CROSS-22 | Xếp lớp tương lai | Hôm nay chưa xếp lớp, có lịch sử trong năm, không thuộc nhóm chưa từng xếp (HS-BR-01) | P1 |
| BC-TC-01 | GVCN thiếu attendance.read | Không có menu báo cáo, đường dẫn trực tiếp báo thiếu quyền, API báo cáo và Excel trả 403 (BC-BR-01) | P0 |
| BC-TC-02 | GVCN có attendance.read, thiếu students.read | Báo cáo và Excel đúng lớp, không xem được hồ sơ (BC-BR-01) | P0 |

<a id="fix-01"></a>

## FIX-01 · REG-21, CROSS-14–16

Dùng GVCN có quyền ghi hoặc Admin, lớp 12 học sinh, buổi chưa chốt. Ưu tiên P0. Kiểm tra bằng [Playwright](../../tests/e2e/attendance.spec.js) với API mô phỏng.

| Ca | Quy tắc | Bước và kỳ vọng |
|---|---|---|
| FIX01-TC-01–05 | DD-BR-09 | Thử C/K/P, chỉ ghi chú, điền tự động. Chỉ hỏi khi khác bản lưu, kể cả sau hoàn tác. |
| FIX01-TC-06–08 | DD-BR-09 | Đổi trang, năm, khối, lớp, ngày hoặc buổi. Hủy giữ nguyên, đồng ý rời sau một cảnh báo. |
| FIX01-TC-09–10 | DD-BR-09–10 | Back/Forward hai hướng, tải bảng, tải lại hoặc đóng tab. Hủy giữ URL, lịch sử và nháp. |
| FIX01-TC-11–13 | DD-BR-10 | Trì hoãn lưu, lỗi mạng, 409, rồi lưu lại. Chặn khi chờ, hỏi sau lỗi, hết hỏi sau thành công. |
| FIX01-TC-14–16 | DD-BR-09 | Hủy đăng xuất không gửi API. Giữ nháp qua hai trang bảng. Điều hướng ngoài điểm danh không bị chặn. |
| FIX01-TC-17–18 | DD-BR-02, 05–07 | Đối chiếu quyền, lưu theo lô, chốt và mở khóa trên Admin và GVCN. |

### 19/12/2026 · Kết quả FIX-01

Từ `tests/`, dùng frontend localhost:5173 và chạy `node node_modules/@playwright/test/cli.js test --reporter=list --workers=3 --timeout=30000` với E2E_BASE_URL=http://localhost:5173. Chrome headless, API mô phỏng. Bản làm việc trên 3e31c7d.

- PASS 8/8 bài FIX-01 cho các nhóm trên. Hủy Back/Forward nhiều lần không tăng số mục lịch sử. Đã thử Back lúc chờ lưu khi tắt Navigation API, đếm hộp thoại, kiểm tra cả đóng tab, tải lại, đăng xuất và chuyển trang ngoài điểm danh.
- PASS 19/19 bài hồi quy năm học, lớp, học sinh và smoke. Lint và build Vite không ghi tệp đạt.
- NOT RUN với web nối Express và MySQL thật. Lỗi 409 mô phỏng kiểm tra giữ nháp, chưa xác minh xung đột hai phiên thật của CROSS-14. Chưa thử trình duyệt khác hoặc thiết bị di động thật.

<a id="br-01"></a>

## BR-01 · Ngày điểm danh tương lai

| Ca P0 | Thao tác | Kỳ vọng |
|---|---|---|
| BR01-TC-01 | Admin và GVCN xem ngày mai, kể cả buổi có dữ liệu | Xem theo quyền, nêu lý do và khóa nhập, điền, lưu, chốt |
| BR01-TC-02 | Gọi PUT results và POST lock trực tiếp với ngày mai | 409 trong phạm vi được phép, không đổi buổi, chi tiết hoặc nhật ký |
| BR01-TC-03 | Lưu, chốt hôm qua và hôm nay, thử lớp ngoài phân công | Giữ nghiệp vụ và phân quyền |
| BR01-TC-04 | Kiểm tra mốc 00:00 Việt Nam và hủy đổi ngày khi có nháp | Ngày mới được ghi theo quyền, hủy giữ nguyên nháp FIX-01 |

### 19/12/2026 · BR01-TC-01–04

- PASS [HTTP](../../tests/integration/attendance.test.js) từ gốc bằng `node --test tests/integration/attendance.test.js` trên Express và MySQL tạm độc lập. Hai vai trò đều bị chặn khi tạo mới, sửa kết quả hoặc chốt ngày mai. Không đổi buổi, chi tiết và nhật ký. Đã thử 401, 403, lưu và chốt hôm qua và hôm nay.
- PASS kiểm tra riêng AttendanceService bằng đồng hồ giả Node tại 16:59:59 và 17:00 UTC ngày 19/12. Quyền ghi ngày 20/12 đổi từ false sang true.
- PASS Chrome với API mô phỏng từ tests/ bằng `node node_modules/@playwright/test/cli.js test --reporter=list --workers=3 --timeout=30000` với E2E_BASE_URL=http://localhost:5173. 30/30 bài, chạy lại riêng [11 bài điểm danh](../../tests/e2e/attendance.spec.js) sau điều chỉnh frontend đạt 11/11, gồm FIX-01. Lint và build đạt. Chưa chạy web nối backend thật.
- Kiểm kê MySQL phát triển bằng SELECT trên BUOI_DIEM_DANH và CHI_TIET_DIEM_DANH với NgayHoc sau 19/12/2026 theo giờ Việt Nam. Không có buổi hoặc chi tiết tương lai. Không sửa dữ liệu.

## GV-BR-02 · Mã giáo viên

GV-TC-01 (P1) · Thêm và sửa với GV000, GV999, từ chối mã thiếu hoặc thừa chữ số, chữ thường và none. Kiểm tra chữ chìm, API và nhập Excel. Hồi quy CROSS-17 với mã cũ và CROSS-21 khi tập mã năm giao bị thu hẹp.
