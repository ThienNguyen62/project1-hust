# Kiểm thử Version 1.0

[Seed Version 1.0, sao lưu, reset và tài khoản mẫu](seed.md)

| Mục tiêu | Cách thực hiện |
| --- | --- |
| Kiểm tra giao diện khởi động | [Chạy smoke test](../../tests/README.md) với Chrome, không cần MySQL |
| Kiểm tra nghiệp vụ thủ công | [Tra cứu chức năng](../note/README.md) rồi đọc ca thử của chức năng đó |
| Kiểm tra API và dữ liệu | [Bộ kiểm thử HTTP](../../backend/test/README.md) có ghi dữ liệu, chỉ chạy với MySQL thử riêng |

## F2.1 · Quản lý năm học

[Ma trận](test-matrix.md) · [Test Case](../features/F2.1-school-years/test-cases.md) · [Kết quả](../features/F2.1-school-years/test-results.md) · [Lệnh chạy](../../tests/README.md)

## Các ca hồi quy chính

| Thao tác trên môi trường thử | Kết quả mong đợi |
| --- | --- |
| [Điểm danh](../note/attendance.md) thiếu một học sinh rồi chốt | Buổi vẫn mở, báo học sinh còn thiếu |
| [Chuyển lớp](../note/students.md#enrollment) và xem ngày trước khi chuyển | Kết quả cũ vẫn thuộc lớp cũ |
| Xem [báo cáo](../note/management.md) sau khi Admin mở khóa buổi | Tỷ lệ tạm loại buổi vừa mở khóa |
| Kiểm tra [quyền GVCN](../note/accounts.md#permissions) | Chỉ xem được dữ liệu thuộc phạm vi được cấp |

## T1 · 17/12/2026

Playwright phát hiện một [smoke test](../../tests/e2e/smoke.spec.js). Chrome headless và headed đều đạt 1/1 khi tải trang chủ và kiểm tra tiêu đề chính. Không gọi backend hay ghi database. Các luồng nghiệp vụ Playwright trước đây chưa có file spec trong Git.

Ở mỗi đợt tiếp theo, ghi ngày, phiên bản, kịch bản, kết quả mong đợi và thực tế, số ca đạt/lỗi, nguồn dữ liệu (mô phỏng hoặc backend thử riêng) và phần chưa kiểm tra. Chỉ dẫn tới báo cáo đã loại thông tin nhạy cảm.
