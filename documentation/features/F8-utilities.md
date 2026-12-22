# F8 · Tiện ích và quản trị dữ liệu

## Tiện ích Admin · /api/management

- Admin mở **Quản trị hệ thống → Nhật ký thao tác**. GET logs phân trang 10 dòng, tìm theo tài khoản, hành động hoặc đối tượng. Kiểm tra chi tiết trước và sau thao tác, hiển thị giờ Việt Nam.

- Admin mở **Tiện ích → Nhập Excel**. GET template/students hoặc template/teachers tải mẫu. POST import/:kind nhận application/octet-stream, kiểm tra lại khi save=1. ExcelJS đọc một trang, tối đa 2 MB và 500 dòng. Dùng quy tắc hồ sơ hiện có, từ chối công thức và trùng mã. Chỉ ghi HOC_SINH hoặc GIAO_VIEN và nhật ký trong cùng giao dịch khi toàn bộ hợp lệ. Thử một dòng sai ngày sinh, một mã trùng và một tệp hợp lệ. Kiểm tra lại danh sách sau khi nhập.

[Nhập tệp](../../backend/src/modules/excel/services/import.service.js) dùng lại kiểm tra hồ sơ F3 và F4.1. Bộ lọc xuất thuộc từng màn hình [lớp](F2.3-classrooms.md), [học sinh](F3-students.md), [phân công](F4.2-homeroom.md) và [chuyên cần](F6-reports.md).

## F8.3–F8.4 · Sao lưu và phục hồi MySQL 8

Admin cơ sở dữ liệu thực hiện từ PowerShell. Chọn thư mục riêng có quyền truy cập giới hạn, ngoài Git. Dùng tài khoản MySQL có quyền đọc khi sao lưu và quyền tạo schema khi phục hồi. Nhập mật khẩu ở lời nhắc. Tránh sửa cấu trúc bảng trong lúc sao lưu.

```powershell
$bin = 'C:\Program Files\MySQL\MySQL Server 8.0\bin'
$file = Join-Path $HOME ("school-" + (Get-Date -Format yyyyMMdd-HHmmss) + ".sql")
if (Test-Path -LiteralPath $file) { throw "Tệp đã tồn tại" }
& "$bin\mysqldump.exe" -u root -p --single-transaction --no-tablespaces --set-gtid-purged=OFF --no-create-db --skip-add-drop-table --result-file="$file" school_management
if ($LASTEXITCODE -ne 0 -or (Get-Item $file).Length -eq 0) { throw "Sao lưu lỗi" }
$hash = (Get-FileHash -Algorithm SHA256 -LiteralPath $file).Hash
$hash
```

Lưu mã SHA-256 riêng. Trước khi phục hồi, đối chiếu mã với tệp gốc, kiểm tra nguồn và nội dung SQL, chỉ dùng bản tin cậy. Bản sao có dữ liệu học sinh và mật khẩu băm nên cần lưu mã hóa. Thu hồi toàn bộ phiên trong bản phục hồi trước khi kết nối ứng dụng.

Lưu mã SHA-256 riêng cùng thời điểm và số lượng bản ghi đối chiếu. Khi phục hồi từ phiên PowerShell khác, gán lại `$bin`, `$file` và `$hash` từ thông tin đã lưu. Tạo database mới với tên chưa dùng. Dừng nếu lệnh tạo lỗi. Lệnh sau dùng đường dẫn tệp của lần sao lưu đã xác minh.

```powershell
if ((Get-FileHash -Algorithm SHA256 -LiteralPath $file).Hash -ne $hash) { throw "Sai mã SHA-256" }
$target = 'school_restore_' + (Get-Date -Format yyyyMMddHHmmss)
& "$bin\mysql.exe" -u root -p -e "CREATE DATABASE $target CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
if ($LASTEXITCODE -ne 0) { throw "Không tạo được database mới" }
$sqlPath = $file.Replace('\','/')
& "$bin\mysql.exe" -u root -p --default-character-set=utf8mb4 $target -e "source $sqlPath"
if ($LASTEXITCODE -ne 0) { throw "Phục hồi lỗi, không sử dụng bản này" }
& "$bin\mysql.exe" -u root -p $target -e "UPDATE PHIEN_DANG_NHAP SET ThuHoiLuc=UTC_TIMESTAMP(3) WHERE ThuHoiLuc IS NULL; SHOW TABLES; SELECT COUNT(*) FROM HOC_SINH; SELECT COUNT(*) FROM CHI_TIET_DIEM_DANH; SELECT COUNT(*) FROM PHIEN_DANG_NHAP WHERE ThuHoiLuc IS NULL;"
```

Nếu thu hồi phiên hoặc đối chiếu thất bại, giữ nguyên cấu hình đang dùng và kiểm tra lại bản sao. So sánh số bảng, số hồ sơ, lịch sử và báo cáo mẫu với dữ liệu tại thời điểm sao lưu. Số phiên chưa thu hồi phải bằng 0. Kiểm tra đăng nhập trên môi trường thử. Chỉ sau nghiệm thu mới cấp quyền ứng dụng cho database mới và đổi DB_NAME khi bảo trì. Giữ database cũ để quay lại nếu cần. Không phục hồi trực tiếp đè lên database đang chạy.
