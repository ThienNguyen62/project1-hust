# Thêm dữ liệu mẫu cho một năm học

[seed.sql](../seed.sql) tạo dữ liệu ban đầu. Thư mục này chứa các file SQL bổ sung theo năm. Backend dùng [mysql2/promise](../../backend/src/config/database.js) để chạy SQL trên MySQL. [Chương trình nạp mẫu](../../backend/src/scripts/seed-database.js) chọn file theo tham số, không tự quét thư mục.

## 1. Chuẩn bị dữ liệu nền

Với cơ sở dữ liệu thử mới, làm theo [hướng dẫn khởi tạo](../README.md) rồi chạy `.\start.ps1 -Seed` từ thư mục gốc. Ví dụ dưới đây dùng năm 2027–2028 vì dữ liệu nền đã có năm học này, hai học kỳ và các giáo viên GV001 đến GV015.

Trong MySQL Workbench, chọn cơ sở dữ liệu và kiểm tra năm học trước khi thêm lớp.

```sql
USE school_management;
SELECT n.NamHocID, n.TuNgay, n.DenNgay, COUNT(l.LopHocID) AS SoLop
FROM NAM_HOC n LEFT JOIN LOP_HOC l USING (NamHocID)
WHERE n.MaNamHoc = '2027-2028'
GROUP BY n.NamHocID, n.TuNgay, n.DenNgay;
```

Nếu truy vấn không trả về dòng nào, tạo năm học và học kỳ trên website trước. Nếu `SoLop` lớn hơn 0, dừng lại để kiểm tra dữ liệu đã có. File mẫu giả định năm đó chưa có lớp.

## 2. Tạo file SQL

Sao chép [2025-2026.sql](2025-2026.sql) thành `2027-2028.sql` trong cùng thư mục. Chỉ sửa bản sao.

| Tìm trong file | Thay bằng | Mục đích |
| --- | --- | --- |
| `2025-2026` | `2027-2028` | Chọn đúng năm học trong mọi truy vấn |
| `HS-2025-` | `HS-2027-` | Đồng bộ mã học sinh khi tạo hồ sơ và khi xếp lớp bằng `REGEXP` |
| `2025-10-15` và `2026-03-16` | `2027-10-15` và `2028-03-16` | Đặt ngày điểm danh trong hai học kỳ |
| `MAKEDATE(2020-Khoi, ...)` | `MAKEDATE(2022-Khoi, ...)` | Dịch năm sinh mẫu thêm hai năm để giữ cùng độ tuổi |
| `--year-2025` ở dòng đầu | `--year-2027` | Cập nhật chú thích sau khi thêm tùy chọn ở bước 3 |

Giữ thứ tự tạo lớp → học sinh → xếp lớp → phân công chủ nhiệm → buổi điểm danh → chi tiết điểm danh. Giữ nguyên từng dòng `-- seed:statement` để chương trình tách câu lệnh. Mẫu này tạo học sinh mới cho mỗi năm. Nếu muốn mô phỏng học sinh lên lớp, dùng lại `HocSinhID` và thêm lịch sử `XEP_LOP` cho năm mới.

## 3. Cho phép npm nạp file mới

Mở [seed-database.js](../../backend/src/scripts/seed-database.js#L48). Thay đoạn từ `if (process.argv.includes('--year-2025'))` đến hết dòng `assert(year, ...)` bằng đoạn dưới. Phần tiếp theo bắt đầu bằng điều kiện kiểm tra lớp đã tồn tại.

```js
const supplements = {
  '--year-2025': ['2025-2026', '2025-09-01', '2026-05-31'],
  '--year-2027': ['2027-2028', '2027-09-01', '2028-05-31'],
};
const yearFlags = process.argv.slice(2).filter(arg => arg.startsWith('--year-'));
assert(yearFlags.length <= 1, 'Choose one school year');
const [flag] = yearFlags;
if (flag) {
  assert(Object.hasOwn(supplements, flag), 'Unknown school year');
  assert(!reset, 'Cannot combine year supplement with reset');
  const [code, start, end] = supplements[flag];
  const sql = await readFile(new URL(`../../../database/seeds/${code}.sql`, import.meta.url), 'utf8');
  await db.beginTransaction();
  const [years] = await db.execute(
    'SELECT NamHocID FROM NAM_HOC WHERE MaNamHoc=? AND TuNgay=? AND DenNgay=? FOR UPDATE',
    [code, start, end]
  );
  const [year] = years;
  assert(year, `Kiểm tra lại ngày bắt đầu và kết thúc năm học ${code}`);
```

Trong hai dòng `console.log` của nhánh bổ sung, thay tên năm cố định bằng biến `code`. Giữ bước bỏ qua nếu năm đã có lớp và bước kiểm tra `counts`. Nếu thay đổi sĩ số hoặc số buổi, cập nhật số lượng kỳ vọng theo từng câu lệnh. Những năm tiếp theo dùng cùng mẫu chỉ cần thêm file SQL và một dòng trong `supplements`.

## 4. Nạp và kiểm tra

Sau khi hoàn thành bước 3, chạy từ thư mục gốc trên máy phát triển:

```powershell
npm.cmd --prefix backend run db:seed -- --year-2027
```

Kết quả mong đợi theo thứ tự sáu câu `INSERT` là 15 lớp, 75 hồ sơ học sinh, 75 lượt xếp lớp, 15 phân công chủ nhiệm, 30 buổi điểm danh và 150 chi tiết điểm danh. Chạy lại truy vấn ở bước 1 để kiểm tra `SoLop = 15`. Chạy lại lệnh npm lần thứ hai để kiểm tra chương trình bỏ qua năm đã có lớp.
