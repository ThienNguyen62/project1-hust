# F5.1–F5.5 · Quản lý điểm danh

Điểm danh theo lớp, ngày và buổi. Admin quản lý các lớp trong trường. GVCN làm việc trong phạm vi phân công và quyền tài khoản. Báo cáo tổng hợp thuộc [F6](F6-reports.md).

## Thao tác

Mở **Học sinh → Quản lý điểm danh**.

### Chọn buổi

Admin chọn năm, ngày, buổi sáng hoặc chiều, khối và lớp. GVCN chọn ngày và buổi, sau đó chọn trong các lớp được giao. Nếu chỉ có một lớp, hệ thống chọn sẵn. Nếu danh sách trống, kiểm tra ngày phân công và ngày vào lớp.

**BR-01 · Ngày tương lai.** Vẫn chọn được ngày trong năm và xem dữ liệu theo quyền. Sau hôm nay (Asia/Ho_Chi_Minh), không nhập C/K/P hoặc ghi chú, điền tự động, lưu hay chốt. Khi sang ngày mới, chọn **Tải lại** để cập nhật quyền thao tác. Giữ quyền mở khóa riêng của Admin.

### Ghi và sửa

1. Đối chiếu mã học sinh. Chọn **C** cho có mặt, **K** cho vắng không phép hoặc **P** cho vắng có phép. Chọn lại ô đang đánh dấu để trở về trạng thái đã lưu.
2. Nhập trực tiếp vào cột **Ghi chú** bên phải **Họ và tên**. Buổi đã chốt chỉ hiển thị ghi chú để đọc. Ví dụ chọn P và ghi “Gia đình đã báo nghỉ”. Chọn **Điểm danh tự động** để điền có mặt cho mọi dòng còn trống, kể cả trang khác.
3. Kiểm tra tổng theo trạng thái rồi **Lưu điểm danh**. Nếu chỉ nhập ghi chú cho dòng trống, chọn thêm trạng thái. Khi được hỏi bỏ thay đổi, chọn hủy nếu muốn quay lại lưu trước.

### Chốt và đối chiếu

Sau khi lưu đủ các trang, chọn **Chốt buổi** và xác nhận. Nếu còn thiếu, tìm các mã học sinh trong thông báo. Khi cần sửa buổi đã chốt, Admin chọn **Mở khóa**, xác nhận, sửa, lưu và chốt lại. Dùng **Lịch sử điểm danh** để xem người thao tác và thay đổi.

Nếu chỉ xem được, kiểm tra quyền ghi, phân công hôm nay và trạng thái buổi. Khi có lỗi đồng thời, ghi lại nội dung cần sửa trước khi chọn **Tải lại**.

## Quy tắc nghiệp vụ

| Mã | Quy tắc |
| --- | --- |
| DD-BR-01 | Một buổi xác định bởi lớp, ngày thuộc năm học và sáng hoặc chiều. Danh sách theo ngày xếp lớp, không tính ngày kết thúc. |
| DD-BR-02 | GVCN xem theo phân công tại ngày chọn. Để ghi hoặc chốt, cần thêm phân công hiệu lực hôm nay ở cùng lớp và quyền tương ứng. Admin không cần phân công. |
| DD-BR-03 | Mỗi học sinh có một trạng thái. Ghi chú tối đa 500 ký tự, bỏ khoảng trắng hai đầu, trống lưu null. Không gửi trùng học sinh trong một lần lưu. |
| DD-BR-04 | Thống kê phản ánh cả bản nháp trên mọi trang. Điền tự động chỉ đặt có mặt cho học sinh chưa có trạng thái. Phải lưu mới ghi xuống cơ sở dữ liệu. |
| DD-BR-05 | Cho phép lưu từng phần. Từ chối cả lần ghi khi học sinh hoặc lần xếp lớp không còn khớp, hoặc kết quả cũ đã đổi. Bỏ qua dòng đã giống giá trị đích. |
| DD-BR-06 | Chỉ chốt buổi mở có học sinh, đủ kết quả hợp lệ và số dòng lưu bằng sĩ số. Chốt lại buổi đã chốt không tạo thêm thay đổi. |
| DD-BR-07 | Buổi đã chốt không được sửa. Chỉ Admin mở khóa buổi đã chốt. Buổi đã hủy không cho lưu hoặc chốt. |
| DD-BR-08 | Lịch sử theo buổi gồm thay đổi đã lưu, chốt và mở khóa. Không có buổi thì lịch sử rỗng. |

### Trạng thái buổi

```mermaid
flowchart LR
  A[Chưa có buổi] -->|Lưu| B[OPEN]
  C[PLANNED] -->|Lưu| B
  B -->|Chốt đủ danh sách| D[LOCKED]
  D -->|Admin mở khóa| B
```

CANCELLED là trạng thái chỉ đọc trên màn hình này. Khi đổi phạm vi hoặc tải lại trong lúc còn bản nháp, giao diện hỏi trước khi bỏ thay đổi. Nếu máy chủ báo xung đột, đối chiếu thay đổi của người khác trước khi nhập lại.

## FIX-01 · Bảo vệ thay đổi chưa lưu

