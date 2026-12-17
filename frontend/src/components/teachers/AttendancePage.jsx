import { useEffect, useRef, useState } from 'react'
import { requestSchoolRecords } from '../../api/school-records.js'
import { defaultClassDate } from '../classrooms/school-date.js'
import Icon from '../shared/Icon.jsx'
import AttendancePanel from './AttendancePanel.jsx'
import './HomeroomPage.css'
import './AttendancePage.css'

function useRows(path) {
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    if (!path) return
    const controller = new AbortController()
    const { signal } = controller
    requestSchoolRecords(path, { signal })
      .then(rows => { if (!signal.aborted) setResult({ path, rows }) })
      .catch(error => { if (!signal.aborted) setResult({ path, error: error.message }) })
    return () => controller.abort()
  }, [path, attempt])
  if (!path) return { rows: [] }
  if (result?.path !== path) return { rows: [], message: <p role="status">Đang tải…</p> }
  if (result.error) return { rows: [], message: <div role="alert">{result.error}
    <button type="button" onClick={() => { setResult(null); setAttempt(attempt + 1) }}>Thử lại</button>
  </div> }
  return result
}

function assigned(row, date) {
  return row.startDate <= date && date <= row.yearEndDate && (!row.endDate || date < row.endDate)
}

export default function AttendancePage({ canManage }) {
  const panel = useRef(null)
  const [scope, setScope] = useState({ grade: 10, period: 'AM', classId: '' })
  const { grade, period } = scope
  const source = useRows(canManage ? '/academic-years' : '/homeroom-assignments')
  const year = canManage && (source.rows.find(row => String(row.id) === scope.yearId)
    ?? source.rows.find(row => row.designated) ?? source.rows[0])
  const [today] = useState(() => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date()))
  const date = scope.date ?? (canManage ? defaultClassDate(year) : today)
  const classes = useRows(year && date ? `/academic-years/${year.id}/classes?date=${date}` : '')
  const options = canManage ? classes.rows.filter(row => Number(row.grade) === grade)
    : source.rows.filter(row => assigned(row, date)).map(row => ({ id: row.classroomId, code: row.classroomCode }))
  const selected = !canManage && options.length === 1 ? options[0] : options.find(row => String(row.id) === scope.classId)
  const message = source.message || classes.message

  function change(patch) {
    if (Object.keys(patch).every(key => patch[key] === scope[key])) return
    if (panel.current && !panel.current.allowChange()) return
    setScope({ ...scope, ...patch })
  }

  const classPicker = <label>Lớp
    <select value={selected?.id ?? ''} disabled={!options.length}
      onChange={event => change({ classId: event.target.value })}>
      <option value="" disabled>Chọn lớp</option>
      {options.map(row => <option key={row.id} value={row.id}>{row.code}</option>)}
    </select>
  </label>

  return (
    <section className="academic-years classrooms homeroom attendance-page">
      <div className="records-layout">
        <header className="classrooms-heading"><h1><Icon name="clipboard" /> Quản lý điểm danh</h1></header>
        <div className="homeroom-controls attendance-scope">
          {canManage && <label>Năm học
            <select value={year?.id ?? ''} onChange={event => change({ yearId: event.target.value, date: undefined, classId: '' })}>
              {source.rows.map(row => <option key={row.id} value={row.id}>{row.code}</option>)}
            </select>
          </label>}
          <label>Ngày điểm danh
            <input type="date" value={date} min={year?.startDate} max={year?.endDate} disabled={canManage && !year}
              onChange={event => {
                const next = event.target.value
                if (next !== date && event.target.validity.valid) change({ date: next, classId: '' })
              }} />
          </label>
          {!canManage && classPicker}
          <div className="homeroom-grades" role="group" aria-label="Buổi học">
            {['AM', 'PM'].map(value => <button type="button" key={value} aria-pressed={period === value}
              onClick={() => change({ period: value })}>{value === 'AM' ? 'Buổi sáng' : 'Buổi chiều'}</button>)}
          </div>
          {canManage && <>
            <div className="homeroom-grades" role="group" aria-label="Khối">
              {[10, 11, 12].map(value => <button type="button" key={value} aria-pressed={grade === value}
                onClick={() => grade !== value && change({ grade: value, classId: '' })}>Khối {value}</button>)}
            </div>
            {classPicker}
          </>}
        </div>
        {message || (!date ? <p>Chọn ngày điểm danh.</p> : !options.length ? <p>Không có lớp phù hợp.</p> :
          selected && <AttendancePanel ref={panel} key={`${year?.id}:${selected.id}:${date}:${period}`}
            classroomId={selected.id} date={date} period={period} isAdmin={canManage} />)}
      </div>
    </section>
  )
}
