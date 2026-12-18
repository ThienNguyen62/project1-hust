# F2.1 · Quản lý năm học

[Tài liệu dự án](../../README.md) · [Tiến độ](../../status.md) · Version 1.0, bao gồm F2.1.1

Năm học xác định khoảng thời gian tổ chức lớp, học kỳ và điểm danh. Admin mở **Nhà trường → Quản lý năm học** để tạo niên khóa, điều chỉnh lịch và chọn năm mặc định. Chức năng đã triển khai và kiểm thử tự động. Nghiệm thu thủ công trên trình duyệt kết nối backend thật còn mở.

## Chọn tài liệu

| Mục đích | Tài liệu |
|---|---|
| Thao tác trên web, xử lý lỗi | [Hướng dẫn sử dụng](user-guide.md) |
| Xác định điều kiện và ngoại lệ | [18 quy tắc nghiệp vụ](business-rules.md) |
| Theo dõi từ giao diện đến API và MySQL | [Thiết kế kỹ thuật](technical-design.md) |
| Kiểm tra từng yêu cầu | [86 ca kiểm thử](test-cases.md) |
| Đọc bằng chứng và giới hạn | [Kết quả kiểm thử](test-results.md) · [Ma trận](../../testing/test-matrix.md) |

## Tác nhân và ca sử dụng

Admin có quyền xem và quản lý. GVCN không được truy cập API quản trị năm học. Khi một trong hai vai trò đăng nhập thành công, hệ thống có thể cập nhật năm hiện hành theo ngày.

```mermaid
flowchart LR
  A[Admin]
  G[GVCN]
  subgraph Y["F2.1 · Quản lý năm học"]
    Q([Xem thống kê, tìm và lọc])
    C([Thêm năm học])
    P([Sao chép cấu trúc lớp])
    U([Sửa lịch và ghi chú])
    D([Xóa năm học])
    H([Mở quản lý học kỳ])
    M([Đặt năm hiện hành])
    S([Đồng bộ năm theo ngày])
  end
  A --> Q
  A --> C
  C -. tùy chọn .-> P
  A --> U
  A --> D
  A --> H
  A --> M
  Q --> S
  A -. đăng nhập .-> S
  G -. đăng nhập .-> S
```

## Liên hệ với chức năng khác

- [Học kỳ và lớp](../../note/school.md) thuộc từng năm. Tạo lớp mới không chuyển danh sách từ năm cũ.
- [Xếp lớp](../../note/students.md#enrollment), [phân công chủ nhiệm](../../note/teachers.md#homeroom) và [điểm danh](../../note/attendance.md) giới hạn các ngày được sửa.
- [Dashboard](../../note/core.md#dashboard) dùng năm hiện hành. [Báo cáo và Excel](../../note/management.md) vẫn cho tra cứu dữ liệu lịch sử trong phạm vi quyền.
