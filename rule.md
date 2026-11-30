# Quy tắc cổng local

- Frontend Vite chạy tại `http://localhost:5173`. Backend Express chạy tại `http://localhost:3000`. Đây là hai cổng cố định của Project I.
- Nếu một trong hai cổng thay đổi, đang bị chiếm hoặc trả phản hồi sai, kiểm tra tiến trình giữ cổng, cấu hình URL API và CORS. Khắc phục nguyên nhân, chạy lại trên hai cổng cố định và báo người dùng nguyên nhân cùng kết quả kiểm tra.
- `start.ps1` tái sử dụng tiến trình đã chạy nếu các kiểm tra đạt. Nếu kiểm tra thất bại, script báo cổng và lỗi phát hiện được để xử lý.
