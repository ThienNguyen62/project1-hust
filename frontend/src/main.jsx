// File này khởi động React và hiển thị giao diện trong trang index.html.

// Nạp công cụ của React, CSS dùng chung và thành phần giao diện gốc App.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Hiển thị App trong thẻ có id="root". StrictMode bật thêm các kiểm tra khi lập trình.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
