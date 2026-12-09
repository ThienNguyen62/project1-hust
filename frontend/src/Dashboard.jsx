// chịu trách nghiệm về sidebar, thanh trên và màn hình nghiệp vụ

import { useEffect, useState } from 'react'
import Sidebar from './components/dashboard/Sidebar.jsx'
import AcademicYearsPage from './components/academic-years/AcademicYearsPage.jsx'
import ClassroomsPage from './components/classrooms/ClassroomsPage.jsx'
import StudentsPage from './components/students/StudentsPage.jsx'
import TeachersPage from './components/teachers/TeachersPage.jsx'
import HomeroomPage from './components/teachers/HomeroomPage.jsx'
import UserPermissionsPage from './components/permissions/UserPermissionsPage.jsx'
import { HomePage, PlaceholderPage } from './components/dashboard/DashboardPages.jsx'
import Icon from './components/shared/Icon.jsx'
import { pages, home, academicYears, classrooms, students, teachers, homeroom, userPermissions, permissionItems } from './navigation.js'
import './App.css'

function currentPage() {
  return pages.find((page) => page.href === window.location.hash) ?? home
}

function App({ user, onLogout, loggingOut, logoutError }) {
  const [page, setPage] = useState(currentPage)
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [headerPanel, setHeaderPanel] = useState(null)
  const canManageSchool = user.role === 'ADMIN'

  useEffect(() => {
    function syncPage() {
      setPage(currentPage())
      setMobileOpen(false)
      setHeaderPanel(null)
    }
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        setHeaderPanel(null)
      }
    }
    window.addEventListener('hashchange', syncPage)
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      window.removeEventListener('hashchange', syncPage)
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  return (
    <div className={`dashboard${collapsed ? ' is-collapsed' : ''}${mobileOpen ? ' is-mobile-open' : ''}`}>
      {mobileOpen && (
        <button className="scrim" aria-label="Đóng menu" onClick={() => setMobileOpen(false)} />
      )}
      <Sidebar page={page} collapsed={collapsed} canManageSchool={canManageSchool} onToggle={() => setCollapsed(!collapsed)}
        onClose={() => setMobileOpen(false)} onNavigate={() => setMobileOpen(false)} />
      <div className="workspace">
        <header className="topbar">
          <button className="icon-button mobile-toggle" type="button" aria-controls="sidebar"
            aria-expanded={mobileOpen} aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            onClick={() => setMobileOpen(!mobileOpen)}>
            <Icon name="menu" />
          </button>
          <span className="breadcrumb"><Icon name="home" /> <span>{page.label}</span></span>
          <div className="header-actions">
            {[{ label: 'Thông báo', icon: 'bell' }, { label: 'Hồ sơ cá nhân', icon: 'user' }].map(({ label, icon }) => (
              <button key={icon} className="icon-button" type="button" title={label} aria-label={label}
                aria-expanded={headerPanel === label} aria-controls="header-panel"
                onClick={() => setHeaderPanel(headerPanel === label ? null : label)}>
                <Icon name={icon} />
              </button>
            ))}
          </div>
          <section id="header-panel" className="header-panel" hidden={!headerPanel}
            aria-labelledby="header-panel-title">
            <h2 id="header-panel-title">{headerPanel}</h2>
            {headerPanel === 'Hồ sơ cá nhân' ? (
              <>
                <p>{user.username} · {user.role}</p>
                <button type="button" disabled={loggingOut} onClick={onLogout}>
                  {loggingOut ? 'Đang đăng xuất…' : 'Đăng xuất'}
                </button>
                {logoutError && <p role="alert">{logoutError}</p>}
              </>
            ) : <p>Tính năng sẽ được bổ sung sau.</p>}
          </section>
        </header>
        <main className="content">
          {page === home && <HomePage role={user.role} />}
          {page === academicYears && (canManageSchool ? <AcademicYearsPage /> : <p>Bạn không có quyền truy cập chức năng này.</p>)}
          {page === classrooms && (canManageSchool ? <ClassroomsPage /> : <p>Bạn không có quyền truy cập chức năng này.</p>)}
          {page === students && (canManageSchool ? <StudentsPage /> : <p>Bạn không có quyền truy cập chức năng này.</p>)}
          {page === teachers && (canManageSchool ? <TeachersPage /> : <p>Bạn không có quyền truy cập chức năng này.</p>)}
          {page === homeroom && <HomeroomPage canManage={canManageSchool} permissions={user.permissions} />}
          {[userPermissions, ...permissionItems].includes(page) &&
            (!canManageSchool
              ? <p>Bạn không có quyền truy cập chức năng này.</p>
              : <UserPermissionsPage key={page.href} accounts={page === permissionItems[1]} userId={user.id} />)}
          {![home, academicYears, classrooms, students, teachers, homeroom, userPermissions, ...permissionItems].includes(page) &&
            <PlaceholderPage page={page} />}
        </main>
      </div>
    </div>
  )
}

export default App
