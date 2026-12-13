import logo from '../../assets/logo.png'
import './LandingFooter.css'

export default function LandingFooter() {
  return (
    <footer className="landing-footer">
      <div className="landing-container">
        <div>
          <a className="landing-brand" href="#dau-trang">
            <img src={logo} alt="" />Hệ thống quản lý trường học
          </a>
          <p>Website quản lý dữ liệu nhà trường dành cho quản trị viên và giáo viên chủ nhiệm.</p>
        </div>
        <nav aria-label="Liên kết cuối trang">
          <h2>Liên kết nhanh</h2>
          <a href="#dau-trang">Trang chủ</a>
          <a href="#gioi-thieu">Giới thiệu</a>
          <a href="#chuc-nang">Chức năng</a>
          <a href="/login">Đăng nhập</a>
        </nav>
        <div>
          <h2>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 14v-3a9 9 0 0 1 18 0v4a5 5 0 0 1-5 5h-4m-9-9H2v5h4v-5H3m18 0h1v5h-4v-5h3" />
            </svg>
            Hỗ trợ
          </h2>
          <p>Liên hệ quản trị viên của trường để được hỗ trợ về tài khoản và quyền truy cập.</p>
        </div>
      </div>
    </footer>
  )
}
