# F3.3 Xếp lớp và F3.4 Chuyển lớp

Admin mở **Tác vụ → Quản lý học sinh** và chọn **Xếp lớp** ở dòng học sinh. Hộp thoại cho chọn năm học, lớp và ngày vào lớp, sau đó hiển thị lịch sử xếp lớp.

- `GET /api/students/:studentId/enrollments` trả lịch sử. `POST` nhận `yearId`, `classroomId`, `startDate` và trả 201 khi tạo thành công. Cả hai yêu cầu phiên Admin. Yêu cầu ghi phải có Origin hợp lệ.
- `XEP_LOP` nối `HOC_SINH` với `LOP_HOC`. Năm học lấy từ `LOP_HOC.NamHocID`. Ngày bắt đầu phải thuộc năm học. Khi mới xếp, `DenNgay` là NULL và hiệu lực tính đến hết năm học. Với lịch sử có ngày kết thúc, ngày kết thúc là mốc loại trừ.
- Giao dịch khóa năm học, học sinh và lớp, kiểm tra khoảng trùng kể cả giữa các năm, rồi thêm bản ghi xếp lớp và nhật ký `ENROLL_CREATE` cùng lúc.

Ngày 07/12/2026, đã kiểm tra API trên MySQL. Hai yêu cầu đồng thời trả 201 và 409, để lại đúng một bản ghi xếp lớp và một nhật ký. Đã kiểm tra lịch sử và các phản hồi 401, 403, 400, 404. Dữ liệu thử đã được dọn. Frontend qua lint và build. Hộp thoại chưa được thao tác qua trình duyệt trong đợt này.

## Chuyển lớp

Admin chọn **Chuyển lớp** ở dòng học sinh, sau đó chọn năm học, bản ghi lớp cũ, lớp đích cùng năm và ngày chuyển. `POST /api/students/:studentId/enrollments/transfer` nhận thêm `sourceId` của bản ghi lớp cũ. Backend kiểm tra lại bản ghi tại ngày hiệu lực để yêu cầu cũ không ghi đè lên một lần chuyển vừa xảy ra.

Trong cùng một giao dịch, hệ thống đặt `DenNgay` của lớp cũ bằng ngày chuyển, tạo bản ghi lớp mới từ ngày đó đến mốc kết thúc ban đầu và ghi nhật ký `ENROLL_TRANSFER`. Ngày chuyển phải sau ngày bắt đầu của lớp cũ. Nếu có chi tiết điểm danh của bản ghi cũ hoặc buổi đã chốt của một trong hai lớp trong khoảng bị thay đổi, hệ thống từ chối. Điểm danh trước ngày chuyển giữ nguyên liên kết.

API trên MySQL đã qua ca chưa đăng nhập, chọn lại lớp cũ, ngày bằng ngày bắt đầu, lớp đích có buổi đã chốt và hai yêu cầu đồng thời. Đã xác nhận lịch sử, nhật ký và chi tiết điểm danh trước ngày chuyển. Frontend qua lint và build. Hộp thoại chưa được nghiệm thu trên trình duyệt.

## Dữ liệu thử trên web

Sau khi áp dụng migration 004, chạy seed trên database phát triển. Trong **Quản lý học sinh**, tìm mã `HS-2029-0001` để thử xếp lớp thành công lần đầu. Chọn năm `2029-2030`, lớp `10-XL-MAU-1` và ngày bắt đầu của năm học. Với mã `HS-2029-0002`, chọn cùng năm học và ngày, nhưng chọn lớp `10-XL-MAU-2`. Hệ thống phải từ chối vì học sinh này đã được xếp vào `10-XL-MAU-1`.

Để thử chuyển lớp, dùng `HS-2029-0003` trong năm `2029-2030`, chuyển từ `10-XL-MAU-1` sang `10-XL-MAU-2` ngày `15/11/2029`. Lịch sử cần có hai dòng với ngày kết thúc lớp cũ và ngày bắt đầu lớp mới cùng là `2029-11-15`. Chạy lại seed giữ lịch sử đã lưu.

[Tra cứu chức năng](../README.md) · [Trang chính](../../../README.md)
