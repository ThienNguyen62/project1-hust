# F2.1 · Quản lý năm học

Admin quản lý niên khóa, lịch học kỳ và năm mặc định cho các màn hình phụ thuộc. Giao diện gồm thống kê, tra cứu, thêm, sửa, xóa, đặt hiện hành và quản lý học kỳ.

```mermaid
flowchart TD
  A[Đăng nhập hoặc tải năm] --> B{Năm hiện hành còn hợp lệ?}
  B -->|Có| C[Giữ nguyên]
  B -->|Không| D{Có năm đang diễn ra?}
  D -->|Có| E[Chọn năm gần nhất]
  D -->|Không| F[Bỏ cờ, giữ lịch sử]
  G[Admin chọn thủ công] --> H{Đang diễn ra?}
  H -->|Không| I[Từ chối]
  H -->|Có| J[Đặt hiện hành]
  E --> K[Ghi nhật ký nếu đổi rồi commit]
  F --> K
  J --> K
```

| Quy tắc | Quyết định nghiệp vụ và ngoại lệ |
|---|---|
| SY-BR-001 | Admin có phiên hợp lệ được quản lý. GVCN chỉ kích hoạt đồng bộ khi đăng nhập, không được quản lý năm. |
| SY-BR-002 | Bốn thẻ thống kê toàn bộ. Tìm theo mã, lọc thời gian và hiện hành kết hợp. Sắp ngày bắt đầu rồi ID giảm dần, 10 dòng mỗi trang, STT liên tục. |
| SY-BR-003 | Mã duy nhất YYYY-YYYY, năm đầu 1000–9998 và năm sau tăng một. Ghi chú tùy chọn, tối đa 500 ký tự sau cắt khoảng trắng. |
| SY-BR-004 | Ngày hợp lệ thuộc hai năm tương ứng, bắt đầu trước kết thúc. Gợi ý 01/09 và 31/05 năm sau. |
| SY-BR-005 | Giao nhau kể cả ngày biên phải cảnh báo và xác nhận trước khi lưu. Bỏ qua chính bản ghi sửa. Kiểm tra lại danh sách giao nhau trong giao dịch. |
| SY-BR-006 | Khi thêm, mặc định chia hai kỳ liên tiếp gần bằng nhau. Có thể bỏ chọn. Khi sửa năm không tạo lại kỳ. |
| SY-BR-007 | Kỳ I và II nằm trong năm, không trùng số, kỳ I kết thúc trước kỳ II. Cho phép kỳ một ngày và khoảng trống. |
| SY-BR-008 | Có lớp hoặc kỳ thì khóa ngày của năm. Vẫn sửa được ghi chú. Mã luôn khớp ngày. |
| SY-BR-009 | Chỉ xóa năm không hiện hành và không có lớp. Xóa kèm học kỳ trong giao dịch. Lớp chặn cả khi chưa xếp học sinh. |
| SY-BR-010 | Trạng thái tính theo ngày Việt Nam, tính cả hai đầu. Trước khoảng là sắp diễn ra, sau khoảng là đã kết thúc. |
| SY-BR-011 | Chỉ chọn thủ công một năm đang diễn ra sau xác nhận. Không thay đổi nếu chọn lại cùng năm. |
| SY-BR-012 | Đồng bộ khi đăng nhập, tải danh sách hoặc thay đổi năm. Giữ lựa chọn hợp lệ, nếu cần chọn ngày bắt đầu mới nhất rồi ID lớn nhất. Không có ứng viên thì bỏ cờ. |
| SY-BR-013 | Ghi nhật ký cùng giao dịch khi thêm, sửa, xóa, đổi thủ công hoặc tự động. Tài khoản là người kích hoạt, AUTO_SET_CURRENT_YEAR nhận diện hệ thống. Không ghi lặp khi giữ nguyên. |
| SY-BR-014 | Chỉ sao chép khi tạo và Admin chọn rõ. Nguồn là năm liền trước theo mã, phải có lớp. Chỉ sao chép mã, tên và khối, tạo ID mới. |
| SY-BR-015 | Chuyển năm chỉ đổi cờ. Giữ liên kết năm → lớp → xếp lớp, chủ nhiệm, điểm danh. Xếp học sinh thủ công. Báo cáo và xuất vẫn theo năm được chọn và phạm vi quyền. |
| SY-BR-016 | Khóa bản ghi trước khi thay đổi. Lỗi xác thực, ràng buộc hoặc ghi nhật ký phải giữ nguyên dữ liệu. Báo lỗi và cho phép thử lại. |

## Luồng lưu và phụ thuộc

1. Nhập năm đầu, kiểm tra mã tự sinh và điều chỉnh ngày. Chọn học kỳ và sao chép nếu cần.
2. Kiểm tra cả trình duyệt và API. Khi có giao nhau, hủy để giữ bản nháp hoặc xác nhận để lưu.
3. Khóa và kiểm tra lại dữ liệu. Lưu năm, kỳ, lớp và nhật ký cùng giao dịch. Khi xóa, xác nhận cả số kỳ. Nếu có lớp, từ chối và giải thích.
4. Dashboard ưu tiên năm hiện hành. Nếu không có, vẫn tra cứu năm cụ thể trong danh sách lớp và báo cáo. Nhập Excel không tự chuyển lớp hoặc gán lại lịch sử.

[Ca kiểm thử](../testing/test-cases/school-years.md)
