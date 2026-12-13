-- Dữ liệu mẫu dành cho database phát triển.
-- Chạy toàn bộ trong Workbench hoặc dùng npm.cmd run db:seed trong backend.
-- Giữ dòng '-- seed:statement' giữa các câu lệnh để terminal chạy đúng thứ tự.

USE school_management;

-- seed:statement
-- Bắt đầu giao dịch để lưu các dữ liệu mẫu cùng nhau.
START TRANSACTION;

-- seed:statement
-- Năm học 2024-2025
INSERT INTO NAM_HOC (MaNamHoc, TuNgay, DenNgay)
SELECT '2024-2025', '2024-09-05', '2025-05-31'
WHERE NOT EXISTS (SELECT 1 FROM NAM_HOC WHERE MaNamHoc = '2024-2025');

-- seed:statement
-- Năm học 2025-2026
INSERT INTO NAM_HOC (MaNamHoc, TuNgay, DenNgay)
SELECT '2025-2026', '2025-09-05', '2026-05-31'
WHERE NOT EXISTS (SELECT 1 FROM NAM_HOC WHERE MaNamHoc = '2025-2026');

-- seed:statement
-- Lấy ID của năm học vừa tạo. Nếu năm học đã có, bỏ qua dữ liệu con của nhóm này.
SET @seed_nam_hoc_id = IF(ROW_COUNT() = 1, LAST_INSERT_ID(), NULL);

-- seed:statement
-- Thêm học kỳ mẫu cho năm học vừa tạo.
INSERT INTO HOC_KY (NamHocID, SoHocKy, TuNgay, DenNgay)
SELECT @seed_nam_hoc_id, 1, '2025-09-05', '2026-01-15' WHERE @seed_nam_hoc_id IS NOT NULL
UNION ALL
SELECT @seed_nam_hoc_id, 2, '2026-01-16', '2026-05-31' WHERE @seed_nam_hoc_id IS NOT NULL;

-- seed:statement
-- Năm học 2026-2027
INSERT INTO NAM_HOC (MaNamHoc, TuNgay, DenNgay)
SELECT '2026-2027', '2026-09-05', '2027-05-31'
WHERE NOT EXISTS (SELECT 1 FROM NAM_HOC WHERE MaNamHoc = '2026-2027');

-- seed:statement
-- Lấy ID của năm học vừa tạo. Nếu năm học đã có, bỏ qua dữ liệu con của nhóm này.
SET @seed_nam_hoc_id = IF(ROW_COUNT() = 1, LAST_INSERT_ID(), NULL);

-- seed:statement
-- Thêm học kỳ mẫu cho năm học vừa tạo.
INSERT INTO HOC_KY (NamHocID, SoHocKy, TuNgay, DenNgay)
SELECT @seed_nam_hoc_id, 1, '2026-09-05', '2027-01-15' WHERE @seed_nam_hoc_id IS NOT NULL
UNION ALL
SELECT @seed_nam_hoc_id, 2, '2027-01-16', '2027-05-31' WHERE @seed_nam_hoc_id IS NOT NULL;

-- seed:statement
-- Năm học 2027-2028
INSERT INTO NAM_HOC (MaNamHoc, TuNgay, DenNgay)
SELECT '2027-2028', '2027-09-05', '2028-05-31'
WHERE NOT EXISTS (SELECT 1 FROM NAM_HOC WHERE MaNamHoc = '2027-2028');

-- seed:statement
-- Lấy ID của năm học vừa tạo. Nếu năm học đã có, bỏ qua dữ liệu con của nhóm này.
SET @seed_nam_hoc_id = IF(ROW_COUNT() = 1, LAST_INSERT_ID(), NULL);

-- seed:statement
-- Thêm học kỳ mẫu cho năm học vừa tạo.
INSERT INTO HOC_KY (NamHocID, SoHocKy, TuNgay, DenNgay)
SELECT @seed_nam_hoc_id, 1, '2027-09-05', '2028-01-15' WHERE @seed_nam_hoc_id IS NOT NULL
UNION ALL
SELECT @seed_nam_hoc_id, 2, '2028-01-16', '2028-05-31' WHERE @seed_nam_hoc_id IS NOT NULL;

