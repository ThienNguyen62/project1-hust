// chịu trách nhiệm về nội dung và liên kết của Hero
import './LandingHero.css'

export default function LandingHero() {
  return (
    <section className="landing-hero" aria-labelledby="landing-hero-title">
      <div className="landing-hero__inner">
        <h1 id="landing-hero-title">Hệ thống quản lý trường THPT</h1>
        <p>
          Tra cứu năm học, học kỳ và lớp học trong cùng một hệ thống.
          Đăng nhập để truy cập các chức năng dành cho tài khoản của bạn.
        </p>
        <a className="landing-hero__login" href="/login">
          Đăng nhập
        </a>
      </div>
    </section>
  )
}