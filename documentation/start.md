# Khởi chạy dự án

[Trang chính](../README.md) · [Cài đặt lần đầu](development/local.md) · [Kiểm tra thủ công từng thành phần](development/manual-start.md)

Từ thư mục chứa [start.ps1](../start.ps1), chọn một cách chạy trong PowerShell.

| Lệnh | Tác dụng |
| --- | --- |
| `.\start.ps1` | Kiểm tra MySQL, chạy API và giao diện, mở trình duyệt |
| `.\start.ps1 -NoBrowser` | Chạy mà không mở trình duyệt |
| `.\start.ps1 -Seed` | Nạp dữ liệu mẫu trên database phát triển trước khi chạy |

## Kiểm tra khi gặp lỗi

1. Chạy `npm.cmd --prefix backend run db:check` để kiểm tra cấu hình MySQL.
2. Mở [API health](http://localhost:3000/api/health). Phản hồi thành công chỉ xác nhận HTTP server hoạt động.
3. Mở [giao diện](http://localhost:5173). Nếu không tải được, kiểm tra cổng bằng lệnh dưới đây.

```powershell
Get-NetTCPConnection -LocalPort 5173,3000 -State Listen
```

Giữ frontend ở **5173** và backend ở **3000**. Kiểm tra tiến trình theo OwningProcess trước khi quyết định dừng. Nhấn Ctrl+C trong terminal chạy launcher để dừng các server do launcher tạo.
