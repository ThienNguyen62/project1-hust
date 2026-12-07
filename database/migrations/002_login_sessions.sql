USE school_management;

CREATE TABLE PHIEN_DANG_NHAP (
    PhienID BIGINT NOT NULL AUTO_INCREMENT,
    TaiKhoanID INT NOT NULL,
    MaPhienBam BINARY(32) NOT NULL,
    TaoLuc DATETIME(3) NOT NULL,
    HetHanLuc DATETIME(3) NOT NULL,
    ThuHoiLuc DATETIME(3) NULL,
    PRIMARY KEY (PhienID),
    CONSTRAINT uq_phien_dang_nhap_ma_bam UNIQUE (MaPhienBam),
    CONSTRAINT fk_phien_dang_nhap_tai_khoan
        FOREIGN KEY (TaiKhoanID)
        REFERENCES TAI_KHOAN (TaiKhoanID)
        ON DELETE RESTRICT,
    CONSTRAINT chk_phien_dang_nhap_het_han
        CHECK (HetHanLuc > TaoLuc)
) ENGINE = InnoDB;