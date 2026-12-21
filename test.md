# Biểu đồ Use Case tổng quan

```mermaid
flowchart LR
    Guest["Guest"]
    A["Quản trị viên<br/>(Admin)"]
    T["Giáo viên chủ nhiệm<br/>(GVCN)"]
    A -->|kế thừa| Guest
    T -->|kế thừa| Guest

    subgraph SYS["HỆ THỐNG QUẢN LÝ TRƯỜNG THPT"]
        U1(["UC01. Sử dụng tài khoản cá nhân"])
        U2(["UC02. Quản lý tài khoản và phân quyền"])
        U3(["UC03. Quản lý năm học, học kỳ và lớp học"])
        U4(["UC04. Quản lý hồ sơ học sinh"])
        U5(["UC05. Xếp lớp và chuyển lớp học sinh"])
        U6(["UC06. Quản lý hồ sơ giáo viên"])
        U7(["UC07. Quản lý phân công chủ nhiệm"])
        U8(["UC08. Quản lý điểm danh học sinh"])
        U9(["UC09. Theo dõi tổng quan, thống kê và báo cáo"])
        U10(["UC10. Tra cứu nhật ký thao tác"])
        U11(["UC11. Nhập dữ liệu từ Excel"])
    end

    Guest ---|Đăng nhập| U1
    A --- U1 & U2 & U3 & U4 & U5 & U6 & U7 & U8 & U9 & U10 & U11
    T --- U1 & U4 & U7 & U8 & U9

    classDef actor fill:#e0f2fe,stroke:#0369a1,color:#0c4a6e
    class Guest,A,T actor
```

## Phân rã 11 Use Case cấp 1

Mỗi dòng trong bảng là một hình elip. Nối tác nhân ở cột cuối với elip bằng đường liền không mũi tên. Tên nhóm UC01–UC11 dùng làm tiêu đề khung, không cần nối elip cha với từng elip con.

- **Kế thừa** dùng đường liền, đầu tam giác rỗng hướng từ Admin và GVCN về Guest theo mô hình đã chọn. Guest biểu diễn người chưa đăng nhập. Hệ thống có hai vai trò tài khoản là Admin và GVCN.
- **`A ..> B : <<include>>`** dùng nét đứt, mũi tên từ A đến hành vi bắt buộc B.
- **`A ..> B : <<extend>>`** dùng nét đứt, mũi tên từ hành vi bổ sung A đến Use Case gốc B. Điều kiện bên dưới cho biết khi nào A xảy ra.
- Khi vẽ riêng từng nhóm, có thể ghi UC07.1 dưới dạng tham chiếu trong sơ đồ UC04. Không dùng mũi tên để thể hiện thứ tự thao tác hoặc điều kiện đăng nhập.

### UC01 – Sử dụng tài khoản cá nhân

| Mã | Use Case cấp 2 | Tác nhân nối trực tiếp |
|---|---|---|
| UC01.1 | Đăng nhập | Guest |
| UC01.2 | Xem thông tin cá nhân | Admin, GVCN |
| UC01.3 | Đổi mật khẩu | Admin, GVCN |
| UC01.4 | Đăng xuất | Admin, GVCN |

**Không cần nối các Use Case trong nhóm với nhau.**

Giữ quan hệ kế thừa theo sơ đồ tổng quan. Nối Guest với UC01.1 một lần. Các chức năng còn lại yêu cầu phiên hợp lệ.

### UC02 – Quản lý tài khoản và phân quyền

| Mã | Use Case cấp 2 | Tác nhân nối trực tiếp |
|---|---|---|
| UC02.1 | Tra cứu tài khoản | Admin |
| UC02.2 | Tạo tài khoản cho giáo viên | Admin |
| UC02.3 | Cập nhật tên đăng nhập | Admin |
| UC02.4 | Khóa hoặc mở khóa tài khoản | Admin |
| UC02.5 | Đặt lại mật khẩu | Admin |
| UC02.6 | Xem vai trò và cấu hình quyền GVCN | Admin |
| UC02.7 | Gán vai trò cho tài khoản | Admin |

**Không cần nối các Use Case trong nhóm với nhau.**

Admin đặt lại mật khẩu cho người khác ở UC02.5. Người dùng tự đổi mật khẩu ở UC01.3.

### UC03 – Quản lý năm học, học kỳ và lớp học