- **DD-BR-09** So sánh kết quả và ghi chú của toàn bộ danh sách với dữ liệu đã lưu. Khi có khác biệt, hỏi trước khi đổi phạm vi, tải lại bảng, chuyển chức năng, đi Back/Forward hoặc đăng xuất. Hủy phải giữ bộ lọc, URL, trang bảng và nháp. Đồng ý cho phép bỏ nháp.
- **DD-BR-10** Chặn rời màn hình trong ứng dụng khi đang lưu. Lỗi ghi giữ nháp. Lưu thành công hoặc sửa về giá trị cũ thì ngừng cảnh báo. Khi tải lại hoặc đóng trang, yêu cầu cảnh báo trình duyệt nếu còn thay đổi hoặc đang lưu.

## Thiết kế và xử lý

### Giao diện

[AttendancePage.jsx](../../frontend/src/components/teachers/AttendancePage.jsx) tại #/diem-danh chọn phạm vi. [AttendancePanel.jsx](../../frontend/src/components/teachers/AttendancePanel.jsx) giữ bản nháp theo ID học sinh, gửi các dòng thay đổi qua [lớp API](../../frontend/src/api/school-records.js). Giao diện C/K/P tương ứng dữ liệu P/U/E. Chữ P trên màn hình có nghĩa là vắng có phép.

### REST API và quyền

Cần phiên và attendance.read cho GVCN, độc lập với students.read. Admin được truy cập toàn trường. GET dùng query, lệnh ghi dùng JSON. Phạm vi chung gồm classroomId, date dạng YYYY-MM-DD và period AM hoặc PM.

| Phương thức và đường dẫn dưới /api | Đầu vào và hành vi |
| --- | --- |
| GET /attendance/scope | Trả session, students, canWrite, canLock, canViewHistory và isFuture. Ngày tương lai trả canWrite và canLock bằng false |
| GET /attendance/history | attendance.history, trả nhật ký mới nhất trước |
| PUT /attendance/results | attendance.write, thêm entries gồm studentId, enrollmentId, status, note, previousStatus, previousNote |
| POST /attendance/lock | attendance.lock, chốt theo dữ liệu đã lưu |
| POST /attendance/unlock | Chỉ Admin, đưa buổi về OPEN |

BR-01 · Máy chủ so sánh ngày học với ngày Việt Nam của yêu cầu. Sau khi kiểm tra phạm vi và quyền, PUT results và POST lock trả 409 cho ngày tương lai, trước khi ghi buổi, chi tiết hay nhật ký. Giao diện dùng isFuture từ server, dự phòng bằng giờ Việt Nam khi phản hồi cũ thiếu trường này.

### Xử lý trong giao dịch

[attendance.routes.js](../../backend/src/modules/attendance/routes/attendance.routes.js) → [attendance.controller.js](../../backend/src/modules/attendance/controllers/attendance.controller.js) → [attendance.service.js](../../backend/src/modules/attendance/services/attendance.service.js) → [attendance.repository.js](../../backend/src/modules/attendance/repositories/attendance.repository.js).

1. Kiểm tra quyền và phạm vi theo GIAO_VIEN, PHAN_CONG_CHU_NHIEM. Khi ghi, khóa NAM_HOC và LOP_HOC rồi đọc lại XEP_LOP và HOC_SINH.
2. Nối BUOI_DIEM_DANH với CHI_TIET_DIEM_DANH theo buổi, học sinh và lần xếp lớp. So sánh giá trị trước khi cập nhật để tránh ghi đè.
3. Ghi kết quả cùng NHAT_KY_THAO_TAC với ATTENDANCE_SAVE, ATTENDANCE_LOCK hoặc ATTENDANCE_UNLOCK. Lỗi làm hoàn tác giao dịch. Ngoài phạm vi GVCN trả 403, Admin không tìm thấy lớp theo ngày nhận 404, xung đột trả 409.

[Điểm gắn router](../../backend/src/app.js) · [Schema MySQL](../../database/schema.sql)

### Dữ liệu thay đổi

C → P (có mặt), K → U (vắng không phép), P → E (vắng có phép). Bấm lại để trở về giá trị đã lưu. Lưu lần đầu tạo OPEN hoặc chuyển PLANNED sang OPEN.

Khóa ngoại ghép giữ đúng lần xếp lớp. Từ chối xếp hoặc chuyển lớp làm đổi danh sách buổi đã chốt.

[Dashboard](../../frontend/src/Dashboard.jsx) dùng [Navigation Guard](../../frontend/src/hooks/useNavigationGuard.js) với ref của bảng. Bảng dùng `entries` và `busy` để quyết định cho rời hay giữ lại. Khi hủy Back/Forward, quay lại đúng mục lịch sử mà không dựng lại bảng. Đăng xuất thành công mới tháo cảnh báo đóng trang. Nháp chỉ ở bộ nhớ React, trình duyệt quyết định có hiển thị cảnh báo khi đóng trang. [Kiểm thử FIX-01](../testing/regression.md).

## Phụ thuộc

Xếp lớp và phân công xác định phạm vi. Chốt buổi ảnh hưởng chuyển lớp, chuyên cần và nhắc việc. [Luồng liên chức năng](../dependencies.md) · [Kiểm thử](../testing/README.md)
