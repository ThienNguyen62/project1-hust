import { useEffect, useState } from 'react'
import { requestSchoolRecords } from '../../api/school-records.js'
import { academicYears, classrooms, homeroom, students, teachers } from '../../navigation.js'
import Icon from '../shared/Icon.jsx'
import './AdminOverview.css'
import { number, percent, totalAttendance } from './overviewMetrics.js'
import { OverviewCharts } from './OverviewCharts.jsx'

const dateLabel = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'full', timeZone: 'UTC' })
const shortDate = new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', timeZone: 'UTC' })

function OverviewHeader({ data, onRefresh, loading }) {
  return (
    <header className="admin-overview-hero">
      <div>
        <p><Icon name="calendar" /> {data?.today ? dateLabel.format(new Date(data.today)) : 'Quản lý trường THPT'}</p>
        <h1>Tổng quan nhà trường</h1>
        {data?.year && <span>Năm học {data.year.code}</span>}
      </div>
      <button type="button" onClick={onRefresh} disabled={loading}>{loading ? 'Đang tải…' : '↻ Làm mới'}</button>
    </header>
  )
}

function TaskList({ tasks }) {
  const groups = [
    ['Lớp chưa điểm danh', 'clipboard', tasks.planned, 'brick'],
    ['Lớp chưa chốt điểm danh', 'clock', tasks.open, 'amber'],
    ['Học sinh chưa xếp lớp trong năm', 'users', tasks.unassigned, 'blue', students.href],
    ['Lớp chưa có GVCN', 'user', tasks.noHomeroom, 'teal', homeroom.href],
  ]
  return (
    <section className="admin-overview-panel admin-overview-tasks">
      <header><h2>Công việc cần xử lý</h2></header>
      {groups.map(([label, icon, rows, tone, href]) => (
        <details key={label} className={tone}>
          <summary>
            <i className="admin-overview-icon"><Icon name={icon} /></i>
            <span>{label}</span><strong>{number.format(rows.length)}</strong><Icon name="chevron" />
          </summary>
          <div className="admin-overview-task-body">
            {rows.length ? <ul>{rows.map(({ id, code, name, shifts }) => (
              <li key={id}><strong>{code}</strong> · {name}
                {shifts && ` · ${shifts.map((shift) => shift === 'AM' ? 'Sáng' : 'Chiều').join(', ')}`}</li>
            ))}</ul> : <p>Không có mục cần xử lý.</p>}
            {href && <a href={href}>Mở trang quản lý</a>}
          </div>
        </details>
      ))}
    </section>
  )
}

function OverviewContent({ data }) {
  const total = totalAttendance(data.attendance)
  const present = data.attendance.present
  const stats = [
    ['Học sinh', data.counts.students, 'Đang thuộc lớp', 'users', 'blue', students.href],
    ['Giáo viên', data.counts.teachers, 'Có phân công chủ nhiệm', 'user', 'teal', teachers.href],
    ['Tổng lớp học', data.counts.classrooms, 'Trong năm học', 'layers', 'amber', classrooms.href],
    ['Chuyên cần', total ? percent.format(present / total) : '—',
      total ? `${number.format(present)}/${number.format(total)} lượt có mặt · từ đầu năm học` : 'Chưa có buổi đã chốt', 'chart', 'violet'],
  ]
  return (
    <>
      {data.asOf !== data.today && <p className="admin-overview-empty">
        Sĩ số và phân công tính tại ngày {shortDate.format(new Date(data.asOf))} của năm học đã chọn.
      </p>}
      <div className="admin-overview-stats">
        {stats.map(([label, count, detail, icon, tone, href]) => (
          <a className={`admin-overview-stat ${tone}`} key={label} href={href}>
            <i className="admin-overview-icon"><Icon name={icon} /></i>
            <div><span>{label}</span><strong>{typeof count === 'number' ? number.format(count) : count}</strong><small>{detail}</small></div>
          </a>
        ))}
      </div>
      <OverviewCharts data={data} />
      <TaskList tasks={data.tasks} />
    </>
  )
}

export default function AdminOverview() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    requestSchoolRecords('/dashboard/overview', { signal })
      .then((value) => { if (!signal.aborted) setData(value) })
      .catch((failure) => { if (!signal.aborted) setError(failure.message) })
      .finally(() => { if (!signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [attempt])

  function refresh() {
    setLoading(true)
    setError('')
    setAttempt((previous) => previous + 1)
  }

  return (
    <div className="admin-overview" aria-busy={loading}>
      <OverviewHeader data={data} onRefresh={refresh} loading={loading} />
      {loading && !data && <p role="status">Đang tải số liệu…</p>}
      {error && <p role="alert">{error}</p>}
      {!error && data && (data.year ? <OverviewContent data={data} /> : (
        <section className="admin-overview-panel admin-overview-empty">
          <h2>Chưa xác định được năm học hiện tại</h2>
          <p>Chưa có năm học hiện hành hoặc năm học bao gồm ngày hôm nay.</p>
          <a href={academicYears.href}>Quản lý năm học</a>
        </section>
      ))}
    </div>
  )
}
