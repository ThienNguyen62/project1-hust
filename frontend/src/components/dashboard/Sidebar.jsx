import { useState } from 'react'
import { accounts, academicYears, classrooms, home, students, tasks, teachers, userPermissions, permissionItems, utilities, utilityItems } from '../../navigation.js'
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

export default function Sidebar({ page, collapsed, canManageSchool, onToggle, onClose, onNavigate }) {
  const [open, setOpen] = useState(true)
  const [permissionsOpen, setPermissionsOpen] = useState(() => [userPermissions, ...permissionItems].includes(page))
  const [utilitiesOpen, setUtilitiesOpen] = useState(true)
  function toggleGroup(setGroup) {
    if (collapsed) {
      onToggle()
      setOpen(setGroup === setOpen)
      setUtilitiesOpen(setGroup === setUtilitiesOpen)
    } else {
      setGroup(value => !value)
    }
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
        <button className="nav-item task-toggle" type="button" aria-controls="task-links"
          data-active={tasks.includes(page) || permissionItems.includes(page)} aria-expanded={!collapsed && open} aria-label="Tác vụ" title="Tác vụ" onClick={() => toggleGroup(setOpen)}>
          <Icon name="layers" />
          <span className="nav-label">Tác vụ</span>
          <Icon name="chevron" className="chevron" />
        </button>
        <div className="task-links" id="task-links" hidden={collapsed || !open}>
          {tasks.filter((task) => canManageSchool || !adminTasks.has(task)).map((task) => (
            task === userPermissions ? <div key={task.href}>
              <button className="nav-item task-toggle" type="button" aria-controls="permission-links"
                aria-expanded={permissionsOpen} aria-label={task.label} title={task.label}
                onClick={() => setPermissionsOpen(!permissionsOpen)}>
                <Icon name={task.icon} />
                <span className="nav-label">{task.label}</span>
                <Icon name="chevron" className="chevron" />
              </button>
              <div className="task-links" id="permission-links" hidden={!permissionsOpen}>
                {permissionItems.map((item) => (
                  <NavigationItem key={item.href} item={item} current={page === item} onNavigate={onNavigate} />
                ))}
              </div>
            </div> : <NavigationItem key={task.href} item={task} current={page === task} onNavigate={onNavigate} />
          ))}
        </div>
        <button className="nav-item task-toggle" type="button" aria-controls="utility-links"
          data-active={utilityItems.includes(page)} aria-expanded={!collapsed && utilitiesOpen} aria-label={utilities.label} title={utilities.label}
          onClick={() => toggleGroup(setUtilitiesOpen)}>
          <Icon name={utilities.icon} />
          <span className="nav-label">{utilities.label}</span>
          <Icon name="chevron" className="chevron" />
        </button>
        <div className="task-links" id="utility-links" hidden={collapsed || !utilitiesOpen}>
          {utilityItems.filter(item => canManageSchool || !item.admin).map((item) => (
            <NavigationItem key={item.href} item={item} current={page === item} onNavigate={onNavigate} />
          ))}
        </div>
      </nav>
    </aside>
  )
}