-- seed:statement
-- Năm học 2028-2029
INSERT INTO NAM_HOC (MaNamHoc, TuNgay, DenNgay)
SELECT '2028-2029', '2028-09-05', '2029-05-31'
WHERE NOT EXISTS (SELECT 1 FROM NAM_HOC WHERE MaNamHoc = '2028-2029');

-- seed:statement
-- Lấy ID của năm học vừa tạo. Nếu năm học đã có, bỏ qua dữ liệu con của nhóm này.
SET @seed_nam_hoc_id = IF(ROW_COUNT() = 1, LAST_INSERT_ID(), NULL);

-- seed:statement
-- Thêm học kỳ mẫu cho năm học vừa tạo.
INSERT INTO HOC_KY (NamHocID, SoHocKy, TuNgay, DenNgay)
SELECT @seed_nam_hoc_id, 1, '2028-09-05', '2029-01-15' WHERE @seed_nam_hoc_id IS NOT NULL
UNION ALL
SELECT @seed_nam_hoc_id, 2, '2029-01-16', '2029-05-31' WHERE @seed_nam_hoc_id IS NOT NULL;

-- seed:statement
-- Thêm lớp mẫu vào năm học vừa tạo để thử danh sách lớp.
INSERT INTO LOP_HOC (NamHocID, MaLop, TenLop, Khoi)
SELECT @seed_nam_hoc_id, '10-MAU', 'Lớp 10 mẫu', 10
WHERE @seed_nam_hoc_id IS NOT NULL;

-- seed:statement
-- Năm học và ba khối dành cho kiểm thử danh sách lớp
INSERT INTO NAM_HOC (MaNamHoc, TuNgay, DenNgay)
SELECT '2029-2030', '2029-09-05', '2030-05-31'
WHERE NOT EXISTS (SELECT 1 FROM NAM_HOC WHERE MaNamHoc = '2029-2030');

-- seed:statement
-- Lấy ID của năm học vừa tạo. Nếu năm học đã có, bỏ qua dữ liệu con của nhóm này.
SET @seed_nam_hoc_id = IF(ROW_COUNT() = 1, LAST_INSERT_ID(), NULL);

-- seed:statement
-- Thêm lớp mẫu vào năm học vừa tạo để thử danh sách lớp.
INSERT INTO LOP_HOC (NamHocID, MaLop, TenLop, Khoi)
SELECT @seed_nam_hoc_id, '10A1', 'Lớp 10A1', 10 WHERE @seed_nam_hoc_id IS NOT NULL
UNION ALL
SELECT @seed_nam_hoc_id, '11A1', 'Lớp 11A1', 11 WHERE @seed_nam_hoc_id IS NOT NULL
UNION ALL
SELECT @seed_nam_hoc_id, '12A1', 'Lớp 12A1', 12 WHERE @seed_nam_hoc_id IS NOT NULL;

-- seed:statement
-- Buổi mẫu để kiểm thử quy tắc không xóa lớp đã được tham chiếu
INSERT INTO BUOI_DIEM_DANH (LopHocID, NgayHoc, Buoi, TrangThai)
SELECT LopHocID, '2029-09-10', 'AM', 'PLANNED'
FROM LOP_HOC WHERE NamHocID = @seed_nam_hoc_id AND MaLop = '12A1';

-- seed:statement
-- 24 lớp cho kiểm thử thống kê, tìm kiếm và phân trang theo ba khối.
INSERT INTO NAM_HOC (MaNamHoc, TuNgay, DenNgay)
SELECT '2030-2031', '2030-09-05', '2031-05-31'
WHERE NOT EXISTS (SELECT 1 FROM NAM_HOC WHERE MaNamHoc = '2030-2031');

-- seed:statement
-- Lấy ID của năm học vừa tạo. Nếu năm học đã có, bỏ qua dữ liệu con của nhóm này.
SET @seed_nam_hoc_id = IF(ROW_COUNT() = 1, LAST_INSERT_ID(), NULL);

