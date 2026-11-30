import Icon from '../shared/Icon.jsx'
import './LandingFeatures.css'

const features = [
  { icon: 'calendar', title: 'Năm học', description: 'Thiết lập năm học và các học kỳ tương ứng.' },
  { icon: 'book', title: 'Lớp học', description: 'Quản lý và tra cứu danh sách lớp theo năm học.' },
  { icon: 'clipboard', title: 'Học sinh', description: 'Dự kiến hỗ trợ quản lý hồ sơ và theo dõi quá trình xếp lớp.' },
  { icon: 'user', title: 'Giáo viên', description: 'Dự kiến hỗ trợ quản lý hồ sơ và phân công giáo viên chủ nhiệm.' },
  { icon: 'school', title: 'Kết quả học tập', description: 'Quản lý kết quả học tập là hướng mở rộng của dự án.' },
  { icon: 'chart', title: 'Thống kê và báo cáo', description: 'Dự kiến tổng hợp dữ liệu chuyên cần theo lớp và thời gian.' },
]

function FeatureCard({ icon, title, description }) {
  return (
    <li className="landing-features__card">
      <Icon name={icon} />
      <h3>{title}</h3>
      <p>{description}</p>
    </li>
  )
}

export default function LandingFeatures() {
  return (
    <section id="chuc-nang" className="landing-features" aria-labelledby="landing-features-title">
      <div className="landing-features__inner">
        <h2 id="landing-features-title">Chức năng</h2>
        <ul className="landing-features__grid">
          {features.map((feature) => <FeatureCard key={feature.icon} {...feature} />)}
        </ul>
      </div>
    </section>
  )
}
