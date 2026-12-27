// File này chọn trang cần hiển thị dựa trên đường dẫn hiện tại của trình duyệt.

// Nạp các thành phần của trang chủ, trang đăng nhập và trang quản lý.
import ProtectedDashboard from './components/dashboard/ProtectedDashboard.jsx'
import LandingHeader from './components/landing/LandingHeader.jsx'
import LandingHero from './components/landing/LandingHero.jsx'
import LandingAbout from './components/landing/LandingAbout.jsx'
import LandingFeatures from './components/landing/LandingFeatures.jsx'
import LandingFooter from './components/landing/LandingFooter.jsx'
import './components/landing/Landing.css'
import LoginPage from './components/login/LoginPage.jsx'
// App đọc phần đường dẫn của URL, ví dụ /login trong http://localhost:5173/login.
function App() {
    const { pathname } = window.location

    // So khớp đường dẫn với từng trang của website.
    switch (pathname) {
        // Ghép phần đầu trang, nội dung giới thiệu, các tính năng và chân trang.
        case '/':
            return (
                <div id="dau-trang" className="landing">
                    <LandingHeader />
                    <main>
                        <LandingHero />
                        <LandingAbout />
                        <LandingFeatures />
                    </main>
                    <LandingFooter />
                </div>
            )

        // Hiển thị biểu mẫu đăng nhập.
        case '/login':
            return <LoginPage/>
        // Kiểm tra phiên đăng nhập trước khi hiển thị trang quản lý.
        case '/dashboard':
            return <ProtectedDashboard />

        // Nếu đường dẫn lạ, hiển thị thông báo và liên kết về trang chủ.
        default:
            return (
                <main>
                    <h1>Không tìm thấy trang</h1>
                    <a href="/">Về trang chủ</a>
                </main>
            )
    }
}

// Cho phép main.jsx nhập và hiển thị App.
export default App
