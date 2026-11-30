// chịu trách nhiệm hiển thị logo và các kiên kết điều hướng trang công khai
import logo from '../../assets/logo.png'
import './LandingHeader.css'

export default function LandingHeader() {
  return (
    <header className="landing-header">
      <div className="landing-header__inner">
        <a className="landing-header__brand" href="#dau-trang">
          <img src={logo} alt="" width="36" height="36" />
          <span>Hệ thống quản lý trường học</span>
        </a>

        <nav className="landing-header__nav" aria-label="Điều hướng trang chủ">
          <a href="#dau-trang">Trang chủ</a>
          <a href="#gioi-thieu">Giới thiệu</a>
          <a href="#chuc-nang">Chức năng</a>
        </nav>

        <a className="landing-header__login" href="/login">
          Đăng nhập
        </a>
      </div>
    </header>
  )
}