-- seed:statement
-- Thêm lớp mẫu vào năm học vừa tạo để thử danh sách lớp.
INSERT INTO LOP_HOC (NamHocID, MaLop, TenLop, Khoi)
SELECT @seed_nam_hoc_id, CONCAT(Khoi, 'A', SoLop), CONCAT('Lớp ', Khoi, 'A', SoLop), Khoi
FROM (SELECT 10 AS Khoi UNION ALL SELECT 11 UNION ALL SELECT 12) AS KhoiMau
CROSS JOIN (
    SELECT 1 AS SoLop UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4
    UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8
) AS LopMau
WHERE @seed_nam_hoc_id IS NOT NULL;

-- seed:statement
-- Tài khoản kiểm thử trên database phát triển.
INSERT INTO TAI_KHOAN (MaVaiTro, TenDangNhap, MatKhauBam, TrangThai)
VALUES
    ('ADMIN', 'admin-demo', 'scrypt$8622bd8cc2f4882cf0e6f3c6d0aa34a0$e8317582b222314d41eab91f2af4cd0a9f0744cf665fe6a3011e3096b8abd08aa903ff8d12f840334b5bad79e8c3d3ee60b18e509b210650c739d9603cc7ee9c', 'ACTIVE'),
    ('GVCN', 'gvcn-demo-locked', 'scrypt$2ce7f3b7991c663c39637abfd11cc61b$83979436b02f0e855ba351a1aebde8ef0a1983c5bcf531ccad41263c54e9196495b752435edbd39968a26f3eaf21d8b9aa8e47d522f5dc35b3f3ab1fd281dd98', 'LOCKED'),
    ('GVCN', 'gvcn-phancong-demo', 'scrypt$db18b8624f03483ec38d749df0d2350b$0e5279e9e6cc9c1d1525f0155a790b4d69755e0381c0d04caa25e5acb76600d129538d196a65492b0eb3668ce0de1f2fe78acfb2c8e2475bceed4aaf1c88d939', 'ACTIVE')
ON DUPLICATE KEY UPDATE TaiKhoanID = TAI_KHOAN.TaiKhoanID;

-- seed:statement
-- Hồ sơ hư cấu để thử tìm kiếm và hiển thị địa chỉ tùy chọn.
INSERT INTO HOC_SINH (MaHocSinh, HoTen, NgaySinh, GioiTinh, DiaChi)
VALUES
    ('HS-2025-0001', 'Nguyễn Minh An', '2010-03-12', 'Nam', NULL),
    ('HS-2025-0002', 'Trần Khánh Linh', '2010-08-21', 'Nữ', 'Địa chỉ mẫu'),
    ('HS-2025-0003', 'Lê Hoàng Minh', '2009-11-05', 'Khác', NULL)
ON DUPLICATE KEY UPDATE HocSinhID = HOC_SINH.HocSinhID;

