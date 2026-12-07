import Icon from '../shared/Icon.jsx'
import { home, homeroom } from '../../navigation.js'
import AdminOverview from './AdminOverview.jsx'

export function HomePage({ role }) {
  if (role === 'ADMIN') return <AdminOverview />
  return (
    <section className="placeholder">
      <span className="card-icon teal"><Icon name="school" /></span>
      <h1>Trang chủ giáo viên</h1>
      <a className="return-link" href={homeroom.href}>Xem lớp tôi phụ trách</a>
    </section>
  )
}

export function PlaceholderPage({ page }) {
  return (
    <section className="placeholder">
      <span className="card-icon violet"><Icon name={page.icon} /></span>
      <h1>{page.label}</h1>
      <p>Chức năng đang được phát triển</p>
      <a className="return-link" href={home.href}>Về trang chủ</a>
    </section>
  )
}