| Mã | Use Case cấp 2 | Tác nhân nối trực tiếp |
|---|---|---|
| UC03.1 | Tạo năm học | Admin |
| UC03.2 | Tra cứu, sửa hoặc xóa năm học | Admin |
| UC03.3 | Quản lý học kỳ | Admin |
| UC03.4 | Thiết lập năm học hiện hành | Admin |
| UC03.5 | Sao chép danh mục lớp từ năm liền trước | Admin |
| UC03.6 | Tự động tạo hai học kỳ | Admin |
| UC03.7 | Thêm, sửa hoặc xóa lớp học | Admin |
| UC03.8 | Tra cứu lớp và sĩ số | Admin |
| UC03.9 | Xem chi tiết lớp học | Admin |
| UC03.10 | Xuất danh sách lớp ra Excel | Admin |

- `UC03.5 ..> UC03.1 : <<extend>>` — Admin chọn sao chép khi tạo năm học và năm nguồn có lớp.
- `UC03.6 ..> UC03.1 : <<extend>>` — Admin giữ tùy chọn tạo hai học kỳ khi thêm năm học.
- `UC03.9 ..> UC03.8 : <<extend>>` — Admin chọn Chi tiết tại một dòng lớp.
- `UC03.10 ..> UC03.8 : <<extend>>` — Admin chọn xuất kết quả theo bộ lọc hiện tại.

Hai tùy chọn khi tạo năm học độc lập với nhau. Sao chép lớp chỉ lấy mã, tên và khối.

### UC04 – Quản lý hồ sơ học sinh

| Mã | Use Case cấp 2 | Tác nhân nối trực tiếp |
|---|---|---|
| UC04.1 | Tra cứu và lọc hồ sơ học sinh | Admin |
| UC04.2 | Xem danh sách học sinh lớp phụ trách | GVCN |
| UC04.3 | Thêm hồ sơ học sinh | Admin |
| UC04.4 | Cập nhật hồ sơ học sinh | Admin |
| UC04.5 | Xóa hồ sơ học sinh | Admin |
| UC04.6 | Xuất danh sách học sinh ra Excel | Admin |

- `UC04.6 ..> UC04.1 : <<extend>>` — Admin chọn xuất danh sách theo bộ lọc.
- `UC04.2 ..> UC07.1 : <<extend>>` — GVCN chọn Xem danh sách học sinh tại lớp mình phụ trách.

GVCN cần quyền xem học sinh và phân công có hiệu lực tại ngày xem. GVCN không truy cập trang quản lý hồ sơ của Admin.

### UC05 – Xếp lớp và chuyển lớp học sinh

| Mã | Use Case cấp 2 | Tác nhân nối trực tiếp |
|---|---|---|
| UC05.1 | Xếp lớp cho học sinh | Admin |
| UC05.2 | Chuyển lớp cho học sinh | Admin |
| UC05.3 | Xem lịch sử xếp lớp | Admin |

**Không cần nối các Use Case trong nhóm với nhau.**

Lịch sử hiển thị trong hộp thoại xếp lớp và chuyển lớp. Chuyển lớp cần có lớp nguồn hợp lệ. Không nối chuyển lớp với xếp lớp bằng `<<include>>`.

### UC06 – Quản lý hồ sơ giáo viên

| Mã | Use Case cấp 2 | Tác nhân nối trực tiếp |
|---|---|---|
| UC06.1 | Tra cứu giáo viên và xem tài khoản liên kết | Admin |
| UC06.2 | Thêm hồ sơ giáo viên | Admin |
| UC06.3 | Cập nhật hồ sơ giáo viên | Admin |
| UC06.4 | Xóa hồ sơ giáo viên | Admin |

**Không cần nối các Use Case trong nhóm với nhau.**

Thông tin giáo viên hiển thị trong danh sách. Việc cấp tài khoản thuộc UC02.2.

### UC07 – Quản lý phân công chủ nhiệm

| Mã | Use Case cấp 2 | Tác nhân nối trực tiếp |
|---|---|---|
| UC07.1 | Tra cứu phân công chủ nhiệm | Admin, GVCN |
| UC07.2 | Phân công giáo viên chủ nhiệm | Admin |
| UC07.3 | Thay đổi giáo viên chủ nhiệm | Admin |
| UC07.4 | Xem lịch sử phân công của lớp | Admin |
| UC07.5 | Xuất danh sách phân công ra Excel | Admin |

- `UC07.4 ..> UC07.1 : <<extend>>` — Admin chọn Lịch sử của một lớp.
- `UC07.5 ..> UC07.1 : <<extend>>` — Admin xuất danh sách theo ngày và bộ lọc.

GVCN chỉ xem các giai đoạn mình phụ trách ở UC07.1. Quan hệ với UC04.2 được ghi tại UC04.

### UC08 – Quản lý điểm danh học sinh