-- seed:statement
-- 30 hồ sơ chưa xếp lớp để thử tìm kiếm và phân trang ở Quản lý học sinh.
INSERT INTO HOC_SINH (MaHocSinh, HoTen, NgaySinh, GioiTinh, DiaChi)
VALUES
    ('HS-2025-0004', 'Nguyễn Gia Bảo', '2010-01-01', 'Nam', 'Địa chỉ mẫu'),
    ('HS-2025-0005', 'Trần Ngọc Anh', '2010-02-02', 'Nữ', NULL),
    ('HS-2025-0006', 'Lê Đức Huy', '2010-03-03', 'Nam', NULL),
    ('HS-2025-0007', 'Phạm Quỳnh Chi', '2010-04-04', 'Nữ', 'Địa chỉ mẫu'),
    ('HS-2025-0008', 'Hoàng Minh Khang', '2010-05-05', 'Nam', NULL),
    ('HS-2025-0009', 'Vũ Thanh Hà', '2010-06-06', 'Nữ', NULL),
    ('HS-2025-0010', 'Đặng Tuấn Kiệt', '2010-07-07', 'Nam', 'Địa chỉ mẫu'),
    ('HS-2025-0011', 'Bùi Khánh Ngân', '2010-08-08', 'Nữ', NULL),
    ('HS-2025-0012', 'Đỗ Nhật Nam', '2010-09-09', 'Nam', NULL),
    ('HS-2025-0013', 'Phan Thảo Nhi', '2010-10-10', 'Nữ', 'Địa chỉ mẫu'),
    ('HS-2025-0014', 'Ngô Quốc Bảo', '2010-11-11', 'Nam', NULL),
    ('HS-2025-0015', 'Dương Mai Hương', '2010-12-12', 'Nữ', NULL),
    ('HS-2025-0016', 'Lý Hoàng Long', '2010-01-13', 'Nam', 'Địa chỉ mẫu'),
    ('HS-2025-0017', 'Võ Ngọc Mai', '2010-02-14', 'Nữ', NULL),
    ('HS-2025-0018', 'Hồ Minh Quân', '2010-03-15', 'Nam', NULL),
    ('HS-2025-0019', 'Đinh Hà My', '2010-04-16', 'Nữ', 'Địa chỉ mẫu'),
    ('HS-2025-0020', 'Mai Anh Dũng', '2010-05-17', 'Nam', NULL),
    ('HS-2025-0021', 'Cao Thu Trang', '2010-06-18', 'Nữ', NULL),
    ('HS-2025-0022', 'Tạ Đức Anh', '2010-07-19', 'Nam', 'Địa chỉ mẫu'),
    ('HS-2025-0023', 'Trịnh Bảo Châu', '2010-08-20', 'Nữ', NULL),
    ('HS-2025-0024', 'Lưu Minh Hiếu', '2010-09-21', 'Nam', NULL),
    ('HS-2025-0025', 'Đoàn Linh Đan', '2010-10-22', 'Nữ', 'Địa chỉ mẫu'),
    ('HS-2025-0026', 'Hà Gia Hưng', '2010-11-23', 'Nam', NULL),
    ('HS-2025-0027', 'Nguyễn Phương Linh', '2010-12-24', 'Nữ', NULL),
    ('HS-2025-0028', 'Trần Hải Đăng', '2010-01-25', 'Nam', 'Địa chỉ mẫu'),
    ('HS-2025-0029', 'Lê Yến Nhi', '2010-02-01', 'Nữ', NULL),
    ('HS-2025-0030', 'Phạm Quốc Việt', '2010-03-02', 'Nam', NULL),
    ('HS-2025-0031', 'Hoàng Tú Anh', '2010-04-03', 'Nữ', 'Địa chỉ mẫu'),
    ('HS-2025-0032', 'Vũ Anh Khoa', '2010-05-04', 'Nam', NULL),
    ('HS-2025-0033', 'Đặng Bích Ngọc', '2010-06-05', 'Nữ', NULL)
ON DUPLICATE KEY UPDATE HocSinhID = HOC_SINH.HocSinhID;

-- seed:statement
-- Hồ sơ dành cho xếp lớp thành công, xếp chồng thời gian và chuyển lớp.
INSERT INTO HOC_SINH (MaHocSinh, HoTen, NgaySinh, GioiTinh)
VALUES
    ('HS-2029-0001', 'Mai Anh Thư', '2014-03-12', 'Nữ'),
    ('HS-2029-0002', 'Đỗ Minh Phúc', '2014-08-21', 'Nam'),
    ('HS-2029-0003', 'Vũ Gia Hân', '2014-10-12', 'Nữ'),
    ('HS-2029-0004', 'Lê Minh Tâm', '2014-04-18', 'Nam')
ON DUPLICATE KEY UPDATE HocSinhID = HOC_SINH.HocSinhID;

-- seed:statement
-- Tạo hai lớp riêng cho ca xếp lớp kể cả khi năm học mẫu đã có từ lần nạp trước.
INSERT INTO LOP_HOC (NamHocID, MaLop, TenLop, Khoi)
SELECT n.NamHocID, m.MaLop, m.TenLop, 10
FROM NAM_HOC n
CROSS JOIN (
    SELECT '10-XL-MAU-1' AS MaLop, 'Lớp thử xếp lớp 1' AS TenLop
    UNION ALL SELECT '10-XL-MAU-2', 'Lớp thử xếp lớp 2'
) AS m
WHERE n.MaNamHoc = '2029-2030'
ON DUPLICATE KEY UPDATE LopHocID = LOP_HOC.LopHocID;

