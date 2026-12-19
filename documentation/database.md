# Dữ liệu MySQL

[Cài đặt](../database/README.md) · [Migration](../database/migrations/README.md) · [Dữ liệu thử](testing/seed.md). Mỗi liên kết dưới đây mở trực tiếp kiểu dữ liệu, khóa, chỉ mục và CHECK trong schema.

| Bảng và định nghĩa | Tham chiếu trực tiếp |
|---|---|
| [VAI_TRO](../database/schema.sql#L9) | — |
| [VAI_TRO_QUYEN](../database/schema.sql#L16) | VAI_TRO |
| [TAI_KHOAN](../database/schema.sql#L27) | VAI_TRO |
| [PHIEN_DANG_NHAP](../database/schema.sql#L41) | TAI_KHOAN |
| [GIAO_VIEN](../database/schema.sql#L59) | TAI_KHOAN |
| [NAM_HOC](../database/schema.sql#L74) | — |
| [HOC_KY](../database/schema.sql#L92) | NAM_HOC |
| [LOP_HOC](../database/schema.sql#L107) | NAM_HOC |
| [HOC_SINH](../database/schema.sql#L121) | — |
| [XEP_LOP](../database/schema.sql#L138) | HOC_SINH, LOP_HOC |
| [PHAN_CONG_CHU_NHIEM](../database/schema.sql#L156) | GIAO_VIEN, LOP_HOC |
| [BUOI_DIEM_DANH](../database/schema.sql#L172) | LOP_HOC |
| [CHI_TIET_DIEM_DANH](../database/schema.sql#L189) | BUOI_DIEM_DANH, XEP_LOP |
| [NHAT_KY_THAO_TAC](../database/schema.sql#L207) | TAI_KHOAN |

```mermaid
erDiagram
    NAM_HOC ||--o{ HOC_KY : contains
    NAM_HOC ||--o{ LOP_HOC : contains

    LOP_HOC ||--o{ XEP_LOP : has
    HOC_SINH ||--o{ XEP_LOP : studies

    LOP_HOC ||--o{ PHAN_CONG_CHU_NHIEM : assigned
    GIAO_VIEN ||--o{ PHAN_CONG_CHU_NHIEM : manages

    TAI_KHOAN |o--o| GIAO_VIEN : linked

    LOP_HOC ||--o{ BUOI_DIEM_DANH : organizes
    BUOI_DIEM_DANH ||--o{ CHI_TIET_DIEM_DANH : contains
    XEP_LOP ||--o{ CHI_TIET_DIEM_DANH : identifies
    VAI_TRO ||--o{ TAI_KHOAN : grants
    VAI_TRO ||--o{ VAI_TRO_QUYEN : permits
    TAI_KHOAN ||--o{ PHIEN_DANG_NHAP : opens
    TAI_KHOAN ||--o{ NHAT_KY_THAO_TAC : records
```

## Ràng buộc liên bảng

Mỗi tài khoản có một vai trò, Admin hoặc GVCN. Hiệu lực theo ngày áp dụng cả sáng và chiều. Khi sửa schema cũ, kiểm tra đặc biệt [khóa ghép điểm danh](../database/migrations/003_attendance_detail_keys.sql).

| Quy tắc | Cách áp dụng |
| :---- | :---- |
| Năm học và học kỳ | Năm học có ngày bắt đầu trước ngày kết thúc theo SY-BR-004. Học kỳ nằm trong năm học, cùng năm chỉ có một học kỳ mỗi số và hai khoảng học kỳ không giao nhau. Lọc theo học kỳ bằng năm học của lớp và ngày học. Trong MySQL, tạo cột sinh NamHocHienHanhUQ TINYINT GENERATED ALWAYS AS (CASE WHEN HienHanh \= 1 THEN 1 ELSE NULL END) STORED và đặt UNIQUE trên cột này. Vì chỉ mục UNIQUE cho phép nhiều giá trị NULL, cách này bảo đảm tối đa một năm hiện hành. Đây là cột kỹ thuật, không phải thuộc tính nghiệp vụ trong ERD. |
| Mã lớp và lịch học | Duy nhất (NamHocID, MaLop) và (NamHocID, SoHocKy). Mỗi lớp có tối đa một buổi mỗi ngày cho từng AM/PM, qua UQ (LopHocID, NgayHoc, Buoi). NgayHoc nằm trong khoảng năm học của lớp. Chỉ tạo lịch cho ngày có học, có thể đánh dấu buổi bị hủy bằng CANCELLED. |
| Xếp lớp và phân công | Khoảng hiệu lực tính từ TuNgay đến trước DenNgay. DenNgay để trống tương ứng đến hết năm học. Các khoảng phải hợp lệ, nằm trong năm học và không chồng nhau theo học sinh trên toàn trường hoặc theo lớp đối với phân công. Khi chuyển lớp hoặc đổi GVCN, kết thúc khoảng cũ và thêm khoảng mới trong cùng giao dịch. Các thay đổi hồi tố phải giữ nguyên tính hợp lệ của dữ liệu đã ghi và thành phần danh sách buổi đã chốt. |
| Danh sách điểm danh | Chỉ ghi khi XEP\_LOP.LopHocID trùng với lớp của buổi và NgayHoc nằm trong khoảng xếp lớp. PK (BuoiDiemDanhID, HocSinhID) và hai FK ghép kiểm tra lớp của buổi và lần xếp lớp cùng với quy tắc khoảng không chồng lấn bảo đảm một kết quả cho mỗi học sinh trong mỗi buổi. PLANNED là đã lên lịch, OPEN là đang ghi/chỉnh sửa, LOCKED là đã chốt, CANCELLED là đã hủy. |
| Chốt và mở khóa | Kiểm tra danh sách học sinh đủ và đúng ở thời điểm chốt, rồi cập nhật trạng thái và nhật ký trong cùng giao dịch. Buổi LOCKED chỉ được sửa sau khi Quản trị viên mở lại về OPEN. GVCN cần tài khoản hoạt động và phân công có hiệu lực vào ngày buổi học lẫn ngày thao tác để ghi/chốt. Phạm vi xem hoặc xuất dữ liệu lịch sử được giới hạn ở lớp và khoảng thời gian đã được phân công. |
| Lịch sử và toàn vẹn | Từ chối xóa vật lý dữ liệu đã được tham chiếu. Nhật ký chỉ ghi thêm. Lưu trạng thái cũ–mới và khóa của chi tiết khi sửa điểm danh, đồng thời ghi người thao tác, thời gian và dữ liệu thay đổi khi chuyển lớp, đổi GVCN, chốt hoặc mở buổi. KhoaDoiTuong là khóa truy vết theo LoaiDoiTuong, không có FK đa hình. |
| Kiểm tra đồng thời | Dùng truy vấn có khóa thích hợp trong giao dịch cho các kiểm tra liên bảng, chồng khoảng, xếp lớp hồi tố và chốt buổi. Cập nhật lịch/xếp lớp đồng thời với ghi hoặc chốt điểm danh phải dùng cùng quy ước khóa để tránh thay đổi danh sách giữa bước kiểm tra và bước ghi. |

[Công thức chuyên cần và phạm vi Excel](features/F6-reports.md) · [Phụ thuộc](dependencies.md)
