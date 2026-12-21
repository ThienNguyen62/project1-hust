# Thiết kế chi tiết các gói

Mở [bản báo cáo](report.md) hoặc [test4.md](../../../test4.md) ở thư mục gốc để xem mục 4.3. Hai bản dùng cùng bộ ảnh SVG. [Bảng đối chiếu](source-mapping.md) liên kết tên thành phần với mã nguồn và các đường dẫn HTTP.

| Mục | Phạm vi | PlantUML | SVG | PNG |
|---|---|---|---|---|
| 4.3.1 Tổng quan kiến trúc hệ thống | UC01–UC11 | [Sửa](plantuml/4.3.1-overview.puml) | [Xem](svg/4.3.1-overview.svg) | [Tải](png/4.3.1-overview.png) |
| 4.3.2 Xác thực, tài khoản và phân quyền | UC01, UC02 | [Sửa](plantuml/4.3.2-auth-authorization.puml) | [Xem](svg/4.3.2-auth-authorization.svg) | [Tải](png/4.3.2-auth-authorization.png) |
| 4.3.3 Quản lý năm học, học kỳ và lớp học | UC03 | [Sửa](plantuml/4.3.3-school-management.puml) | [Xem](svg/4.3.3-school-management.svg) | [Tải](png/4.3.3-school-management.png) |
| 4.3.4 Quản lý học sinh và xếp lớp | UC04, UC05 | [Sửa](plantuml/4.3.4-students.puml) | [Xem](svg/4.3.4-students.svg) | [Tải](png/4.3.4-students.png) |
| 4.3.5 Quản lý giáo viên và phân công chủ nhiệm | UC06, UC07 | [Sửa](plantuml/4.3.5-teachers.puml) | [Xem](svg/4.3.5-teachers.svg) | [Tải](png/4.3.5-teachers.png) |
| 4.3.6 Quản lý điểm danh | UC08 | [Sửa](plantuml/4.3.6-attendance.puml) | [Xem](svg/4.3.6-attendance.svg) | [Tải](png/4.3.6-attendance.png) |
| 4.3.7 Theo dõi tổng quan, thống kê và báo cáo | UC09 | [Sửa](plantuml/4.3.7-reports.puml) | [Xem](svg/4.3.7-reports.svg) | [Tải](png/4.3.7-reports.png) |
| 4.3.8 Nhật ký thao tác và nhập dữ liệu | UC10, UC11 | [Sửa](plantuml/4.3.8-utilities.puml) | [Xem](svg/4.3.8-utilities.svg) | [Tải](png/4.3.8-utilities.png) |

## Đối chiếu hai phiên bản

- [Bản in thử 8 trang A4](preview.pdf) đặt mỗi hình trên một trang. Hình tổng quan rộng 18 cm, các hình nghiệp vụ rộng tối đa 16 cm và giới hạn cao 24,4 cm. Khi cần xem chi tiết, mở SVG để phóng to.
- [Bản trước khi chỉnh sửa](previous.zip) gồm các tệp nguồn, ảnh, bản thuyết minh và bảng đối chiếu cũ. Giải nén vào thư mục riêng để so sánh.
- Tham khảo cách trình bày của [báo cáo nhóm 11, mục 4.3](https://docs.google.com/document/d/1zHNkoy_w4fDUmQ2zY3An5ytcpPFAWS73/edit). Cấu trúc gói và quan hệ trong các hình ở đây được xác định từ dự án quản lý trường THPT.
- Hình mới dùng từng ô riêng cho các hàm, lớp và thành phần React. Đường liền biểu thị quan hệ khóa ngoại. Các liên kết `hidden` trong PlantUML chỉ điều chỉnh vị trí.

## Chỉnh sửa và render cục bộ

Cần Java, phông Arial và Arial Narrow và PlantUML. Bộ ảnh này dùng PlantUML 1.2025.4 với Graphviz 2.44.1 do PlantUML cung cấp trên Windows. Đặt tệp JAR ở thư mục tạm hoặc thay giá trị `$jar` bên dưới bằng đường dẫn cục bộ. Không cần cài gói npm. Chạy PowerShell từ thư mục chứa README này.

```powershell
$jar = Join-Path $env:TEMP 'project1-uml-1.2025.4.jar'
if (!(Test-Path -LiteralPath $jar)) { throw 'Kiểm tra đường dẫn PlantUML JAR' }
java -jar $jar -testdot
if ($LASTEXITCODE) { throw 'Kiểm tra Graphviz' }
java "-DPLANTUML_LIMIT_SIZE=8192" -jar $jar -charset UTF-8 -checkonly 'plantuml/*.puml'
if ($LASTEXITCODE) { throw 'Lỗi cú pháp PlantUML' }
foreach ($fmt in 'svg', 'png') {
    java "-DPLANTUML_LIMIT_SIZE=8192" "-Djava.awt.headless=true" -jar $jar -charset UTF-8 -failfast2 "-t$fmt" -o "../$fmt" 'plantuml/*.puml'
    if ($LASTEXITCODE) { throw "Không tạo được ảnh $fmt" }
}
```

PlantUML tính đường dẫn xuất tương đối từ thư mục tệp nguồn. Để render một hình, thay mẫu `plantuml/*.puml` bằng tên tệp trong cả hai lệnh kiểm tra và xuất. Sửa nhãn trong dấu nháy kép, giữ định danh sau `as` để bảo toàn các đường nối. Kiểm tra lại từng ảnh sau khi đổi tên hoặc thêm thành phần.

## Chèn hình vào báo cáo

Dùng SVG khi trình soạn thảo hỗ trợ ảnh vector. Với Google Docs, chèn PNG từ máy tính, giữ tỷ lệ gốc và giới hạn chiều cao theo phần còn trống trên trang A4. Đặt chú thích ngay dưới ảnh theo [report.md](report.md). Tệp PDF là bản xem trước tại thời điểm xuất, cần tạo lại khi thay ảnh. Khi sửa nội dung thuyết minh, cập nhật cả bản ở thư mục gốc. Hai bản khác nhau về đường dẫn tương đối đến ảnh.

## Phạm vi

Sơ đồ phản ánh mã nguồn hiện tại. Dự án truy cập MySQL bằng `mysql2/promise` và các truy vấn SQL. Không có Prisma Client hoặc mô hình Prisma trong phạm vi triển khai đã khảo sát. Các hình trình bày những phụ thuộc chính theo từng nhóm nghiệp vụ, lược bớt các import giao diện, kiểu dáng và hàm hỗ trợ không ảnh hưởng đến cấu trúc gói.
