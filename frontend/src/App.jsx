import ProtectedDashboard from './components/dashboard/ProtectedDashboard.jsx'
import LandingHeader from './components/landing/LandingHeader.jsx'
import LandingHero from './components/landing/LandingHero.jsx'
import LandingAbout from './components/landing/LandingAbout.jsx'
import LandingFeatures from './components/landing/LandingFeatures.jsx'
import LandingFooter from './components/landing/LandingFooter.jsx'
import './components/landing/Landing.css'
import LoginPage from './components/login/LoginPage.jsx'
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
            return <LoginPage/>
        case '/dashboard':
            return <ProtectedDashboard />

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
