# F2.3 · Quản lý lớp học

Admin quản lý danh mục lớp của từng năm học. GVCN dùng các màn hình được phân công riêng. F2.3 đã triển khai và còn chờ nghiệm thu trên web kết nối máy chủ thật.

| Ca sử dụng | Mục tiêu | Phụ thuộc |
|---|---|---|
| UC01 | Tìm lớp, xem sĩ số và chủ nhiệm theo ngày | F2.1, xếp lớp, phân công |
| UC02 | Thêm, sửa và xóa lớp hợp lệ | Trạng thái năm, lịch sử nghiệp vụ và nhật ký |
| UC03 | Xem học sinh trong hộp thoại hoặc tải danh sách lớp | Dữ liệu hiệu lực tại ngày chọn |

[Thao tác trên web](user-guide.md) · [Quy tắc](business-rules.md) · [Thiết kế](technical-design.md) · [Ca thử](test-cases.md) · [Kết quả](test-results.md)

[Sao chép lớp khi tạo năm](../F2.1-school-years/user-guide.md) · [Mục lục](../../README.md)

## Phụ thuộc theo ngày

[Xếp lớp](../F3.1-students/README.md) xác định sĩ số và danh sách chi tiết. [Phân công](../F4.2-homeroom/README.md) xác định GVCN. [Điểm danh](../F5.1-attendance/README.md) có thể khóa đổi khối hoặc xóa lớp ngay cả khi sĩ số hiện tại bằng 0.
