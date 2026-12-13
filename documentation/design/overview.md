# Tổng quan kỹ thuật

## Công nghệ và kiến trúc

| Thành phần | Công nghệ |
| --- | --- |
| Frontend | React và React DOM 19.3.1, Vite 8.3.8, React plugin 6.3.0 |
| Backend | Node.js, Express 5.3.0, CORS 2.8.6, dotenv 18.0.10 |
| Cơ sở dữ liệu | MySQL 8.0.16 trở lên, InnoDB, `utf8mb4`, driver `mysql2` 3.24.6 |
| Kiểm tra và khởi chạy | Oxlint 1.93.0, npm, PowerShell |

REST API dùng JSON cho dữ liệu thông thường và ExcelJS cho tệp .xlsx. Xem phiên bản đang dùng trong [backend](../../backend/package-lock.json) và [frontend](../../frontend/package-lock.json).

```mermaid
flowchart LR
    UI["React · Dashboard và hộp thoại"] -->|"Fetch API · JSON"| Route["Express · Route"]
    Route --> Controller["Controller · HTTP"]
    Controller --> Service["Service · Kiểm tra nghiệp vụ"]
    Service --> Repository["Repository · Truy vấn và giao dịch"]
    Repository -->|"mysql2 connection pool"| DB[("MySQL")]
```

Frontend chọn trang theo pathname và điều hướng trong Dashboard theo URL hash. Lớp gọi API nằm riêng với component hiển thị. Backend kiểm tra dữ liệu đầu vào trước khi lưu, dùng truy vấn có tham số và dùng giao dịch cho thao tác ghi năm học cùng học kỳ.

[Trang chính](../../README.md)
