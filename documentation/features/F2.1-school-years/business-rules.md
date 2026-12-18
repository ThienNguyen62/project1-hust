# F2.1 · Quy tắc nghiệp vụ

[Tổng quan](README.md) · [Hướng dẫn](user-guide.md) · [Thiết kế kỹ thuật](technical-design.md)

## Năm hiện hành

Admin quản lý niên khóa, lịch học kỳ và năm mặc định cho các màn hình phụ thuộc. Giao diện gồm thống kê, tra cứu, thêm, sửa, xóa, đặt hiện hành và quản lý học kỳ.

```mermaid
flowchart TD
  A[Đăng nhập hoặc tải năm] --> B{Năm hiện hành còn hợp lệ?}
  B -->|Có| C[Giữ nguyên]
  B -->|Không| D{Có năm đang diễn ra?}
  D -->|Có| E[Chọn năm có ngày đầu muộn nhất]
  D -->|Không| F[Bỏ cờ, giữ lịch sử]
  G[Admin chọn thủ công] --> H{Đang diễn ra?}
  H -->|Không| I[Từ chối]
  H -->|Có| J[Đặt hiện hành]
  E --> K[Ghi nhật ký nếu đổi rồi commit]
  F --> K
  J --> K
```

## Quy tắc chung

| Quy tắc | Quyết định nghiệp vụ và ngoại lệ |
|---|---|
| SY-BR-001 | Admin có phiên hợp lệ được quản lý. GVCN chỉ kích hoạt đồng bộ khi đăng nhập, không được quản lý năm. |
| SY-BR-002 | Năm thẻ thống kê gồm tổng số và bốn trạng thái. Tìm theo mã, lọc thời gian và hiện hành kết hợp. Sắp ngày bắt đầu rồi ID giảm dần, 10 dòng mỗi trang, STT liên tục. |
| SY-BR-003 | Mã duy nhất YYYY-YYYY, năm đầu 1000–9998 và năm sau tăng một. Ghi chú tùy chọn, tối đa 500 ký tự sau cắt khoảng trắng. |
| SY-BR-004 | Ngày hợp lệ thuộc hai năm tương ứng, bắt đầu trước kết thúc. Gợi ý 01/09 và 31/05 năm sau. |
| SY-BR-005 | Giao nhau kể cả ngày biên phải cảnh báo và xác nhận trước khi lưu. Bỏ qua chính bản ghi sửa. Kiểm tra lại danh sách giao nhau trong giao dịch. |
| SY-BR-006 | Khi thêm, mặc định chia hai kỳ liên tiếp gần bằng nhau. Có thể bỏ chọn. Khi sửa năm không tạo lại kỳ. |
| SY-BR-007 | Kỳ I và II nằm trong năm, không trùng số, kỳ I kết thúc trước kỳ II. Cho phép kỳ một ngày và khoảng trống. |
| SY-BR-008 | Xét trạng thái trước khi sửa theo ngày Việt Nam. Chỉ đổi năm bắt đầu nếu chưa diễn ra và chưa có lớp hoặc kỳ. Tên luôn tự sinh và bị khóa. Năm kết thúc chỉ sửa ghi chú. Mọi năm đều sửa được ghi chú. |
| SY-BR-009 | Chỉ xóa năm không hiện hành và không có lớp. Xóa kèm học kỳ trong giao dịch. Lớp chặn cả khi chưa xếp học sinh. |
| SY-BR-010 | Trạng thái tính theo ngày Việt Nam, tính cả hai đầu. Năm chưa bắt đầu có ngày khai giảng gần nhất là “Sắp diễn ra”. Các năm xa hơn là “Chưa diễn ra”. Xét toàn bộ danh sách trước khi lọc. Trong khoảng là “Đang diễn ra”, sau khoảng là “Đã kết thúc”. |
| SY-BR-011 | Chỉ chọn thủ công một năm đang diễn ra sau xác nhận. Không thay đổi nếu chọn lại cùng năm. |
| SY-BR-012 | Đồng bộ khi đăng nhập, tải danh sách hoặc thay đổi năm. Giữ lựa chọn hợp lệ, nếu cần chọn ngày bắt đầu mới nhất rồi ID lớn nhất. Không có ứng viên thì bỏ cờ. |
| SY-BR-013 | Ghi nhật ký cùng giao dịch khi thêm, sửa, xóa, đổi thủ công hoặc tự động. Tài khoản là người kích hoạt, AUTO_SET_CURRENT_YEAR nhận diện hệ thống. Không ghi lặp khi giữ nguyên. |
| SY-BR-014 | Chỉ sao chép khi tạo và Admin chọn rõ. Nguồn là năm liền trước theo mã, phải có lớp. Chỉ sao chép mã, tên và khối, tạo ID mới. |
| SY-BR-015 | Chuyển năm chỉ đổi cờ. Giữ liên kết năm → lớp → xếp lớp, chủ nhiệm, điểm danh. Xếp học sinh thủ công. Báo cáo và xuất vẫn theo năm được chọn và phạm vi quyền. |
| SY-BR-016 | Khóa bản ghi trước khi thay đổi. Lỗi xác thực, ràng buộc hoặc ghi nhật ký phải giữ nguyên dữ liệu. Báo lỗi và cho phép thử lại. |

