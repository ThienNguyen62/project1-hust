# F6 · Báo cáo chuyên cần

[Quy tắc nghiệp vụ](../features/F6-reports.md) · [Mục lục kiểm thử](README.md) · [Kết quả đã ghi nhận](test-matrix.md)

Các ca dưới đây là đặc tả chưa chạy lại trong lần bổ sung này. Dùng dữ liệu thử độc lập và khôi phục điều kiện ban đầu trước mỗi ca.

Xem thêm [BC-TC-01 và BC-TC-02 về quyền xem và xuất báo cáo](regression.md). Hai ca này có [mã kiểm thử nghiệm thu](../../tests/acceptance/report-access.test.js).

## Điều kiện, thao tác và kết quả mong đợi

- **BC-TC-03** Một học sinh có hai lượt có mặt, một vắng có phép và một vắng không phép trong bốn buổi đã chốt. Lọc đúng khoảng đó → Tỷ lệ có mặt bằng 50%.

- **BC-TC-04** Chọn lớp có học sinh nhưng không có buổi đã chốt → Chỉ số tỷ lệ không có mẫu số hiển thị dấu gạch ngang.

- **BC-TC-05** Mở khóa buổi duy nhất đã chốt, tải lại báo cáo rồi chốt lại → Buổi được loại khỏi thống kê khi mở khóa và được tính đúng một lần sau khi chốt.

- **BC-TC-06** Tìm học sinh theo tên có kết quả nhiều trang rồi xuất Excel → Tệp chứa toàn bộ kết quả khớp, thẻ tổng quan vẫn tính theo lớp và ngày.

- **BC-TC-07** Admin chọn toàn khối có học sinh chuyển lớp trong khối, mỗi lớp có một buổi đã chốt đúng thời gian xếp lớp → Thống kê cá nhân gộp hai lượt theo cùng mã học sinh.
