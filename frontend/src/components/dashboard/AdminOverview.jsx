import { useEffect, useState } from 'react'
import { requestSchoolRecords } from '../../api/school-records.js'
import { academicYears, classrooms, homeroom, students, teachers } from '../../navigation.js'
import Icon from '../shared/Icon.jsx'
import './AdminOverview.css'

const number = new Intl.NumberFormat('vi-VN')
const percent = new Intl.NumberFormat('vi-VN', { style: 'percent', maximumFractionDigits: 1 })
const dateLabel = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'full', timeZone: 'UTC' })
const shortDate = new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', timeZone: 'UTC' })
const totalAttendance = ({ present, excused, unexcused }) => present + excused + unexcused
const attendanceTypes = [
  ['present', 'Có mặt'], ['excused', 'Vắng có phép'], ['unexcused', 'Vắng không phép'],
]

function OverviewHeader({ data, onRefresh, loading }) {
  return (
    <header className="admin-overview-hero">
      <div>
        <p><Icon name="calendar" /> {data?.today ? dateLabel.format(new Date(data.today)) : 'Quản lý trường THPT'}</p>
        <h1>Tổng quan nhà trường</h1>
        {data?.year && <span>Năm học {data.year.code}</span>}
      </div>
      <button type="button" onClick={onRefresh} disabled={loading}>Làm mới</button>
    </header>
  )
}

function Rate({ value, total, label, description, tone }) {
  const ratio = total ? value / total : 0
  return (
    <section className={`admin-overview-rate ${tone}`}>
      <div className="admin-overview-ring"
        style={{ '--progress': `${ratio * 100}%` }}>
        <strong>{total ? percent.format(ratio) : '—'}</strong>
      </div>
      <div><h2>{label}</h2><p>{description}</p></div>
    </section>
  )
}

function AttendanceChart({ today, data }) {
  const byDay = new Map(data.trend.map((row) => [row.day, row]))
  const [selectedDay, setSelectedDay] = useState('')
  const series = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(`${today}T00:00:00Z`)
    date.setUTCDate(date.getUTCDate() - 6 + index)
    const day = date.toISOString().slice(0, 10)
    return byDay.get(day) || { day, present: 0, excused: 0, unexcused: 0 }
  })
  const max = Math.max(1, ...series.map(totalAttendance))
  const selected = series.find(({ day }) => day === selectedDay) || series.at(-1)
  return (
    <section className="admin-overview-panel">
      <header><h2>Chuyên cần 7 ngày</h2><span>Buổi đã chốt</span></header>
      {data.trend.length ? <>
        <div className="admin-overview-chart" aria-label="Lượt điểm danh theo ngày">
          {series.map((row) => (
            <button type="button" key={row.day} aria-pressed={selected.day === row.day}
              aria-label={`${shortDate.format(new Date(row.day))}, ${totalAttendance(row)} lượt đã chốt`}
              onClick={() => setSelectedDay(row.day)}>
              <span className="admin-overview-bar" aria-hidden="true">
                {attendanceTypes.map(([key]) => <i key={key} className={key}
                  style={{ height: `${row[key] / max * 100}%` }} />)}
              </span>
              <span>{shortDate.format(new Date(row.day))}</span>
            </button>
          ))}
        </div>
        <ul className="admin-overview-legend" aria-label="Số lượt ngày đã chọn">
          {attendanceTypes.map(([key, label]) => (
            <li key={key}><i className={key} />{label} <strong>{number.format(selected[key])}</strong></li>
          ))}
        </ul>
      </> : <p className="admin-overview-empty">Chưa có kết quả điểm danh đã chốt trong 7 ngày qua.</p>}
    </section>
  )
}

function TaskList({ tasks }) {
  const groups = [
    ['Lớp chưa điểm danh', 'clipboard', tasks.planned, 'brick'],
    ['Lớp chưa chốt điểm danh', 'clock', tasks.open, 'amber'],
    ['Học sinh chưa được xếp lớp', 'users', tasks.unassigned, 'blue', students.href],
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
  const stats = [
    ['Tổng học sinh', data.counts.students, 'Đang thuộc lớp', 'users', 'blue', students.href],
    ['Tổng giáo viên', data.counts.teachers, 'Có phân công chủ nhiệm', 'user', 'teal', teachers.href],
    ['Tổng lớp học', data.counts.classrooms, 'Trong năm học', 'layers', 'amber', classrooms.href],
  ]
  const today = data.todaySessions
  return (
    <>
      {data.asOf !== data.today && <p className="admin-overview-empty">
        Sĩ số và phân công tính tại ngày {shortDate.format(new Date(data.asOf))} của năm học đã chọn.
      </p>}
      <div className="admin-overview-stats">
        {stats.map(([label, count, detail, icon, tone, href]) => (
          <a className={`admin-overview-stat ${tone}`} key={label} href={href}>
            <i className="admin-overview-icon"><Icon name={icon} /></i>
            <div><span>{label}</span><strong>{number.format(count)}</strong><small>{detail}</small></div>
          </a>
        ))}
      </div>
      <div className="admin-overview-rates">
        <Rate label="Tỷ lệ chuyên cần" value={data.attendance.present} total={totalAttendance(data.attendance)}
          description={totalAttendance(data.attendance)
            ? `${number.format(data.attendance.present)}/${number.format(totalAttendance(data.attendance))} lượt có mặt trong các buổi đã chốt`
            : 'Chưa có kết quả điểm danh đã chốt trong năm học'} tone="teal" />
        <Rate label="Tỷ lệ điểm danh hôm nay" value={today.recorded} total={today.total}
          description={today.total ? `${today.recorded}/${today.total} buổi đã ghi nhận · ${today.locked} buổi đã chốt`
            : 'Hôm nay chưa có buổi điểm danh theo lịch'} tone="blue" />
      </div>
      <div className="admin-overview-work">
        <AttendanceChart today={data.today} data={data.attendance} />
        <TaskList tasks={data.tasks} />
      </div>
      <section className="admin-overview-panel">
        <header><h2>Phân bố theo khối</h2><a href={classrooms.href}>Quản lý lớp học</a></header>
        <div className="admin-overview-grades">
          {data.grades.map(({ grade, classrooms: count, students: size }) => (
            <div key={grade}><strong>Khối {grade}</strong><span>{number.format(size)} học sinh · {number.format(count)} lớp</span>
              <progress max={Math.max(1, ...data.grades.map((row) => row.students))} value={size}
                aria-label={`Sĩ số khối ${grade}`} />
            </div>
          ))}
        </div>
      </section>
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
