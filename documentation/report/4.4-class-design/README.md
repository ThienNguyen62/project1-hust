# Sinh lại mục 4.4 và 4.5

Từ thư mục gốc của dự án, dùng Node.js 24, Java và PlantUML 1.2025.4 cục bộ. Nếu tệp JAR đã nằm tại `$env:TEMP\project1-uml-1.2025.4.jar`, có thể bỏ qua dòng đầu. Nếu dùng vị trí khác, thay đường dẫn mẫu bằng đường dẫn trên máy.

```powershell
$env:PLANTUML_JAR = 'C:\Tools\plantuml.jar'
node --expose-internals documentation/report/4.4-class-design/generate.cjs
```

Tùy chọn `--only45` chỉ xuất mục 4.5. Script dùng Acorn để đọc cú pháp JavaScript, có thể dùng bản đi kèm Node.js 24 qua `--expose-internals`. Script không khởi động ứng dụng hoặc kết nối MySQL.

Mỗi lần chạy sẽ ghi lại báo cáo, bảng đối chiếu, mã PlantUML và ảnh cùng tên của các mục được chọn. Hãy sửa nội dung lâu dài trong `generate.cjs`. Khi thêm hoặc đổi tên thành phần, rà soát phần mô tả CRC, ánh xạ đối tượng được truyền vào constructor và danh sách thành phần của từng hình. Kiểm tra riêng các tệp cũ sau khi đổi tên vì script không tự xóa chúng.

Script kiểm tra cú pháp bằng PlantUML, đối chiếu nhãn SVG và kiểm tra chữ ký tệp PNG. Sau khi thay đổi phương thức hoặc quan hệ, xem lại bố cục qua [mục 4.4](report.md) và [mục 4.5](../4.5-class-diagram/report.md). Dùng SVG khi cần phóng to và PNG khi chèn vào Google Docs.
