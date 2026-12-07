-- Chạy bằng tài khoản quản trị MySQL. Các năm dưới đây là năm nhập trường giả lập cho hồ sơ mẫu.
USE school_management;

UPDATE HOC_SINH
SET MaHocSinh = CASE MaHocSinh
    WHEN 'HS-MAU-01' THEN 'HS-2025-0001'
    WHEN 'HS-MAU-02' THEN 'HS-2025-0002'
    WHEN 'HS-MAU-03' THEN 'HS-2025-0003'
    WHEN 'HS-XL-MAU-01' THEN 'HS-2029-0001'
    WHEN 'HS-XL-MAU-02' THEN 'HS-2029-0002'
END
WHERE BINARY MaHocSinh IN ('HS-MAU-01', 'HS-MAU-02', 'HS-MAU-03', 'HS-XL-MAU-01', 'HS-XL-MAU-02');

-- MySQL sẽ từ chối thêm CHECK nếu còn hồ sơ khác dùng mã sai.
ALTER TABLE HOC_SINH
    ADD CONSTRAINT chk_hoc_sinh_ma_dinh_dang
    CHECK (
        CHAR_LENGTH(MaHocSinh) = 12
        AND REGEXP_LIKE(MaHocSinh, '^HS-[0-9]{4}-[0-9]{4}$', 'c')
        AND RIGHT(MaHocSinh, 4) <> '0000'
    );
