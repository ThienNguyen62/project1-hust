import { useEffect, useRef, useState } from 'react'
import { academicYears, attendance, homeroom, password, students } from '../../navigation.js'
import { requestSchoolRecords } from '../../api/school-records.js'
import Icon from '../shared/Icon.jsx'

const destinations = { year: academicYears, attendance, homeroom, students }
const labels = { bell: 'Thông báo', user: 'Hồ sơ cá nhân' }

function Profile({ account, close, onLogout, loggingOut, logoutError }) {
  const { profile, role, username } = account
  const name = profile?.name || username
  const initials = name.trim().split(/\s+/).slice(-2).map(word => word[0]).join('').toUpperCase()
  return <>
    <div className="account-identity">
      <span aria-hidden="true">{initials}</span>
      <div><strong>{name}</strong><small>{role === 'ADMIN' ? 'Quản trị viên' : 'Giáo viên chủ nhiệm'}</small></div>
    </div>
    <dl className="account-info">
      <dt>Tên đăng nhập</dt><dd>{username}</dd>
      {profile && <>
        <dt>Mã giáo viên</dt><dd>{profile.code}</dd>
        <dt>Email</dt><dd>{profile.email || 'Chưa cập nhật'}</dd>
        <dt>Điện thoại</dt><dd>{profile.phone || 'Chưa cập nhật'}</dd>
      </>}
    </dl>
    <a className="account-action" href={password.href} onClick={close}><Icon name="key" />Đổi mật khẩu</a>
    <button className="account-action sign-out" disabled={loggingOut} onClick={onLogout}>
      <Icon name="logout" />{loggingOut ? 'Đang đăng xuất…' : 'Đăng xuất'}
    </button>
    {logoutError && <p role="alert">{logoutError}</p>}
  </>
}

export default function HeaderActions({ user, ...logout }) {
  const [panel, setPanel] = useState(null)
  const [account, setAccount] = useState(null)
  const [error, setError] = useState(false)
  const [revision, setRevision] = useState(0)
  const root = useRef(null)
  const trigger = useRef(null)
  const close = () => setPanel(null)
  const refresh = () => setRevision(n => n + 1)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    requestSchoolRecords('/dashboard/header', { signal }).then(data => {
      if (!signal.aborted) { setAccount(data); setError(false) }
    }).catch(() => { if (!signal.aborted) { setAccount(null); setError(true) } })
    return () => controller.abort()
  }, [revision])

  useEffect(() => {
    function outside(event) { if (!root.current.contains(event.target)) close() }
    function escape(event) {
      if (event.key === 'Escape' && panel) { close(); trigger.current?.focus() }
    }
    function navigate() { close(); refresh() }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    window.addEventListener('hashchange', navigate)
    window.addEventListener('focus', refresh)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
      window.removeEventListener('hashchange', navigate)
      window.removeEventListener('focus', refresh)
    }
  }, [panel])

  const count = account?.notices.length || 0
  return <div ref={root} className="header-actions">
    {Object.entries(labels).map(([icon,label]) => <button key={icon} type="button" className="icon-button"
      title={label} aria-label={icon === 'bell' && count ? label + ' (' + count + ')' : label}
      aria-controls="header-panel" aria-expanded={panel === icon}
      onClick={event => {
        if (panel === icon) return close()
        trigger.current = event.currentTarget
        setPanel(icon)
        refresh()
      }}>
      <Icon name={icon} />
      {icon === 'bell' && count > 0 && <span className="notice-count">{count > 99 ? '99+' : count}</span>}
    </button>)}
    <section className="header-panel" id="header-panel" hidden={!panel} aria-labelledby="header-panel-title">
      <div className="panel-title">
        <h2 id="header-panel-title">{labels[panel]}</h2>
        <button aria-label="Đóng" onClick={() => { close(); trigger.current?.focus() }}><Icon name="close" /></button>
      </div>
      {error && <p role="alert">Không tải được dữ liệu. <button onClick={refresh}>Thử lại</button></p>}
      {panel === 'user' && <Profile account={account ?? user} close={close} {...logout} />}
      {panel === 'bell' && !error && (!account ? <p role="status">Đang tải…</p> :
        count ? <>
          <p className="notice-caption">Việc cần xử lý · Điểm danh trong 7 ngày qua</p>
          {account.notices.map(n => <a key={n.kind+n.title+n.detail} className="notice-item" href={destinations[n.kind].href} onClick={close}>
            <span><Icon name={destinations[n.kind].icon} /></span>
            <div><strong>{n.title}</strong><small>{n.detail}</small></div>
            <Icon name="chevron" />
          </a>)}
        </> : <p className="notice-empty">Không có việc cần xử lý.</p>)}
    </section>
  </div>
}