| Mã | Use Case cấp 2 | Tác nhân nối trực tiếp |
|---|---|---|
| UC08.1 | Tra cứu danh sách điểm danh | Admin, GVCN |
| UC08.2 | Ghi và lưu điểm danh | Admin, GVCN |
| UC08.3 | Tự động điền có mặt cho học sinh chưa có trạng thái | Admin, GVCN |
| UC08.4 | Chỉnh sửa và lưu kết quả điểm danh | Admin, GVCN |
| UC08.5 | Chốt buổi điểm danh | Admin, GVCN |
| UC08.6 | Mở khóa buổi điểm danh | Admin |
| UC08.7 | Xem lịch sử điểm danh của buổi | Admin, GVCN |

- `UC08.3 ..> UC08.2 : <<extend>>` — Người dùng chọn Điểm danh tự động khi nhập kết quả. Hệ thống chỉ điền các dòng trống và chưa lưu.
- `UC08.7 ..> UC08.1 : <<extend>>` — Người dùng chọn Lịch sử điểm danh của buổi đang xem.

GVCN cần quyền xem cho UC08.1, quyền ghi cho UC08.2–4, quyền chốt cho UC08.5 và quyền lịch sử cho UC08.7. Ghi và chốt còn yêu cầu phụ trách lớp cả ngày học và ngày thao tác. Chốt cần đủ kết quả đã lưu. Mở khóa chỉ áp dụng cho buổi đã chốt. Đây là điều kiện về trạng thái, không vẽ mũi tên giữa chốt và mở khóa.

### UC09 – Theo dõi tổng quan, thống kê và báo cáo

| Mã | Use Case cấp 2 | Tác nhân nối trực tiếp |
|---|---|---|
| UC09.1 | Xem tổng quan nhà trường và biểu đồ | Admin |
| UC09.2 | Xem tổng quan lớp chủ nhiệm | GVCN |
| UC09.3 | Xem thông báo và công việc cần xử lý | Admin, GVCN |
| UC09.4 | Tra cứu báo cáo chuyên cần theo thời gian và phạm vi | Admin, GVCN |
| UC09.5 | Xem thống kê từng học sinh | Admin, GVCN |
| UC09.6 | Xem thống kê theo lớp | Admin, GVCN |
| UC09.7 | Xem thống kê theo khối | Admin, GVCN |
| UC09.8 | Xuất báo cáo chuyên cần ra Excel | Admin, GVCN |

- `UC09.5 ..> UC09.4 : <<extend>>` — Chọn thẻ Từng học sinh.
- `UC09.6 ..> UC09.4 : <<extend>>` — Chọn thẻ Theo lớp trong báo cáo đầy đủ.
- `UC09.7 ..> UC09.4 : <<extend>>` — Chọn thẻ Theo khối.
- `UC09.8 ..> UC09.4 : <<extend>>` — Chọn xuất báo cáo theo bộ lọc.

Admin có thể xem toàn trường. GVCN có quyền xem điểm danh chỉ nhận số liệu trong phạm vi phân công, kể cả khi chọn Theo khối. Báo cáo chỉ tính các buổi đã chốt.

### UC10 – Tra cứu nhật ký thao tác

| Mã | Use Case cấp 2 | Tác nhân nối trực tiếp |
|---|---|---|
| UC10.1 | Tra cứu và tìm kiếm nhật ký | Admin |
| UC10.2 | Xem chi tiết thay đổi trước và sau thao tác | Admin |

- `UC10.2 ..> UC10.1 : <<extend>>` — Admin mở Chi tiết trên một bản ghi.

Nhật ký toàn hệ thống khác với lịch sử của một buổi điểm danh ở UC08.7.

### UC11 – Nhập dữ liệu từ Excel

| Mã | Use Case cấp 2 | Tác nhân nối trực tiếp |
|---|---|---|
| UC11.1 | Tải tệp mẫu học sinh hoặc giáo viên | Admin |
| UC11.2 | Nhập danh sách học sinh | Admin |
| UC11.3 | Nhập danh sách giáo viên | Admin |
| UC11.4 | Kiểm tra tệp và xem kết quả từng dòng | Admin |

- `UC11.2 ..> UC11.4 : <<include>>` — Nhập học sinh luôn yêu cầu kiểm tra tệp.
- `UC11.3 ..> UC11.4 : <<include>>` — Nhập giáo viên luôn yêu cầu kiểm tra tệp.

Admin có thể bấm Kiểm tra mà chưa lưu. Khi có lỗi, hệ thống hiển thị lỗi ngay trong kết quả kiểm tra. Chỉ khi mọi dòng hợp lệ mới có thể xác nhận lưu. Tải mẫu là thao tác độc lập vì người dùng có thể đã có mẫu.
