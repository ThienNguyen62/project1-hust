// file khởi động backend
// mở một cổng mạng để backend bắt đầu nhận yêu cầu từ frontend


// Lấy ứng dụng Express đã được cấu hình trong app.js.
import app from './app.js';

// chọn và kiểm tra cổng
// Dùng cổng 3000 nếu biến môi trường PORT bị bỏ trống hoặc chưa được đặt.
const port = Number(process.env.PORT || 3000);

// Dừng khởi động nếu số cổng nằm ngoài phạm vi hợp lệ hoặc không phải số nguyên.
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535');
}

// Bắt đầu nhận yêu cầu HTTP và in địa chỉ khi mở cổng thành công.
const server = app.listen(port, () => {
  console.log(`School Management API is running at http://localhost:${port}`);
});

// In nguyên nhân lỗi và đặt mã thoát 1 để báo khởi động thất bại.
server.on('error', (err) => {
  console.error(`Cannot start API: ${err.message}`);
  process.exitCode = 1;
});