## F2.1.1 · Chỉnh sửa

| Quy tắc | Kiểm tra khi sửa |
|---|---|
| SY-BR-017 | Năm chưa kết thúc được sửa ngày nếu chứa trọn các kỳ, mốc xếp lớp, phân công và mọi buổi điểm danh. Lớp trống không giới hạn ngày. Không điều chỉnh dữ liệu liên quan. |
| SY-BR-018 | Hiển thị lý do khóa và mốc xung đột. Tắt Lưu nếu dữ liệu sai hoặc giống bản gốc sau khi bỏ khoảng trắng đầu cuối của ghi chú. Tải lại trạng thái sau lưu. |

| Trạng thái gốc | Năm bắt đầu | Ngày đầu và cuối | Ghi chú |
|---|---|---|---|
| Chưa diễn ra hoặc sắp diễn ra, chưa có lớp và kỳ | Được đổi | Kiểm tra ngày | Được sửa |
| Chưa diễn ra hoặc sắp diễn ra có lớp hoặc kỳ, hoặc đang diễn ra | Khóa | Kiểm tra SY-BR-017 | Được sửa |
| Đã kết thúc | Khóa | Khóa | Được sửa |

Học kỳ và buổi điểm danh tính cả ngày cuối. Với xếp lớp và chủ nhiệm, ngày kết thúc là ngày đầu tiên hết hiệu lực. Ví dụ phân công đến trước 01/06 cho phép kết thúc năm vào 31/05. Nếu chưa ghi ngày kết thúc, phải giữ ngày bắt đầu trong năm. Không kéo dài xếp lớp mở đến ngày học sinh đã thuộc lớp khác.

Khi lưu, máy chủ khóa năm, kiểm tra lại phụ thuộc và đồng bộ hiện hành. Nhật ký UPDATE_YEAR ghi giá trị trước và sau, kể cả cờ hiện hành. Nếu đổi cờ, hệ thống ghi thêm AUTO_SET_CURRENT_YEAR trong cùng giao dịch.

## Ngoại lệ

- Trùng mã hoặc ngày sai khiến yêu cầu bị từ chối. Nếu danh sách năm giao nhau thay đổi, tải lại để xác nhận đúng các mã.
- Không có năm nguồn hoặc năm nguồn chưa có lớp thì yêu cầu sao chép thất bại. Năm mới và học kỳ trong giao dịch đó không được giữ lại.
- Nếu năm vừa sửa không còn là ứng viên, áp dụng SY-BR-012 ngay khi lưu. Hệ thống không tự dời học kỳ hay chuyển học sinh.
- Nếu hai yêu cầu tạo cùng mã đến đồng thời, chỉ một yêu cầu được lưu. Khi có lỗi, xem [hướng dẫn xử lý](user-guide.md).

## Luồng lưu và phụ thuộc

1. Nhập năm đầu, kiểm tra mã tự sinh và điều chỉnh ngày. Chọn học kỳ và sao chép nếu cần.
2. Kiểm tra cả trình duyệt và API. Khi có giao nhau, hủy để giữ bản nháp hoặc xác nhận để lưu.
3. Khóa và kiểm tra lại dữ liệu. Lưu năm, kỳ, lớp và nhật ký cùng giao dịch. Khi xóa, xác nhận cả số kỳ. Nếu có lớp, từ chối và giải thích.
4. Dashboard ưu tiên năm hiện hành. Nếu không có, vẫn tra cứu năm cụ thể trong danh sách lớp và báo cáo. Nhập Excel tạo hồ sơ học sinh hoặc giáo viên, không tự chuyển lớp hoặc gán lại lịch sử.

[Ma trận và kết quả xác minh ngày 18/12/2026](../../testing/test-matrix.md).

[Ca kiểm thử](test-cases.md)
