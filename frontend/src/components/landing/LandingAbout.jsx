import school from '../../assets/landing/school.webp'
import './LandingAbout.css'

export default function LandingAbout() {
  return (
    <section id="gioi-thieu" className="landing-about" aria-labelledby="landing-about-title">
      <div className="landing-about__inner">
        <img src={school} alt="Minh họa sân trường THPT" width="431" height="230" />
        <div>
          <h2 id="landing-about-title">Giới thiệu hệ thống
            <svg viewBox="0 0 25 25" aria-hidden="true"><path d="M3 11 6 2M10 15l10-8M15 22l8-1" /></svg>
          </h2>
          <p>Hệ thống tập trung dữ liệu năm học, học kỳ và lớp học để nhà trường dễ thiết lập, quản lý và tra cứu thông tin theo từng năm.</p>
          <p>Dự án hướng đến việc hỗ trợ quản trị viên quản lý dữ liệu của trường và giáo viên chủ nhiệm theo dõi thông tin trong phạm vi được phân công, giúp công tác quản lý nhà trường hiệu quả, minh bạch và chuyên nghiệp hơn.</p>
        </div>
      </div>
    </section>
  )
}