-- seed:statement
-- Hai học sinh đã có lớp để thử xếp trùng và chuyển lớp. Giữ nguyên lịch sử đã có.
INSERT INTO XEP_LOP (HocSinhID, LopHocID, TuNgay, DenNgay)
SELECT h.HocSinhID, l.LopHocID, n.TuNgay, NULL
FROM HOC_SINH h
JOIN NAM_HOC n ON n.MaNamHoc = '2029-2030'
JOIN LOP_HOC l ON l.NamHocID = n.NamHocID AND l.MaLop = '10-XL-MAU-1'
WHERE h.MaHocSinh IN ('HS-2029-0002', 'HS-2029-0003')
  AND NOT EXISTS (SELECT 1 FROM XEP_LOP x WHERE x.HocSinhID = h.HocSinhID);

-- seed:statement
-- Một học sinh có lịch sử ở hai lớp để thử bộ lọc F3.2.
INSERT INTO XEP_LOP (HocSinhID, LopHocID, TuNgay, DenNgay)
SELECT h.HocSinhID, l.LopHocID,
       CASE WHEN l.MaLop = '10-XL-MAU-1' THEN n.TuNgay ELSE DATE_ADD(n.TuNgay, INTERVAL 1 DAY) END,
       CASE WHEN l.MaLop = '10-XL-MAU-1' THEN DATE_ADD(n.TuNgay, INTERVAL 1 DAY) ELSE NULL END
FROM HOC_SINH h
JOIN NAM_HOC n ON n.MaNamHoc = '2029-2030'
JOIN LOP_HOC l ON l.NamHocID = n.NamHocID AND l.MaLop IN ('10-XL-MAU-1', '10-XL-MAU-2')
WHERE h.MaHocSinh = 'HS-2029-0004'
  AND n.TuNgay < n.DenNgay
  AND (SELECT COUNT(*) FROM LOP_HOC mau
       WHERE mau.NamHocID = n.NamHocID AND mau.MaLop IN ('10-XL-MAU-1', '10-XL-MAU-2')) = 2
  AND NOT EXISTS (SELECT 1 FROM XEP_LOP x WHERE x.HocSinhID = h.HocSinhID);

-- seed:statement
-- Hồ sơ giáo viên để thử tìm kiếm, sửa và xóa. Email và điện thoại có thể bỏ trống.
INSERT INTO GIAO_VIEN (MaGiaoVien, HoTen, Email, SoDienThoai)
VALUES
    ('GV-MAU-01', 'Nguyễn Thị Minh Hà', 'minhha@example.test', '0900000001'),
    ('GV-MAU-02', 'Trần Quốc Dũng', NULL, NULL)
ON DUPLICATE KEY UPDATE GiaoVienID = GIAO_VIEN.GiaoVienID;

-- seed:statement
-- Hồ sơ đã liên kết tài khoản mẫu để thử hiển thị và chặn xóa.
INSERT INTO GIAO_VIEN (MaGiaoVien, HoTen, Email, TaiKhoanID)
SELECT 'GV-MAU-03', 'Lê Thanh Hương', 'thanhhuong@example.test', t.TaiKhoanID
FROM TAI_KHOAN t
WHERE t.TenDangNhap = 'gvcn-demo-locked' AND t.MaVaiTro = 'GVCN'
  AND NOT EXISTS (
      SELECT 1 FROM GIAO_VIEN g WHERE g.MaGiaoVien = 'GV-MAU-03' OR g.TaiKhoanID = t.TaiKhoanID
  );

-- seed:statement
-- Liên kết hồ sơ riêng với tài khoản GVCN thử quyền tra cứu trên database phát triển.
INSERT INTO GIAO_VIEN (MaGiaoVien, HoTen, TaiKhoanID)
SELECT 'GV-PC-MAU-01', 'Phạm Mai Lan', t.TaiKhoanID
FROM TAI_KHOAN t
WHERE t.TenDangNhap = 'gvcn-phancong-demo' AND t.MaVaiTro = 'GVCN'
  AND NOT EXISTS (
      SELECT 1 FROM GIAO_VIEN g WHERE g.MaGiaoVien = 'GV-PC-MAU-01' OR g.TaiKhoanID = t.TaiKhoanID
  );

