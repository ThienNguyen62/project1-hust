import Icon from '../shared/Icon.jsx'
import management from '../../assets/landing/benefit-management.webp'
import time from '../../assets/landing/benefit-time.webp'
import report from '../../assets/landing/benefit-report.webp'
import students from '../../assets/landing/students.webp'
import './LandingFeatures.css'

const features = [
  ['calendar', 'Năm học', 'Thiết lập năm học và các học kỳ tương ứng.'],
  ['book', 'Lớp học', 'Quản lý và tra cứu danh sách lớp theo năm học.'],
  ['clipboard', 'Học sinh', 'Quản lý hồ sơ và theo dõi quá trình xếp lớp.'],
  ['users', 'Giáo viên', 'Quản lý hồ sơ và phân công giáo viên chủ nhiệm.'],
  ['school', 'Kết quả học tập', 'Quản lý kết quả học tập là hướng mở rộng của dự án.'],
  ['chart', 'Thống kê và báo cáo', 'Tổng hợp dữ liệu chuyên cần theo lớp và thời gian.'],
]

const benefits = [
  [management, 'Quản lý hiệu quả, đồng bộ', 'Dữ liệu năm học, lớp học, học sinh và giáo viên được tập trung, nhất quán.'],
  [time, 'Tiết kiệm thời gian, công sức', 'Giảm thao tác thủ công, hỗ trợ tra cứu và tổng hợp thông tin nhanh chóng.'],
  [report, 'Hỗ trợ ra quyết định', 'Cung cấp thông tin, thống kê rõ ràng, phục vụ công tác quản lý của nhà trường.'],
]

function SectionTitle({ id, title, children }) {
  return (
    <div className="landing-section-title">
      <h2 id={id}>{title}</h2>
      <p>{children}</p>
    </div>
  )
}

export default function LandingFeatures() {
  return (
    <>
      <section id="chuc-nang" className="landing-features landing-wide" aria-labelledby="landing-features-title">
        <SectionTitle id="landing-features-title" title="Chức năng">
          Bộ công cụ quản lý toàn diện, đáp ứng các nghiệp vụ cốt lõi của trường THPT.
        </SectionTitle>
        <ul className="landing-card-grid">
          {features.map(([icon, title, description]) => (
            <li className="landing-feature" key={icon} data-icon={icon}>
              <span><Icon name={icon} /></span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ul>
      </section>
      <section className="landing-benefits" aria-labelledby="landing-benefits-title">
        <div className="landing-wide">
          <SectionTitle id="landing-benefits-title" title="Lợi ích nổi bật">
            Giúp nhà trường quản lý hiệu quả, tiết kiệm nguồn lực và nâng cao chất lượng công tác giáo dục.
          </SectionTitle>
          <ul className="landing-card-grid">
            {benefits.map(([image, title, description]) => (
              <li className="landing-benefit" key={title}>
                <img src={image} alt="" />
                <h3>{title}</h3><p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="landing-cta" aria-labelledby="landing-cta-title">
        <img src={students} alt="" />
        <div>
          <h2 id="landing-cta-title">Sẵn sàng trải nghiệm<br />hệ thống quản lý trường học?</h2>
          <p>Đăng nhập ngay để quản lý dữ liệu nhà trường hoặc tìm hiểu chi tiết các chức năng của hệ thống.</p>
          <div className="landing-actions">
            <a className="landing-button" href="/login">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg>
              Đăng nhập
            </a>
            <a className="landing-button landing-button--outline" href="#chuc-nang">
              <Icon name="book" />Khám phá chức năng
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
