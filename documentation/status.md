# Trạng thái bàn giao V1.0

Phạm vi [F1–F8](README.md) đã triển khai cho quản trị viên (Admin) và giáo viên chủ nhiệm (GVCN). Quyền và thời gian phân công giới hạn dữ liệu GVCN được xem. Sao lưu và phục hồi thực hiện bằng công cụ MySQL.

## Nghiệm thu ngày 19/12/2026

Kết quả gồm 24 ca unit, 5 bộ tích hợp MySQL độc lập, 31 ca Chrome mô phỏng API hoặc chặn mạng và 3 ca Chrome nối Express, MySQL thật. Luồng Admin/GVCN và phục hồi 14 bảng đã đạt. Xem [ma trận và bằng chứng](testing/test-matrix.md) để biết phạm vi từng đợt.

Các đợt kiểm thử có phạm vi khác nhau. Chưa kiểm thử tải đồng thời hoặc cài đặt trên máy sạch. Xem [định hướng sau V1.0](roadmap.md) và [hướng dẫn vận hành](start.md).