-- seed:statement
-- Phân công đầu kỳ để thử thay GVCN và xem lịch sử. Giữ nguyên lịch sử đã có.
INSERT INTO PHAN_CONG_CHU_NHIEM (GiaoVienID, LopHocID, TuNgay, DenNgay)
SELECT g.GiaoVienID, l.LopHocID, n.TuNgay, NULL
FROM GIAO_VIEN g
JOIN NAM_HOC n ON n.MaNamHoc = '2029-2030'
JOIN LOP_HOC l ON l.NamHocID = n.NamHocID AND l.MaLop = '10-XL-MAU-1'
WHERE g.MaGiaoVien = 'GV-PC-MAU-01'
  AND NOT EXISTS (SELECT 1 FROM PHAN_CONG_CHU_NHIEM p WHERE p.LopHocID = l.LopHocID);

-- seed:statement
-- Lớp 10A1 năm 2030-2031 có dữ liệu để thử cột GVCN trong danh sách lớp.
INSERT INTO PHAN_CONG_CHU_NHIEM (GiaoVienID, LopHocID, TuNgay, DenNgay)
SELECT g.GiaoVienID, l.LopHocID, n.TuNgay, NULL
FROM GIAO_VIEN g
JOIN NAM_HOC n ON n.MaNamHoc = '2030-2031'
JOIN LOP_HOC l ON l.NamHocID = n.NamHocID AND l.MaLop = '10A1'
WHERE g.MaGiaoVien = 'GV-MAU-01'
  AND NOT EXISTS (SELECT 1 FROM PHAN_CONG_CHU_NHIEM p WHERE p.LopHocID = l.LopHocID);

-- seed:statement
-- Hai học sinh mẫu chưa xếp lớp giúp kiểm tra sĩ số 10A1.
INSERT INTO XEP_LOP (HocSinhID, LopHocID, TuNgay, DenNgay)
SELECT h.HocSinhID, l.LopHocID, n.TuNgay, NULL
FROM HOC_SINH h
JOIN NAM_HOC n ON n.MaNamHoc = '2030-2031'
JOIN LOP_HOC l ON l.NamHocID = n.NamHocID AND l.MaLop = '10A1'
WHERE h.MaHocSinh IN ('HS-2025-0032', 'HS-2025-0033')
  AND NOT EXISTS (SELECT 1 FROM XEP_LOP x WHERE x.HocSinhID = h.HocSinhID);

-- seed:statement
-- Ba lớp đầu vào cho Dashboard năm 2026-2027, cùng một lớp thiếu GVCN.
INSERT INTO LOP_HOC (NamHocID, MaLop, TenLop, Khoi)
SELECT n.NamHocID, m.MaLop, m.TenLop, m.Khoi
FROM NAM_HOC n
CROSS JOIN (
    SELECT '10-DB-MAU' AS MaLop, 'Lớp mẫu Dashboard 10' AS TenLop, 10 AS Khoi
    UNION ALL SELECT '11-DB-MAU', 'Lớp mẫu Dashboard 11', 11
    UNION ALL SELECT '12-DB-MAU', 'Lớp mẫu Dashboard 12', 12
) AS m
WHERE n.MaNamHoc = '2026-2027'
ON DUPLICATE KEY UPDATE LopHocID = LOP_HOC.LopHocID;

-- seed:statement
INSERT INTO HOC_SINH (MaHocSinh, HoTen, NgaySinh, GioiTinh)
VALUES
    ('HS-2026-9001', 'Nguyễn Khánh An', '2011-03-10', 'Nữ'),
    ('HS-2026-9002', 'Trần Đức Bảo', '2011-07-04', 'Nam'),
    ('HS-2025-9001', 'Lê Thùy Chi', '2010-06-19', 'Nữ'),
    ('HS-2025-9002', 'Phạm Minh Duy', '2010-08-24', 'Nam'),
    ('HS-2024-9001', 'Vũ Hải Yến', '2009-05-16', 'Nữ'),
    ('HS-2024-9002', 'Đỗ Thiên Phúc', '2009-09-21', 'Nam'),
    ('HS-2026-9003', 'Hoàng Minh Châu', '2011-02-15', 'Nữ')
ON DUPLICATE KEY UPDATE HocSinhID = HOC_SINH.HocSinhID;

