# Dữ liệu phát triển Version 1.0

## Nạp và reset

Dùng MySQL 8 trên chính máy phát triển, 127.0.0.1 cổng 3306, database `school_management`, CLIENT_ORIGIN=http://localhost:5173. Cần schema đầy đủ. Trên Windows script dùng mysqldump trong thư mục mặc định MySQL Server 8.0. Dừng các thao tác ghi trước khi reset.

Từ thư mục gốc, chạy trong PowerShell

```powershell
Set-Location backend
npm.cmd run db:seed
```

Lệnh trên chỉ nạp khi chưa có tài khoản và dữ liệu nghiệp vụ. Với database đã có dữ liệu, chỉ dùng lệnh sau nếu muốn **xóa toàn bộ nghiệp vụ, nhật ký, tài khoản và phiên GVCN**, kể cả các bản ghi tự tạo.

```powershell
npm.cmd run db:seed -- --reset-dev
```

Script giữ Admin, phiên Admin, vai trò và quyền. Khi có dữ liệu, script yêu cầu Admin hoạt động, sao lưu vào `$HOME\ProjectI-local\school_management-<mốc thời gian>.sql`, kiểm tra dấu kết thúc, bảng và dữ liệu tài khoản trước khi xóa. Xóa bảng con trước, nạp bảng cha trước, kiểm tra số lượng rồi commit. Lỗi trước commit sẽ rollback. Không chạy seed.sql trực tiếp vì script truyền mật khẩu đã băm qua tham số. ID nội bộ và mật khẩu có thể thay đổi sau reset. Dùng mã nghiệp vụ để đối chiếu.

## Đăng nhập

Mở file `accounts-<mốc thời gian>.json` được in sau **Seed OK** trong cùng thư mục cá nhân. Giữ kín cả file này và bản sao SQL. Trường `teacher` là mật khẩu mẫu chung của gv001–gv018. Database trống mới tạo admin-demo với mật khẩu riêng ở trường `admin`. Khi reset, dùng Admin cũ.

- gv001–gv012 phụ trách A1–A4 lần lượt theo khối 10, 11, 12.
- gv013–gv017 đăng nhập được, chưa có lớp. gv018 bị khóa.
- Quyền áp dụng chung theo vai trò. Dùng gv013 để thử giới hạn phạm vi lớp. Thử tắt quyền theo vai trò sẽ tác động mọi GVCN.

## Dữ liệu và kết quả mong đợi

Ba năm 2025-2026, 2026-2027 (hiện hành), 2027-2028 có hai học kỳ mỗi năm từ 01/09 đến 15/01 và 16/01 đến 31/05. Hai năm ngoài năm hiện hành không có lớp.

| Khối | Sĩ số A1 đến A5 | Tổng | Năm sinh |
| --- | --- | --- | --- |
| 10 | 5, 7, 9, 6, 10 | 37 | 2011 |
| 11 | 8, 5, 10, 7, 6 | 36 | 2010 |
| 12 | 9, 6, 8, 10, 7 | 40 | 2009 |

Các lớp A5 chưa có GVCN. HS-2026-0001 đến HS-2026-0113 mang tên Nguyễn Văn A đến DI theo thứ tự mã. Schema bắt buộc định dạng này và không có trường phụ huynh hoặc điện thoại học sinh. GV001–GV018 mang tên Trần Văn A đến R.

Ngày 17/12/2026, kiểm tra 10A1 với gv001. Buổi sáng đã chốt có 3 có mặt, 1 phép và 1 không phép. Buổi chiều đã lưu, chưa chốt. Ngày 18/12 chưa điểm danh. Mở lịch sử buổi sáng để xem 5 lượt lưu và 1 lượt chốt.

Báo cáo toàn trường ngày 17/12 gồm 12 buổi chốt, 66 có mặt, 12 vắng phép, 12 vắng không phép (73,33%). Dashboard đếm 12 giáo viên chủ nhiệm, danh sách giáo viên có 18 hồ sơ. Không lưu sẵn báo cáo. Có 95 kết quả kể cả buổi mở và 107 dòng nhật ký.
