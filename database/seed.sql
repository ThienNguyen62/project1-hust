-- Version 1.0. Run through backend/npm run db:seed (password hashes bound by runner).
INSERT INTO NAM_HOC (MaNamHoc, TuNgay, DenNgay, HienHanh) VALUES
('2025-2026','2025-09-01','2026-05-31',0),
('2026-2027','2026-09-01','2027-05-31',1),
('2027-2028','2027-09-01','2028-05-31',0);
-- seed:statement
INSERT INTO HOC_KY (NamHocID, SoHocKy, TuNgay, DenNgay)
SELECT NamHocID,1,TuNgay,CONCAT(YEAR(DenNgay),'-01-15') FROM NAM_HOC
UNION ALL SELECT NamHocID,2,CONCAT(YEAR(DenNgay),'-01-16'),DenNgay FROM NAM_HOC;
-- seed:statement
SET @classes = '[["10A1",5,1],["10A2",7,2],["10A3",9,3],["10A4",6,4],["10A5",10,null],
["11A1",8,5],["11A2",5,6],["11A3",10,7],["11A4",7,8],["11A5",6,null],
["12A1",9,9],["12A2",6,10],["12A3",8,11],["12A4",10,12],["12A5",7,null]]';
-- seed:statement
INSERT INTO LOP_HOC (NamHocID, MaLop, TenLop, Khoi)
WITH sample_classes AS (SELECT * FROM JSON_TABLE(@classes, '$[*]' COLUMNS(code CHAR(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci PATH '$[0]', size INT PATH '$[1]', teacher INT PATH '$[2]')) AS c)
SELECT NamHocID,code,code,LEFT(code,2) FROM NAM_HOC CROSS JOIN sample_classes WHERE HienHanh ORDER BY code;
-- seed:statement
INSERT INTO HOC_SINH (MaHocSinh, HoTen, NgaySinh, GioiTinh, DiaChi)
WITH RECURSIVE sample_classes AS (SELECT * FROM JSON_TABLE(@classes, '$[*]' COLUMNS(code CHAR(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci PATH '$[0]', size INT PATH '$[1]', teacher INT PATH '$[2]')) AS c),
seq(n) AS (SELECT 1 UNION ALL SELECT n+1 FROM seq WHERE n<10),
roster AS (SELECT ROW_NUMBER() OVER (ORDER BY code,n) i, LEFT(code,2) grade
           FROM sample_classes JOIN seq ON n<=size)
SELECT CONCAT('HS-2026-',LPAD(i,4,'0')),
       CONCAT('Nguyễn Văn ', IF(i<=26,'',CHAR(64+FLOOR((i-1)/26))),CHAR(65+MOD(i-1,26))),
       MAKEDATE(2026-grade-5,1+MOD(i*17,365)), 'Nam', CONCAT('Số ',i,', đường Mẫu, Hà Nội')
FROM roster ORDER BY i;
-- seed:statement
INSERT INTO XEP_LOP (HocSinhID,LopHocID,TuNgay)
WITH sample_classes AS (SELECT * FROM JSON_TABLE(@classes, '$[*]' COLUMNS(code CHAR(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci PATH '$[0]', size INT PATH '$[1]', teacher INT PATH '$[2]')) AS c),
blocks AS (SELECT code,size,SUM(size) OVER (ORDER BY code) last_no FROM sample_classes)
SELECT h.HocSinhID,l.LopHocID,'2026-09-01' FROM blocks b JOIN LOP_HOC l ON l.MaLop=b.code
JOIN HOC_SINH h ON CAST(RIGHT(h.MaHocSinh,4) AS UNSIGNED) BETWEEN last_no-size+1 AND last_no;
-- seed:statement
INSERT INTO TAI_KHOAN (MaVaiTro,TenDangNhap,MatKhauBam,TrangThai) VALUES ?;
-- seed:statement
INSERT INTO GIAO_VIEN (TaiKhoanID,MaGiaoVien,HoTen,Email,SoDienThoai)
SELECT TaiKhoanID,UPPER(TenDangNhap),CONCAT('Trần Văn ',CHAR(64+CAST(RIGHT(TenDangNhap,3) AS UNSIGNED))),
       CONCAT(TenDangNhap,'@example.test'),CONCAT('0900000',RIGHT(TenDangNhap,3))
FROM TAI_KHOAN WHERE MaVaiTro='GVCN' ORDER BY TenDangNhap;
-- seed:statement
INSERT INTO PHAN_CONG_CHU_NHIEM (GiaoVienID,LopHocID,TuNgay)
WITH sample_classes AS (SELECT * FROM JSON_TABLE(@classes, '$[*]' COLUMNS(code CHAR(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci PATH '$[0]', size INT PATH '$[1]', teacher INT PATH '$[2]')) AS c)
SELECT g.GiaoVienID,l.LopHocID,'2026-09-01' FROM sample_classes s
JOIN LOP_HOC l ON l.MaLop=s.code JOIN GIAO_VIEN g ON g.MaGiaoVien=CONCAT('GV',LPAD(s.teacher,3,'0'));
-- seed:statement
INSERT INTO BUOI_DIEM_DANH (LopHocID,NgayHoc,Buoi,TrangThai)
SELECT LopHocID,'2026-12-17','AM','LOCKED' FROM PHAN_CONG_CHU_NHIEM
UNION ALL SELECT LopHocID,'2026-12-17','PM','OPEN' FROM LOP_HOC WHERE MaLop='10A1';
-- seed:statement
INSERT INTO CHI_TIET_DIEM_DANH (BuoiDiemDanhID,HocSinhID,LopHocID,XepLopID,TrangThai)
WITH roster AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY LopHocID ORDER BY HocSinhID) rn FROM XEP_LOP)
SELECT b.BuoiDiemDanhID,x.HocSinhID,x.LopHocID,x.XepLopID,
       CASE rn WHEN 1 THEN 'E' WHEN 2 THEN 'U' ELSE 'P' END
FROM roster x JOIN BUOI_DIEM_DANH b USING (LopHocID);
-- seed:statement
INSERT INTO NHAT_KY_THAO_TAC (TaiKhoanID,ThoiDiem,HanhDong,LoaiDoiTuong,KhoaDoiTuong,DuLieuTruoc,DuLieuSau)
SELECT g.TaiKhoanID,IF(b.Buoi='AM','2026-12-17 01:00:00','2026-12-17 06:30:00'),
 'ATTENDANCE_SAVE','BUOI_DIEM_DANH',b.BuoiDiemDanhID,
 JSON_OBJECT('studentId',h.HocSinhID,'code',h.MaHocSinh,'name',h.HoTen,'status',NULL,'note',NULL),
 JSON_OBJECT('studentId',h.HocSinhID,'code',h.MaHocSinh,'name',h.HoTen,'status',d.TrangThai,'note',NULL)
FROM CHI_TIET_DIEM_DANH d JOIN BUOI_DIEM_DANH b USING (BuoiDiemDanhID,LopHocID)
JOIN HOC_SINH h USING (HocSinhID) JOIN PHAN_CONG_CHU_NHIEM p USING (LopHocID) JOIN GIAO_VIEN g USING (GiaoVienID)
UNION ALL SELECT g.TaiKhoanID,'2026-12-17 01:05:00','ATTENDANCE_LOCK','BUOI_DIEM_DANH',b.BuoiDiemDanhID,
 JSON_OBJECT('status','OPEN'),JSON_OBJECT('status','LOCKED')
FROM BUOI_DIEM_DANH b JOIN PHAN_CONG_CHU_NHIEM p USING (LopHocID) JOIN GIAO_VIEN g USING (GiaoVienID)
WHERE b.TrangThai='LOCKED';
