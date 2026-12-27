-- Dữ liệu mẫu V1.0 cho website quản lý trường THPT.
-- Chạy npm run db:seed từ thư mục backend để chương trình chuẩn bị tài khoản và mật khẩu.
-- Giữ các dòng phân cách bên dưới để chương trình chạy từng câu SQL theo thứ tự.

-- 1. Tạo ba năm học. HienHanh = 1 đánh dấu năm 2026-2027 đang được sử dụng.
INSERT INTO NAM_HOC (MaNamHoc, TuNgay, DenNgay, HienHanh)
VALUES
    ('2025-2026', '2025-09-01', '2026-05-31', 0),
    ('2026-2027', '2026-09-01', '2027-05-31', 1),
    ('2027-2028', '2027-09-01', '2028-05-31', 0);

-- seed:statement
-- 2. Chia mỗi năm học thành hai học kỳ.
-- Học kỳ I kết thúc ngày 15/01. Học kỳ II bắt đầu ngày 16/01 cùng năm.
INSERT INTO HOC_KY (NamHocID, SoHocKy, TuNgay, DenNgay)
SELECT NamHocID, 1, TuNgay, CONCAT(YEAR(DenNgay), '-01-15')
FROM NAM_HOC
UNION ALL
SELECT NamHocID, 2, CONCAT(YEAR(DenNgay), '-01-16'), DenNgay
FROM NAM_HOC;

-- seed:statement
-- 3. Khai báo 15 lớp mẫu, mỗi dòng trong chuỗi JSON là một khối.
-- Mỗi phần tử gồm [mã lớp, sĩ số, số thứ tự giáo viên chủ nhiệm].
-- Ví dụ ["10A1",5,1] là lớp 10A1 có 5 học sinh, do GV001 phụ trách.
-- Giá trị null ở các lớp A5 nghĩa là lớp chưa có giáo viên chủ nhiệm.
SET @classes = '[["10A1",5,1],["10A2",7,2],["10A3",9,3],["10A4",6,4],["10A5",10,null],
                ["11A1",8,5],["11A2",5,6],["11A3",10,7],["11A4",7,8],["11A5",6,null],
                ["12A1",9,9],["12A2",6,10],["12A3",8,11],["12A4",10,12],["12A5",7,null]]';

