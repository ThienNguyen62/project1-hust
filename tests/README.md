# Kiểm thử tự động Version 1.0

## Chạy lần đầu

Dùng Node.js và npm của dự án (đã thử với Node 24), cùng Google Chrome. Từ thư mục gốc trong PowerShell, chạy lần lượt

```powershell
npm.cmd --prefix frontend ci
cd tests
npm.cmd ci
npm.cmd run e2e:list
npm.cmd run e2e
```

Nếu frontend đã cài đủ theo lockfile, bỏ qua dòng đầu. Playwright tự chạy Vite tại `http://localhost:5173` và dùng lại máy chủ cục bộ đang chạy ngoài CI. Kiểm tra đúng dự án nếu cổng này đang bận. Không cần chạy backend cho smoke test.

- `npm.cmd run e2e:headed` mở cửa sổ trình duyệt.
- `npm.cmd run report` mở báo cáo HTML lần chạy gần nhất. Nhấn Ctrl+C để dừng.
- `npm.cmd run e2e -- e2e/smoke.spec.js` chạy riêng một file.
- Nếu máy thiếu Chrome, chạy `npx.cmd playwright install chromium` rồi đặt `$env:E2E_CHANNEL='chromium'` trong phiên PowerShell.
- Để dùng frontend thử nghiệm đã chạy riêng, đặt `$env:E2E_BASE_URL='http://localhost:5173'`. Khi biến này có giá trị, Playwright bỏ qua bước khởi động Vite. Xóa biến bằng `Remove-Item Env:E2E_BASE_URL` để trở về mặc định.

## Bổ sung kiểm thử

| Thư mục | Phạm vi và tên file |
| --- | --- |
| unit/ | Hàm hoặc quy tắc độc lập, `<module>.unit.test.js` |
| integration/ | Tương tác giữa các tầng, `<module>.integration.test.js` |
| e2e/ | Luồng trên trình duyệt, `<feature>.spec.js` |
| fixtures/ | Dữ liệu mẫu đã loại thông tin cá nhân |
| helpers/ | Hàm dùng chung cho nhiều bài thử |

T1 chỉ chạy E2E. Chưa chọn runner cho Unit và Integration. [Bộ HTTP cũ](../backend/test/README.md) nằm riêng và có thao tác ghi MySQL.

Khi sửa lỗi, viết ca tái hiện trước. Khi thêm chức năng, xác định đầu vào, quyền và kết quả mong đợi. Chọn tầng phù hợp, dùng dữ liệu độc lập và ưu tiên locator theo vai trò hoặc nhãn. Chạy riêng ca mới, chạy hồi quy, sau đó ghi môi trường và giới hạn trong [tài liệu kiểm thử](../documentation/testing/README.md).

## Bảo vệ dữ liệu

Smoke test chỉ tải frontend, chặn API và yêu cầu HTTP ngoài nguồn. Với API mô phỏng, dùng Playwright route trả dữ liệu mẫu và chặn các API chưa khai báo. Không suy ra backend đã đúng từ kết quả này. Khi kiểm thử backend thật, chỉ chạy ca ghi sau khi xác nhận môi trường và database thử riêng có thể khôi phục. T1 chưa thiết lập database thử.

Dùng biến môi trường cho thông tin riêng. Nếu cần lưu phiên, đặt trong `tests/.auth/`. Không commit phiên đăng nhập, báo cáo, trace hay dữ liệu thật.
