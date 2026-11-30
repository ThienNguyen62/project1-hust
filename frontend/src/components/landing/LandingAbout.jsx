import schoolAbout from '../../assets/school-about.jpg'
import './LandingAbout.css'

export default function LandingAbout() {
  return (
    <section
      id="gioi-thieu"
      className="landing-about"
      aria-labelledby="landing-about-title"
    >
      <div className="landing-about__inner">
        <img className="landing-about__image" src={schoolAbout} alt="" />

        <div className="landing-about__content">
          <h2 id="landing-about-title">Giới thiệu hệ thống</h2>
          <p>
            Hệ thống tập trung dữ liệu năm học, học kỳ và lớp học để nhà trường
            dễ thiết lập và tra cứu thông tin theo từng năm.
          </p>
          <p>
            Dự án hướng đến việc giúp quản trị viên quản lý dữ liệu của trường
            và giáo viên chủ nhiệm tra cứu thông tin trong phạm vi được phân công.
          </p>
        </div>
      </div>
    </section>
  )
}