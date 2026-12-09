import { useState } from 'react'
import { academicYears, classrooms, home, students, tasks, teachers, userPermissions, permissionItems, utilities, utilityItems } from '../../navigation.js'
import Icon from '../shared/Icon.jsx'
import logo from '../../assets/logo.png'

const adminTasks = new Set([academicYears, classrooms, students, teachers, userPermissions])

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
  const toggleLabel = collapsed ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'

  return (
    <aside className="sidebar" id="sidebar">
      <div className="brand">
        <span className="brand-icon"><img src={logo} alt="" width="38" height="38" /></span>
        <span className="brand-label">Quản lý trường <small>Trung học phổ thông</small></span>
      </div>
      <nav aria-label="Điều hướng chính">
        <NavigationItem item={home} current={page === home} onNavigate={onNavigate} />
        <button className="nav-item task-toggle" type="button" aria-controls="task-links"
          aria-expanded={open} aria-label="Tác vụ" title="Tác vụ" onClick={() => setOpen(!open)}>
          <Icon name="layers" />
          <span className="nav-label">Tác vụ</span>
          <Icon name="chevron" className="chevron" />
        </button>
        <div className="task-links" id="task-links" hidden={!open}>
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
          aria-expanded={utilitiesOpen} aria-label={utilities.label} title={utilities.label}
          onClick={() => setUtilitiesOpen(!utilitiesOpen)}>
          <Icon name={utilities.icon} />
          <span className="nav-label">{utilities.label}</span>
          <Icon name="chevron" className="chevron" />
        </button>
        <div className="task-links" id="utility-links" hidden={!utilitiesOpen}>
          {utilityItems.map((item) => (
            <NavigationItem key={item.href} item={item} current={page === item} onNavigate={onNavigate} />
          ))}
        </div>
      </nav>
      <button className="nav-item sidebar-toggle desktop-toggle" type="button"
        aria-expanded={!collapsed} aria-label={toggleLabel} title={toggleLabel} onClick={onToggle}>
        <Icon name="panel" />
        <span className="nav-label">{toggleLabel}</span>
      </button>
      <button className="nav-item sidebar-toggle mobile-toggle" type="button" onClick={onClose}>
        <Icon name="panel" />
        <span className="nav-label">Đóng menu</span>
      </button>
    </aside>
  )
}
