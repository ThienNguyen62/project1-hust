// Nạp plugin hỗ trợ React và hàm khai báo cấu hình của Vite.
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Vite đọc cấu hình này khi chạy giao diện và khi đóng gói dự án.
export default defineConfig({
  // Bật React Fast Refresh để cập nhật giao diện khi lưu component trong lúc lập trình.
  plugins: [react()],
})
