# Kiểm thử tự động V1.0

[Đặc tả ca kiểm thử](../documentation/testing/README.md) · [Kết quả nghiệm thu](../documentation/testing/test-matrix.md)

## Chạy lần đầu

Dùng Node.js và npm của dự án (đã thử với Node 24), cùng Google Chrome. Từ thư mục gốc trong PowerShell, chạy lần lượt

```powershell
npm.cmd --prefix backend ci
npm.cmd --prefix frontend ci
Set-Location tests
npm.cmd ci
npm.cmd run e2e:list
npm.cmd run e2e
```

Có thể bỏ qua bước cài đặt của từng module đã có đủ phụ thuộc theo lockfile. Playwright tự chạy Vite tại `http://localhost:5173` và dùng lại máy chủ cục bộ đang chạy ngoài CI. Kiểm tra đúng dự án nếu cổng này đang bận. Không cần chạy backend cho smoke test.

- `npm.cmd run e2e:headed` mở cửa sổ trình duyệt.
- `npm.cmd run report` mở báo cáo HTML lần chạy gần nhất. Nhấn Ctrl+C để dừng.
- `npm.cmd run e2e -- e2e/smoke.spec.js` chạy riêng một file.
- Nếu máy thiếu Chrome, chạy `npx.cmd playwright install chromium` rồi đặt `$env:E2E_CHANNEL='chromium'` trong phiên PowerShell.
- Để dùng frontend thử nghiệm đã chạy riêng, đặt `$env:E2E_BASE_URL='http://localhost:5173'`. Khi biến này có giá trị, Playwright bỏ qua bước khởi động Vite. Xóa biến bằng `Remove-Item Env:E2E_BASE_URL` để trở về mặc định.

## Hồi quy nghiệp vụ

Từ thư mục gốc với Node 24, Chrome, MySQL Server 8.0 và các phụ thuộc đã cài, chạy từng nhóm sau.

```powershell
node --test --test-isolation=none tests/unit/*.test.js
node --test --test-concurrency=1 tests/integration/*.test.js
npm.cmd --prefix tests run e2e -- --reporter=dot --workers=2
```

Để chạy riêng [10 ca liên chức năng](integration/workflows.test.js), dùng `node --test tests/integration/workflows.test.js`. Mỗi bộ tích hợp dùng MySQL tạm qua [isolated](helpers/isolated-mysql.js). Giữ cách ly tiến trình giữa các file tích hợp. Các ca trong workflows chạy tuần tự trên cùng dữ liệu thử, không lọc riêng từng ca con. Chrome dùng API mô phỏng hoặc chặn mạng ở ca khởi động.

## Cấu trúc bộ kiểm thử

| Thư mục | Phạm vi và tên file |
| --- | --- |
| unit/ | Hàm hoặc quy tắc độc lập, `*.test.js` |
| integration/ | Tương tác giữa các tầng, `*.test.js` |
| e2e/ | Luồng trên trình duyệt, `<feature>.spec.js` |
| acceptance/ | Chrome kết nối Express và MySQL thử nghiệm |
| fixtures/ | Dữ liệu mẫu đã loại thông tin cá nhân |
| helpers/ | Hàm dùng chung cho nhiều bài thử |

## F2.1 · Năm học

Chạy từ gốc dự án sau khi cài phụ thuộc của backend, frontend và tests bằng lockfile. Dùng Node 24, Chrome và MySQL Server 8.0 ở thư mục mặc định trên Windows.

```powershell
node --test tests/unit/school-years.test.js
node --test tests/integration/school-years.test.js
npm.cmd --prefix tests run e2e -- --workers=1
```

Node test runner chạy logic ngày và HTTP. Integration tạo instance MySQL tạm chỉ nghe loopback, cổng ngẫu nhiên 34000–35999. Helper kiểm tra thư mục dữ liệu và cổng trước khi nạp schema, ghi dữ liệu và đóng instance. Không cần chạy seed. Lỗi `test rollback` được gây ra có chủ đích để kiểm tra giao dịch. Playwright dùng API mô phỏng.

[Kết quả F2.1](../documentation/testing/F2.1-school-years.md). [Bộ HTTP cũ](../backend/test/README.md) nằm riêng và có thao tác ghi MySQL.

Khi sửa lỗi, viết ca tái hiện trước. Khi thêm chức năng, xác định đầu vào, quyền và kết quả mong đợi. Chọn tầng phù hợp, dùng dữ liệu độc lập và ưu tiên locator theo vai trò hoặc nhãn. Chạy riêng ca mới, chạy hồi quy, sau đó ghi môi trường và giới hạn trong [tài liệu kiểm thử](../documentation/testing/README.md).

## Bảo vệ dữ liệu

Smoke test chỉ tải frontend, chặn API và yêu cầu HTTP ngoài nguồn. Với API mô phỏng, dùng Playwright route trả dữ liệu mẫu và chặn các API chưa khai báo. Không suy ra backend đã đúng từ kết quả này. Khi kiểm thử backend thật, chỉ chạy ca ghi sau khi xác nhận môi trường và database thử riêng có thể khôi phục. F2.1 tự tạo database thử dùng một lần.

Dùng biến môi trường cho thông tin riêng. Nếu cần lưu phiên, đặt trong `tests/.auth/`. Không commit phiên đăng nhập, báo cáo, trace hay dữ liệu thật.

## Nghiệm thu quyền báo cáo trên Chrome thật

Từ gốc dự án, cài phụ thuộc theo lockfile (bao gồm `npm.cmd --prefix tests ci` nếu chưa cài). Dùng Node 24, Chrome và MySQL 8 trên Windows. Mở Vite của dự án trên `http://localhost:5173` với `VITE_API_URL=http://localhost:3000`. Trong terminal thứ hai chạy

```powershell
node --test tests/acceptance/report-access.test.js
```

[Ba ca nghiệp vụ](acceptance/report-access.test.js) dùng Chrome riêng chuyển kết nối localhost:3000 tới Express tạm, kiểm tra cổng thực trước khi gửi tài khoản thử. MySQL tạm chạy qua isolated. Không cần nạp seed. Xem [ma trận](../documentation/testing/test-matrix.md) để đối chiếu kết quả. Node còn đếm một ca cha bao ngoài ba ca con.
