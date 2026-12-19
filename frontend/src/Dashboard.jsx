// chịu trách nghiệm về sidebar, thanh trên và màn hình nghiệp vụ

import { useEffect, useRef, useState } from 'react'
import { accounts, password, utilityItems } from './navigation.js'
import { Accounts, PasswordPage } from './components/management/Accounts.jsx'
import { ImportPage, Logs } from './components/management/Utilities.jsx'
import Reports from './components/management/Reports.jsx'
import HeaderActions from './components/dashboard/HeaderActions.jsx'
import Sidebar from './components/dashboard/Sidebar.jsx'
import AcademicYearsPage from './components/academic-years/AcademicYearsPage.jsx'
import ClassroomsPage from './components/classrooms/ClassroomsPage.jsx'
import StudentsPage from './components/students/StudentsPage.jsx'
import TeachersPage from './components/teachers/TeachersPage.jsx'
import AttendancePage from './components/teachers/AttendancePage.jsx'
import HomeroomPage from './components/teachers/HomeroomPage.jsx'
import UserPermissionsPage from './components/permissions/UserPermissionsPage.jsx'
import { HomePage, PlaceholderPage } from './components/dashboard/DashboardPages.jsx'
import Icon from './components/shared/Icon.jsx'
import { pages, attendance, home, academicYears, classrooms, students, teachers, homeroom, userPermissions, permissionItems } from './navigation.js'
import useNavigationGuard from './hooks/useNavigationGuard.js'
import './App.css'

function currentPage() {
  return pages.find((page) => page.href === window.location.hash) ?? home
}

function App({ user, onLogout, loggingOut, logoutError }) {
  const panel = useRef(null)
  const checkLink = useNavigationGuard(panel)

  function requestLogout() {
    if (panel.current && !panel.current.allowChange()) return
    onLogout(() => panel.current?.allowUnload())
  }

  const [page, setPage] = useState(currentPage)
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const canManageSchool = user.role === 'ADMIN'
  const canViewAttendance = canManageSchool || (user.role === 'GVCN' && user.permissions?.includes('attendance.read'))

  useEffect(() => {
    function syncPage() {
      setPage(currentPage())
      setMobileOpen(false)
    }
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setMobileOpen(false)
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
    <div onClickCapture={checkLink} className={`dashboard${collapsed ? ' is-collapsed' : ''}${mobileOpen ? ' is-mobile-open' : ''}`}>
      {mobileOpen && (
        <button className="scrim" aria-label="Đóng menu" onClick={() => setMobileOpen(false)} />
      )}
      <Sidebar canViewAttendance={canViewAttendance} page={page} collapsed={collapsed && !mobileOpen} canManageSchool={canManageSchool} onToggle={() => setCollapsed(!collapsed)}
        onClose={() => setMobileOpen(false)} onNavigate={() => setMobileOpen(false)} />
      <div className="workspace">
        <header className="topbar">
          <button className="icon-button mobile-toggle" type="button" aria-controls="sidebar"
            aria-expanded={mobileOpen} aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            onClick={() => setMobileOpen(!mobileOpen)}>
            <Icon name="menu" />
          </button>
          <span className="breadcrumb"><Icon name="home" /> <span>{page.label}</span></span>
          <HeaderActions user={user} onLogout={requestLogout} loggingOut={loggingOut} logoutError={logoutError} />
        </header>
        <main className="content">
          {page === home && (canManageSchool ? <HomePage role={user.role} /> : <Reports user={user} compact />)}
          {page === password && <PasswordPage />}
          {page === accounts && canManageSchool && <Accounts user={user} />}
          {page === utilityItems[0] && <Reports user={user} />}
          {page === utilityItems[1] && canManageSchool && <ImportPage />}
          {page === utilityItems[2] && canManageSchool && <Logs />}
          {!canManageSchool && (page.admin || page === accounts) && <p>Bạn không có quyền truy cập.</p>}
          {page === academicYears && (canManageSchool ? <AcademicYearsPage /> : <p>Bạn không có quyền truy cập chức năng này.</p>)}
          {page === classrooms && (canManageSchool ? <ClassroomsPage /> : <p>Bạn không có quyền truy cập chức năng này.</p>)}
          {page === students && (canManageSchool ? <StudentsPage /> : <p>Bạn không có quyền truy cập chức năng này.</p>)}
          {page === teachers && (canManageSchool ? <TeachersPage /> : <p>Bạn không có quyền truy cập chức năng này.</p>)}
          {page === attendance && (canViewAttendance
            ? <AttendancePage panel={panel} canManage={canManageSchool} />
            : <p>Bạn không có quyền truy cập chức năng này.</p>)}
          {page === homeroom && <HomeroomPage canManage={canManageSchool} permissions={user.permissions} />}
          {[userPermissions, ...permissionItems].includes(page) &&
            (!canManageSchool
              ? <p>Bạn không có quyền truy cập chức năng này.</p>
              : <UserPermissionsPage key={page.href} accounts={page === permissionItems[1]} userId={user.id} />)}
          {![home, attendance, accounts, password, ...utilityItems, academicYears, classrooms, students, teachers, homeroom, userPermissions, ...permissionItems].includes(page) &&
            <PlaceholderPage page={page} />}
        </main>
      </div>
    </div>
  )
}

export default App
