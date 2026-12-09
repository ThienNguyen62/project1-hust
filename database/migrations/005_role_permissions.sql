CREATE TABLE IF NOT EXISTS VAI_TRO_QUYEN (
    MaVaiTro VARCHAR(12) NOT NULL,
    MaQuyen VARCHAR(40) NOT NULL,
    Bat BOOLEAN NOT NULL DEFAULT TRUE,
    PRIMARY KEY (MaVaiTro, MaQuyen),
    CONSTRAINT fk_vai_tro_quyen_vai_tro FOREIGN KEY (MaVaiTro)
        REFERENCES VAI_TRO (MaVaiTro) ON DELETE RESTRICT,
    CONSTRAINT chk_vai_tro_quyen_bat CHECK (Bat IN (0, 1))
) ENGINE = InnoDB;

-- migration:statement
INSERT INTO VAI_TRO_QUYEN (MaVaiTro, MaQuyen, Bat) VALUES
    ('GVCN', 'students.read', 1),
    ('GVCN', 'attendance.read', 1),
    ('GVCN', 'attendance.write', 1),
    ('GVCN', 'attendance.lock', 1),
    ('GVCN', 'attendance.history', 1)
ON DUPLICATE KEY UPDATE Bat = VAI_TRO_QUYEN.Bat;
