import Icon from '../shared/Icon.jsx'
import hero from '../../assets/landing/hero.webp'
import './LandingHero.css'

const highlights = [
  ['layers', 'Quản lý tập trung', 'Dữ liệu nhà trường thống nhất, dễ dàng kiểm soát'],
  ['clock', 'Tiết kiệm thời gian', 'Tự động hóa nghiệp vụ, giảm công việc thủ công'],
  ['search', 'Dễ tra cứu', 'Tìm kiếm, xem thông tin nhanh chóng, chính xác'],
  ['users', 'Phù hợp cho Admin & GVCN', 'Hỗ trợ hiệu quả công tác quản lý và theo dõi lớp học'],
]

export default function LandingHero() {
  return (
    <section className="landing-hero" aria-labelledby="landing-hero-title">
      <div className="landing-hero__scene">
        <div className="landing-hero__inner landing-container">
          <div className="landing-hero__copy">
            <h1 id="landing-hero-title">Nền tảng quản lý<br />trường THPT <em>hiện đại</em></h1>
            <p>Quản lý năm học, học kỳ, lớp học, dữ liệu học sinh và giáo viên tập trung, hiệu quả và an toàn, dành cho quản trị viên và giáo viên chủ nhiệm.</p>
            <div className="landing-actions">
              <a className="landing-button" href="/login"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg>Bắt đầu</a>
              <a className="landing-button landing-button--outline" href="#chuc-nang">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4v16l14-8Z" /></svg>
                Xem chức năng
              </a>
            </div>
          </div>
          <div className="landing-hero__art" aria-hidden="true">
            <div className="landing-hero__desk" />
            <div className="landing-hero__books"><i /><i /><i /></div>
            <img src={hero} alt="" fetchPriority="high" />
          </div>
        </div>
      </div>
      <ul className="landing-highlights landing-wide">
        {highlights.map(([icon, title, description]) => (
          <li key={icon}>
            <Icon name={icon} />
            <div><h3>{title}</h3><p>{description}</p></div>
          </li>
        ))}
      </ul>
    </section>
  )
}