-- seed:statement
INSERT INTO XEP_LOP (HocSinhID, LopHocID, TuNgay, DenNgay)
SELECT h.HocSinhID, l.LopHocID, n.TuNgay, NULL
FROM NAM_HOC n JOIN LOP_HOC l ON l.NamHocID = n.NamHocID
JOIN HOC_SINH h ON (
    (l.MaLop = '10-DB-MAU' AND h.MaHocSinh IN ('HS-2026-9001', 'HS-2026-9002'))
    OR (l.MaLop = '11-DB-MAU' AND h.MaHocSinh IN ('HS-2025-9001', 'HS-2025-9002'))
    OR (l.MaLop = '12-DB-MAU' AND h.MaHocSinh IN ('HS-2024-9001', 'HS-2024-9002'))
)
WHERE n.MaNamHoc = '2026-2027'
  AND NOT EXISTS (SELECT 1 FROM XEP_LOP x WHERE x.HocSinhID = h.HocSinhID);

-- seed:statement
INSERT INTO PHAN_CONG_CHU_NHIEM (GiaoVienID, LopHocID, TuNgay, DenNgay)
SELECT g.GiaoVienID, l.LopHocID, n.TuNgay, NULL
FROM NAM_HOC n JOIN LOP_HOC l ON l.NamHocID = n.NamHocID
JOIN GIAO_VIEN g ON (
    (l.MaLop = '10-DB-MAU' AND g.MaGiaoVien = 'GV-MAU-01')
    OR (l.MaLop = '11-DB-MAU' AND g.MaGiaoVien = 'GV-MAU-02')
)
WHERE n.MaNamHoc = '2026-2027'
  AND NOT EXISTS (SELECT 1 FROM PHAN_CONG_CHU_NHIEM p WHERE p.LopHocID = l.LopHocID);

-- seed:statement
-- Buổi minh họa đã chốt, đã ghi chưa chốt và chưa ghi trong ngày 07/12/2026.
INSERT INTO BUOI_DIEM_DANH (LopHocID, NgayHoc, Buoi, TrangThai)
SELECT l.LopHocID, m.NgayHoc, 'AM', m.TrangThai
FROM NAM_HOC n JOIN LOP_HOC l ON l.NamHocID = n.NamHocID
JOIN (
    SELECT '10-DB-MAU' AS MaLop, '2026-12-04' AS NgayHoc, 'LOCKED' AS TrangThai
    UNION ALL SELECT '10-DB-MAU', '2026-12-07', 'LOCKED'
    UNION ALL SELECT '11-DB-MAU', '2026-12-07', 'OPEN'
    UNION ALL SELECT '12-DB-MAU', '2026-12-07', 'PLANNED'
) AS m ON m.MaLop = l.MaLop
WHERE n.MaNamHoc = '2026-2027' AND m.NgayHoc BETWEEN n.TuNgay AND n.DenNgay
ON DUPLICATE KEY UPDATE BuoiDiemDanhID = BUOI_DIEM_DANH.BuoiDiemDanhID;

-- seed:statement
INSERT INTO CHI_TIET_DIEM_DANH (BuoiDiemDanhID, HocSinhID, LopHocID, XepLopID, TrangThai)
SELECT b.BuoiDiemDanhID, x.HocSinhID, b.LopHocID, x.XepLopID,
       CASE WHEN b.NgayHoc = '2026-12-07' AND h.MaHocSinh IN ('HS-2026-9002', 'HS-2025-9002')
            THEN 'E' ELSE 'P' END
FROM NAM_HOC n JOIN LOP_HOC l ON l.NamHocID = n.NamHocID
JOIN BUOI_DIEM_DANH b ON b.LopHocID = l.LopHocID
JOIN XEP_LOP x ON x.LopHocID = l.LopHocID
JOIN HOC_SINH h ON h.HocSinhID = x.HocSinhID
WHERE n.MaNamHoc = '2026-2027' AND b.Buoi = 'AM' AND x.TuNgay <= b.NgayHoc
  AND (x.DenNgay IS NULL OR x.DenNgay > b.NgayHoc)
  AND (
      (l.MaLop = '10-DB-MAU' AND b.NgayHoc IN ('2026-12-04', '2026-12-07')
       AND b.TrangThai = 'LOCKED' AND h.MaHocSinh IN ('HS-2026-9001', 'HS-2026-9002'))
      OR (l.MaLop = '11-DB-MAU' AND b.NgayHoc = '2026-12-07'
          AND b.TrangThai = 'OPEN' AND h.MaHocSinh IN ('HS-2025-9001', 'HS-2025-9002'))
  )
