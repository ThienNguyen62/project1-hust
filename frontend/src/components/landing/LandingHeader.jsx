import { useEffect, useState } from 'react'
import logo from '../../assets/logo.png'
import './LandingHeader.css'

const links = [
  ['dau-trang', 'Trang chủ'],
  ['gioi-thieu', 'Giới thiệu'],
  ['chuc-nang', 'Chức năng'],
]

export default function LandingHeader() {
  const [active, setActive] = useState(() => window.location.hash.slice(1) || 'dau-trang')

  useEffect(() => {
    function syncHash() { setActive(window.location.hash.slice(1) || 'dau-trang') }
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  return (
    <header className="landing-header">
      <div className="landing-header__inner landing-container">
        <a className="landing-brand" href="#dau-trang">
          <img src={logo} alt="" />
          Hệ thống quản lý trường học
        </a>
        <nav aria-label="Điều hướng trang chủ">
          {links.map(([id, title]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{title}</a>
          ))}
        </nav>
        <a className="landing-button" href="/login">Đăng nhập</a>
      </div>
    </header>
  )
}
