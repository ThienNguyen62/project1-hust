import logo from '../../assets/logo.png'
import './LandingFooter.css'

export default function LandingFooter() {
  return (
    <footer className="landing-footer">
      <div className="landing-footer__inner">
        <div>
          <a className="landing-footer__brand" href="#dau-trang">
            <img src={logo} alt="" width="36" height="36" />
            <span>Hệ thống quản lý trường học</span>
          </a>
          <p>Website quản lý dữ liệu nhà trường dành cho quản trị viên và giáo viên chủ nhiệm.</p>
        </div>

        <nav aria-label="Liên kết cuối trang">
          <h2>Liên kết nhanh</h2>
          <ul>
            <li><a href="#dau-trang">Trang chủ</a></li>
            <li><a href="#gioi-thieu">Giới thiệu</a></li>
            <li><a href="#chuc-nang">Chức năng</a></li>
            <li><a href="/login">Đăng nhập</a></li>
          </ul>
        </nav>

        <div>
          <h2>Hỗ trợ</h2>
          <p>Liên hệ quản trị viên của trường để được hỗ trợ về tài khoản và quyền truy cập.</p>
        </div>
      </div>
    </footer>
  )
}