ON DUPLICATE KEY UPDATE BuoiDiemDanhID = CHI_TIET_DIEM_DANH.BuoiDiemDanhID;

-- seed:statement
-- Hai buổi mẫu để GVCN chọn phạm vi điểm danh.
INSERT INTO BUOI_DIEM_DANH (LopHocID, NgayHoc, Buoi, TrangThai)
SELECT l.LopHocID, n.TuNgay, m.Buoi, m.TrangThai
FROM NAM_HOC n JOIN LOP_HOC l ON l.NamHocID = n.NamHocID
CROSS JOIN (
    SELECT 'AM' AS Buoi, 'PLANNED' AS TrangThai
    UNION ALL SELECT 'PM', 'CANCELLED'
) AS m
WHERE n.MaNamHoc = '2029-2030' AND l.MaLop = '10-XL-MAU-1'
ON DUPLICATE KEY UPDATE BuoiDiemDanhID = BUOI_DIEM_DANH.BuoiDiemDanhID;

-- seed:statement
-- Lớp thực hành ghi/chốt điểm danh trong năm học chứa ngày triển khai.
INSERT INTO LOP_HOC (NamHocID, MaLop, TenLop, Khoi)
SELECT NamHocID, '10-DD-MAU', 'Lớp mẫu điểm danh', 10
FROM NAM_HOC WHERE MaNamHoc = '2026-2027'
ON DUPLICATE KEY UPDATE LopHocID = LOP_HOC.LopHocID;

-- seed:statement
INSERT INTO HOC_SINH (MaHocSinh, HoTen, NgaySinh, GioiTinh)
VALUES ('HS-2026-9101', 'Nguyễn Minh Anh', '2011-03-02', 'Nữ'),
       ('HS-2026-9102', 'Trần Gia Huy', '2011-07-21', 'Nam')
ON DUPLICATE KEY UPDATE HocSinhID = HOC_SINH.HocSinhID;

-- seed:statement
INSERT INTO XEP_LOP (HocSinhID, LopHocID, TuNgay, DenNgay)
SELECT h.HocSinhID, l.LopHocID, n.TuNgay, NULL
FROM NAM_HOC n JOIN LOP_HOC l ON l.NamHocID = n.NamHocID
JOIN HOC_SINH h ON h.MaHocSinh IN ('HS-2026-9101', 'HS-2026-9102')
WHERE n.MaNamHoc = '2026-2027' AND l.MaLop = '10-DD-MAU'
  AND NOT EXISTS (SELECT 1 FROM XEP_LOP x WHERE x.HocSinhID = h.HocSinhID)
  AND NOT EXISTS (
      SELECT 1 FROM BUOI_DIEM_DANH b WHERE b.LopHocID = l.LopHocID AND b.TrangThai = 'LOCKED'
  );

-- seed:statement
INSERT INTO PHAN_CONG_CHU_NHIEM (GiaoVienID, LopHocID, TuNgay, DenNgay)
SELECT g.GiaoVienID, l.LopHocID, n.TuNgay, NULL
FROM NAM_HOC n JOIN LOP_HOC l ON l.NamHocID = n.NamHocID
JOIN GIAO_VIEN g ON g.MaGiaoVien = 'GV-PC-MAU-01'
WHERE n.MaNamHoc = '2026-2027' AND l.MaLop = '10-DD-MAU'
  AND NOT EXISTS (SELECT 1 FROM PHAN_CONG_CHU_NHIEM p WHERE p.LopHocID = l.LopHocID);

-- seed:statement
-- Hồ sơ trống để thử cấp tài khoản, không đổi liên kết khi chạy lại.
INSERT INTO GIAO_VIEN (MaGiaoVien, HoTen)
VALUES ('GV-TK-MAU', 'Giáo viên mẫu cấp tài khoản')
ON DUPLICATE KEY UPDATE GiaoVienID = GIAO_VIEN.GiaoVienID;

-- seed:statement
-- Lưu các thay đổi sau khi nạp xong dữ liệu mẫu.
COMMIT;
