import Dashboard from './Dashboard.jsx'
import LandingHeader from './components/landing/LandingHeader.jsx'
import LandingHero from './components/landing/LandingHero.jsx'
import LandingAbout from './components/landing/LandingAbout.jsx'
import LandingFeatures from './components/landing/LandingFeatures.jsx'
import LandingFooter from './components/landing/LandingFooter.jsx'
import './components/landing/Landing.css'

function App() {
    const { pathname } = window.location

    switch (pathname) {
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

        case '/login':
            return (
                <main>
                    <h1>Đăng nhập</h1>
                    <p>Biểu mẫu đăng nhập sẽ được xây dựng ở bước sau.</p>
                    <a href="/">Về trang chủ</a>
                </main>
            )

        case '/dashboard':
            return <Dashboard />

        default:
            return (
                <main>
                    <h1>Không tìm thấy trang</h1>
                    <a href="/">Về trang chủ</a>
                </main>
            )
    }
}

export default App
