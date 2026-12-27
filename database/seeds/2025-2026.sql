-- Dữ liệu mẫu năm học 2025-2026.
-- Chạy trong thư mục backend bằng lệnh npm.cmd run db:seed -- --year-2025.

-- 1. Tạo 15 lớp, mỗi khối từ 10 đến 12 có 5 lớp từ A1 đến A5.
INSERT INTO LOP_HOC (NamHocID, MaLop, TenLop, Khoi)
WITH classes AS (
    SELECT grade, CONCAT(grade, 'A', n) code
    FROM JSON_TABLE('[10,11,12]', '$[*]' COLUMNS(grade INT PATH '$')) g
    CROSS JOIN JSON_TABLE('[1,2,3,4,5]', '$[*]' COLUMNS(n INT PATH '$')) a
)
SELECT NamHocID, code, code, grade
FROM NAM_HOC
CROSS JOIN classes
WHERE MaNamHoc = '2025-2026';

-- seed:statement
-- 2. Tạo 75 hồ sơ học sinh với mã từ HS-2025-0001 đến HS-2025-0075.
INSERT INTO HOC_SINH (MaHocSinh, HoTen, NgaySinh, GioiTinh, DiaChi)
WITH roster AS (
    SELECT Khoi, n, ROW_NUMBER() OVER (ORDER BY MaLop, n) i
    FROM LOP_HOC
    JOIN NAM_HOC USING (NamHocID)
    CROSS JOIN JSON_TABLE('[1,2,3,4,5]', '$[*]' COLUMNS(n INT PATH '$')) a
    WHERE MaNamHoc = '2025-2026'
)
SELECT
    CONCAT('HS-2025-', LPAD(i, 4, '0')),
    CONCAT(
        ELT(
            1 + FLOOR((i - 1) / 5),
            'Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Đỗ', 'Bùi', 'Đặng',
            'Vũ', 'Phan', 'Lý', 'Ngô', 'Đinh', 'Hồ', 'Mai'
        ),
        ' ',
        ELT(n, 'Minh Anh', 'Quang Huy', 'Thu Hà', 'Đức Minh', 'Ngọc Lan')
    ),
    MAKEDATE(2020 - Khoi, 1 + MOD(i * 19, 365)),
    IF(n IN (2, 4), 'Nam', 'Nữ'),
    CONCAT('Số ', i, ', đường Mẫu, Hà Nội')
FROM roster;

-- seed:statement
-- 3. Xếp học sinh theo thứ tự mã, mỗi lớp nhận 5 học sinh trong cả năm học.
INSERT INTO XEP_LOP (HocSinhID, LopHocID, TuNgay, DenNgay)
WITH classes AS (
    SELECT LopHocID, TuNgay, DenNgay, ROW_NUMBER() OVER (ORDER BY MaLop) i
    FROM LOP_HOC
    JOIN NAM_HOC USING (NamHocID)
    WHERE MaNamHoc = '2025-2026'
)
SELECT HocSinhID, LopHocID, TuNgay, DenNgay
FROM classes
JOIN HOC_SINH
    ON MaHocSinh REGEXP '^HS-2025-[0-9]{4}$'
    AND CAST(RIGHT(MaHocSinh, 4) AS UNSIGNED) BETWEEN i * 5 - 4 AND i * 5;

-- seed:statement
-- 4. Phân công GV001 đến GV015 lần lượt chủ nhiệm 15 lớp.
INSERT INTO PHAN_CONG_CHU_NHIEM (GiaoVienID, LopHocID, TuNgay, DenNgay)
WITH classes AS (
    SELECT LopHocID, TuNgay, DenNgay, ROW_NUMBER() OVER (ORDER BY MaLop) i
    FROM LOP_HOC
    JOIN NAM_HOC USING (NamHocID)
    WHERE MaNamHoc = '2025-2026'
)
SELECT GiaoVienID, LopHocID, TuNgay, DenNgay
FROM classes
JOIN GIAO_VIEN ON MaGiaoVien = CONCAT('GV', LPAD(i, 3, '0'));

-- seed:statement
-- 5. Tạo hai buổi điểm danh sáng đã chốt cho mỗi lớp, mỗi học kỳ một buổi.
INSERT INTO BUOI_DIEM_DANH (LopHocID, NgayHoc, Buoi, TrangThai)
SELECT LopHocID, d, 'AM', 'LOCKED'
FROM LOP_HOC
JOIN NAM_HOC USING (NamHocID)
CROSS JOIN (
    SELECT '2025-10-15' d
    UNION ALL
    SELECT '2026-03-16'
) dates
WHERE MaNamHoc = '2025-2026';

-- seed:statement
-- 6. Mỗi buổi có 1 học sinh vắng có phép (E), 1 vắng không phép (U) và 3 có mặt (P).
INSERT INTO CHI_TIET_DIEM_DANH (BuoiDiemDanhID, HocSinhID, LopHocID, XepLopID, TrangThai)
SELECT
    BuoiDiemDanhID,
    HocSinhID,
    LopHocID,
    XepLopID,
    CASE MOD(ROW_NUMBER() OVER (PARTITION BY BuoiDiemDanhID ORDER BY HocSinhID) + MONTH(NgayHoc), 5)
        WHEN 0 THEN 'E'
        WHEN 1 THEN 'U'
        ELSE 'P'
    END
FROM BUOI_DIEM_DANH
JOIN XEP_LOP USING (LopHocID)
JOIN LOP_HOC USING (LopHocID)
JOIN NAM_HOC USING (NamHocID)
WHERE MaNamHoc = '2025-2026';
