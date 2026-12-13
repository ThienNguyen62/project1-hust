# Làm việc với Git

## Tải dự án lần đầu

```powershell
git clone https://github.com/ThienNguyen62/project1-hust.git
Set-Location project1-hust
```

## Khi đã có repository

Mở terminal tại thư mục chứa README.md và start.ps1.

```powershell
git status -sb
git branch --show-current
git remote -v
git fetch origin
git diff --stat
```

Xem đúng nhánh và các thay đổi đang làm trước khi cập nhật. Với nhánh đã có upstream, dùng `git pull --ff-only` khi muốn lấy phiên bản mới. Chỉ dùng `git pull origin main` khi chủ đích là cập nhật từ main vào nhánh đang đứng.

Các lệnh `git init`, `git remote add origin` và `git branch -m main` dành cho trường hợp tự tạo repository hoặc đổi tên nhánh. Bản clone đã có thông tin origin.

[Trang chính](../../README.md) · [Tiến độ](../status.md)
