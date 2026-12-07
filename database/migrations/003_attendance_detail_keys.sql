USE school_management;

ALTER TABLE BUOI_DIEM_DANH
    ADD CONSTRAINT uq_buoi_diem_danh_id_lop
        UNIQUE (BuoiDiemDanhID, LopHocID);

ALTER TABLE XEP_LOP
    ADD CONSTRAINT uq_xep_lop_id_hoc_sinh_lop
        UNIQUE (XepLopID, HocSinhID, LopHocID);

ALTER TABLE CHI_TIET_DIEM_DANH
    ADD COLUMN HocSinhID INT NOT NULL AFTER BuoiDiemDanhID,
    ADD COLUMN LopHocID INT NOT NULL AFTER HocSinhID,
    DROP PRIMARY KEY,
    ADD PRIMARY KEY (BuoiDiemDanhID, HocSinhID),
    ADD CONSTRAINT fk_chi_tiet_diem_danh_buoi_lop
        FOREIGN KEY (BuoiDiemDanhID, LopHocID)
        REFERENCES BUOI_DIEM_DANH (BuoiDiemDanhID, LopHocID)
        ON DELETE RESTRICT,
    ADD CONSTRAINT fk_chi_tiet_diem_danh_xep_lop_hoc_sinh_lop
        FOREIGN KEY (XepLopID, HocSinhID, LopHocID)
        REFERENCES XEP_LOP (XepLopID, HocSinhID, LopHocID)
        ON DELETE RESTRICT;

ALTER TABLE CHI_TIET_DIEM_DANH
    DROP FOREIGN KEY fk_chi_tiet_diem_danh_buoi,
    DROP FOREIGN KEY fk_chi_tiet_diem_danh_xep_lop;