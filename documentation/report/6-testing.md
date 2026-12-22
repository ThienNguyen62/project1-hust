# Chương 6 – Kiểm thử

## 6.1 Mục tiêu và phạm vi

Hoạt động kiểm thử nhằm đánh giá mức độ đáp ứng yêu cầu nghiệp vụ của website quản lý trường THPT. Các tình huống trọng tâm gồm phân quyền giữa quản trị viên và giáo viên chủ nhiệm, xếp lớp, chuyển lớp, điểm danh và đối chiếu số liệu giữa màn hình tổng quan, báo cáo và tệp Excel.

## 6.2 Quy trình kiểm thử

Từ các quy tắc nghiệp vụ, nhóm xây dựng ca kiểm thử, xác định dữ liệu đầu vào, thao tác và kết quả mong đợi. Nhóm sử dụng Node.js Test Runner để kiểm thử đơn vị và tích hợp, Playwright để kiểm tra giao diện trên Chrome. Các ca có thao tác ghi dữ liệu sử dụng cơ sở dữ liệu MySQL riêng.

Sau mỗi lần chạy, nhóm đối chiếu kết quả thực tế với kết quả mong đợi và ghi nhận sai lệch. Sau khi sửa lỗi, nhóm kiểm thử lại tình huống gây lỗi và kiểm tra các chức năng liên quan. Bước nghiệm thu sử dụng giao diện React kết nối với máy chủ Express và MySQL thật.

## 6.3 Kết quả kiểm thử

Danh sách ca kiểm thử được chia theo chức năng trong [mục lục kiểm thử](../testing/README.md). Người đọc chọn chức năng để xem điều kiện, thao tác và kết quả mong đợi của từng ca. Các tình huống liên quan đến nhiều chức năng được trình bày trong [tài liệu kiểm thử hồi quy](../testing/regression.md). [Hướng dẫn chạy kiểm thử tự động](../../tests/README.md) cung cấp các lệnh để kiểm tra lại từng nhóm.

Theo [ma trận kiểm thử V1.0 ngày 19/12/2026](../testing/test-matrix.md), trong đợt FINAL-05, cả 24 ca kiểm thử đơn vị và 31 ca kiểm thử giao diện trên Chrome đều đạt. Các ca Chrome này sử dụng API mô phỏng hoặc chặn kết nối mạng.

Trong đợt nghiệm thu FINAL-03 trên hệ thống thật, khi quản trị viên đổi kết quả của một học sinh từ có mặt sang vắng có phép và chốt lại buổi học, tỷ lệ có mặt trên báo cáo và tệp Excel cùng giảm từ 100% xuống 0%. Cả hai đều ghi nhận một lượt vắng có phép. Kết quả này cho thấy báo cáo và tệp xuất phản ánh nhất quán thay đổi điểm danh trong tình huống đã kiểm tra.

Phạm vi đánh giá chưa bao gồm kiểm thử tải đồng thời và cài đặt mới trên máy sạch.
