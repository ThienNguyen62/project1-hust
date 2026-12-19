import { useState } from 'react'
import { accounts, attendance, reports, academicYears, classrooms, home, students, teachers, userPermissions, navigationGroups } from '../../navigation.js'
import Icon from '../shared/Icon.jsx'
import logo from '../../assets/logo.png'

const adminTasks = new Set([accounts, academicYears, classrooms, students, teachers, userPermissions])

function NavigationItem({ item, current, onNavigate }) {
  return (
    <a className="nav-item" href={item.href} aria-current={current ? 'page' : undefined}
      aria-label={item.label} title={item.label} onClick={onNavigate}>
      <Icon name={item.icon} />
      <span className="nav-label">{item.label}</span>
    </a>
  )
}

function containsPage(group, page) {
  return group.page === page || group.children.some(item =>
    item.children ? containsPage(item, page) : item === page
  )
}

function activeGroups(page, groups = navigationGroups) {
  const open = {}
  for (const group of groups) {
    if (group.children && containsPage(group, page)) {
      open[group.id] = true
      Object.assign(open, activeGroups(page, group.children))
    }
  }
  return open
}

export default function Sidebar({ page, collapsed, canManageSchool, canViewAttendance, onToggle, onClose, onNavigate }) {
  const [open, setOpen] = useState(() => activeGroups(page))

  const [previousPage, setPreviousPage] = useState(page)
  if (previousPage !== page) {
    setPreviousPage(page)
    setOpen({ ...open, ...activeGroups(page) })
  }
  function toggleGroup(id) {
    if (collapsed) onToggle()
    setOpen(previous => ({ ...previous, [id]: collapsed || !previous[id] }))
  }

  function renderItem(item) {
    const target = item.page ?? item
    if (!canViewAttendance && (target === attendance || target === reports)) return null
    if (!canManageSchool && (target.admin || adminTasks.has(target))) return null
    if (!item.children) {
      return <NavigationItem key={item.href} item={item} current={page === item} onNavigate={onNavigate} />
    }

    const children = item.children.map(renderItem).filter(Boolean)
    if (!children.length) return null

    const expanded = !collapsed && Boolean(open[item.id])
    const linksId = item.id + '-links'
    return (
      <div key={item.id}>
        <button className="nav-item task-toggle" type="button" aria-controls={linksId}
          data-active={containsPage(item, page)} aria-expanded={expanded}
          aria-current={page === item.page ? 'page' : undefined}
          aria-label={target.label} title={target.label} onClick={() => toggleGroup(item.id)}>
          <Icon name={target.icon} />
          <span className="nav-label">{target.label}</span>
          <Icon name="chevron" className="chevron" />
        </button>
        <div className="task-links" id={linksId} hidden={!expanded}>{children}</div>
      </div>
    )
  }
  const toggleLabel = collapsed ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'

  return (
    <aside className="sidebar" id="sidebar">
      <div className="brand">
        <span className="brand-icon"><img src={logo} alt="" width="38" height="38" /></span>
        <span className="brand-label">Quản lý trường <small>Trung học phổ thông</small></span>
        <button className="sidebar-toggle desktop-toggle" type="button" aria-expanded={!collapsed}
          aria-label={toggleLabel} title={toggleLabel} onClick={onToggle}><Icon name="panel" /></button>
        <button className="sidebar-toggle mobile-toggle" type="button" aria-label="Đóng menu"
          onClick={onClose}><Icon name="close" /></button>
      </div>
      <nav aria-label="Điều hướng chính">
        <NavigationItem item={home} current={page === home} onNavigate={onNavigate} />
        {navigationGroups.map(renderItem)}
      </nav>
    </aside>
  )
}