-- seed:statement
-- 4. Tạo lớp cho năm học hiện hành.
-- JSON_TABLE chuyển mỗi phần tử của @classes thành một dòng gồm code, size và teacher.
-- Mã lớp cũng là tên lớp. Hai ký tự đầu của mã cho biết khối.
INSERT INTO LOP_HOC (NamHocID, MaLop, TenLop, Khoi)
WITH sample_classes AS (
    SELECT *
    FROM JSON_TABLE(
        @classes, '$[*]' COLUMNS (
            code CHAR(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci PATH '$[0]',
            size INT PATH '$[1]',
            teacher INT PATH '$[2]'
        )
    ) AS c
)
SELECT NamHocID, code, code, LEFT(code, 2)
FROM NAM_HOC
CROSS JOIN sample_classes
WHERE HienHanh
ORDER BY code;

-- seed:statement
-- 5. Tạo 113 hồ sơ học sinh theo sĩ số đã khai báo trong @classes.
INSERT INTO HOC_SINH (MaHocSinh, HoTen, NgaySinh, GioiTinh, DiaChi)
WITH RECURSIVE sample_classes AS (
    SELECT *
    FROM JSON_TABLE(
        @classes, '$[*]' COLUMNS (
            code CHAR(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci PATH '$[0]',
            size INT PATH '$[1]',
            teacher INT PATH '$[2]'
        )
    ) AS c
),
-- seq tạo dãy từ 1 đến 10, bằng sĩ số lớn nhất trong mẫu.
seq(n) AS (
    SELECT 1
    UNION ALL
    SELECT n + 1
    FROM seq
    WHERE n < 10
),
-- Mỗi lớp lấy các số từ 1 đến sĩ số của lớp đó.
-- i là số thứ tự liên tục của học sinh trên toàn bộ danh sách, grade là khối lớp.
roster AS (
    SELECT
        ROW_NUMBER() OVER (ORDER BY code, n) i,
        LEFT(code, 2) grade
    FROM sample_classes
    JOIN seq ON n <= size
)
-- Dùng i để tạo mã HS-2026-0001, HS-2026-0002, ... và tên có hậu tố A, B, ..., Z, AA, AB, ...
SELECT
    CONCAT('HS-2026-', LPAD(i, 4, '0')),
    CONCAT(
        'Nguyễn Văn ',
        IF(i <= 26, '', CHAR(64 + FLOOR((i - 1) / 26))),
        CHAR(65 + MOD(i - 1, 26))
    ),
    MAKEDATE(2026 - grade - 5, 1 + MOD(i * 17, 365)),
    'Nam',
    CONCAT('Số ', i, ', đường Mẫu, Hà Nội')
FROM roster
ORDER BY i;

-- seed:statement
-- 6. Xếp học sinh vào lớp từ ngày đầu năm học.
-- last_no là tổng sĩ số tính đến lớp đang xét, cũng là số thứ tự cuối cùng của lớp.
-- Ví dụ 10A1 nhận số 1 đến 5. Lớp 10A2 có 7 học sinh tiếp theo, nhận số 6 đến 12.
INSERT INTO XEP_LOP (HocSinhID, LopHocID, TuNgay)
WITH sample_classes AS (
    SELECT *
    FROM JSON_TABLE(
        @classes, '$[*]' COLUMNS (
            code CHAR(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci PATH '$[0]',
            size INT PATH '$[1]',
            teacher INT PATH '$[2]'
        )
    ) AS c
),
blocks AS (
    SELECT
        code,
        size,
        SUM(size) OVER (ORDER BY code) last_no
    FROM sample_classes
)
SELECT h.HocSinhID, l.LopHocID, '2026-09-01'
FROM blocks b
JOIN LOP_HOC l ON l.MaLop = b.code
JOIN HOC_SINH h
    ON CAST(RIGHT(h.MaHocSinh, 4) AS UNSIGNED) BETWEEN last_no - size + 1 AND last_no;

-- seed:statement
-- 7. Tạo tài khoản đăng nhập.
-- seed-database.js truyền danh sách tài khoản và mật khẩu đã băm vào dấu hỏi bên dưới.
INSERT INTO TAI_KHOAN (MaVaiTro, TenDangNhap, MatKhauBam, TrangThai) VALUES ?;

-- seed:statement
-- 8. Tạo hồ sơ giáo viên từ 18 tài khoản có vai trò GVCN.
-- Ví dụ tài khoản gv001 được liên kết với giáo viên có mã GV001.
INSERT INTO GIAO_VIEN (TaiKhoanID, MaGiaoVien, HoTen, Email, SoDienThoai)
SELECT
    TaiKhoanID,
    UPPER(TenDangNhap),
    CONCAT('Trần Văn ', CHAR(64 + CAST(RIGHT(TenDangNhap, 3) AS UNSIGNED))),
    CONCAT(TenDangNhap, '@example.test'),
    CONCAT('0900000', RIGHT(TenDangNhap, 3))
FROM TAI_KHOAN
WHERE MaVaiTro = 'GVCN'
ORDER BY TenDangNhap;

-- seed:statement
-- 9. Phân công chủ nhiệm cho 12 lớp từ ngày 01/09/2026.
-- Dùng số teacher trong @classes để tìm mã giáo viên. Các lớp có teacher là null được bỏ qua.
INSERT INTO PHAN_CONG_CHU_NHIEM (GiaoVienID, LopHocID, TuNgay)
WITH sample_classes AS (
    SELECT *
    FROM JSON_TABLE(
        @classes, '$[*]' COLUMNS (
            code CHAR(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci PATH '$[0]',
            size INT PATH '$[1]',
            teacher INT PATH '$[2]'
        )
    ) AS c
)
SELECT g.GiaoVienID, l.LopHocID, '2026-09-01'
FROM sample_classes s
JOIN LOP_HOC l ON l.MaLop = s.code
JOIN GIAO_VIEN g ON g.MaGiaoVien = CONCAT('GV', LPAD(s.teacher, 3, '0'));

-- seed:statement
-- 10. Tạo các buổi điểm danh ngày 17/12/2026.
-- Cả 12 lớp có chủ nhiệm đều đã chốt buổi sáng. Riêng 10A1 có thêm buổi chiều đang mở.
INSERT INTO BUOI_DIEM_DANH (LopHocID, NgayHoc, Buoi, TrangThai)
SELECT LopHocID, '2026-12-17', 'AM', 'LOCKED'
FROM PHAN_CONG_CHU_NHIEM
UNION ALL
SELECT LopHocID, '2026-12-17', 'PM', 'OPEN'
FROM LOP_HOC
WHERE MaLop = '10A1';

-- seed:statement
-- 11. Ghi kết quả điểm danh cho từng học sinh trong mỗi buổi.
-- rn đánh số học sinh theo ID và bắt đầu lại từ 1 khi chuyển sang lớp khác.
INSERT INTO CHI_TIET_DIEM_DANH (BuoiDiemDanhID, HocSinhID, LopHocID, XepLopID, TrangThai)
WITH roster AS (
    SELECT *, ROW_NUMBER() OVER (PARTITION BY LopHocID ORDER BY HocSinhID) rn
    FROM XEP_LOP
)
SELECT
    b.BuoiDiemDanhID,
    x.HocSinhID,
    x.LopHocID,
    x.XepLopID,
    CASE rn
        WHEN 1 THEN 'E'  -- Học sinh đầu tiên vắng có phép.
        WHEN 2 THEN 'U'  -- Học sinh thứ hai vắng không phép.
        ELSE 'P'         -- Các học sinh còn lại có mặt.
    END
FROM roster x
JOIN BUOI_DIEM_DANH b USING (LopHocID);

-- seed:statement
-- 12. Ghi nhật ký thao tác của giáo viên chủ nhiệm.
-- Phần đầu lưu 95 lần ghi điểm danh, mỗi dòng ghi trạng thái trước và sau của một học sinh.
INSERT INTO NHAT_KY_THAO_TAC (
    TaiKhoanID, ThoiDiem, HanhDong, LoaiDoiTuong, KhoaDoiTuong, DuLieuTruoc, DuLieuSau
)
SELECT
    g.TaiKhoanID,
    IF(b.Buoi = 'AM', '2026-12-17 01:00:00', '2026-12-17 06:30:00'),
    'ATTENDANCE_SAVE',
    'BUOI_DIEM_DANH',
    b.BuoiDiemDanhID,
    JSON_OBJECT(
        'studentId', h.HocSinhID,
        'code', h.MaHocSinh,
        'name', h.HoTen,
        'status', NULL,
        'note', NULL
    ),
    JSON_OBJECT(
        'studentId', h.HocSinhID,
        'code', h.MaHocSinh,
        'name', h.HoTen,
        'status', d.TrangThai,
        'note', NULL
    )
FROM CHI_TIET_DIEM_DANH d
JOIN BUOI_DIEM_DANH b USING (BuoiDiemDanhID, LopHocID)
JOIN HOC_SINH h USING (HocSinhID)
JOIN PHAN_CONG_CHU_NHIEM p USING (LopHocID)
JOIN GIAO_VIEN g USING (GiaoVienID)

UNION ALL

-- Phần sau ghi thêm 12 lần chốt buổi sáng, mỗi buổi chuyển từ OPEN sang LOCKED.
SELECT
    g.TaiKhoanID,
    '2026-12-17 01:05:00',
    'ATTENDANCE_LOCK',
    'BUOI_DIEM_DANH',
    b.BuoiDiemDanhID,
    JSON_OBJECT('status', 'OPEN'),
    JSON_OBJECT('status', 'LOCKED')
FROM BUOI_DIEM_DANH b
JOIN PHAN_CONG_CHU_NHIEM p USING (LopHocID)
JOIN GIAO_VIEN g USING (GiaoVienID)
WHERE b.TrangThai = 'LOCKED';
