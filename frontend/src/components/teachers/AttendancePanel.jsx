import { useEffect, useState } from 'react'
import { getAttendanceHistory, getAttendanceScope, updateAttendance } from '../../api/school-records.js'
import PaginatedTable from '../shared/PaginatedTable.jsx'

const statuses = { P: 'Có mặt', E: 'Nghỉ có phép', U: 'Nghỉ không phép' }
const sessionStatuses = { PLANNED: 'Đã lên lịch', OPEN: 'Đang mở', LOCKED: 'Đã chốt', CANCELLED: 'Đã hủy' }
const actions = { ATTENDANCE_SAVE: 'Ghi điểm danh', ATTENDANCE_LOCK: 'Chốt buổi', ATTENDANCE_UNLOCK: 'Mở khóa' }
const formatTime = new Intl.DateTimeFormat('vi-VN', {
  dateStyle: 'short', timeStyle: 'medium', timeZone: 'Asia/Ho_Chi_Minh',
})

function describe(result) {
  const status = statuses[result?.status] || sessionStatuses[result?.status] || 'Chưa ghi'
  return result?.note ? `${status} · ${result.note}` : status
}

function History({ classroomId, date, period }) {
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    getAttendanceHistory({ classroomId, date, period }, signal)
      .then((rows) => { if (!signal.aborted) setResult({ rows }) })
      .catch((error) => { if (!signal.aborted) setResult({ error: error.message }) })
    return () => controller.abort()
  }, [classroomId, date, period, attempt])

  if (!result) return <p role="status">Đang tải lịch sử…</p>
  if (result.error) return <div>
    <p role="alert">{result.error}</p>
    <button type="button" onClick={() => { setResult(null); setAttempt((value) => value + 1) }}>Thử lại</button>
  </div>
  if (!result.rows.length) return <p>Chưa có lịch sử điểm danh.</p>
  return (
    <PaginatedTable className="homeroom-table" rows={result.rows}>
      {(shown) => <table aria-label="Lịch sử điểm danh">
        <thead><tr><th>Thời điểm</th><th>Tài khoản</th><th>Thao tác</th><th>Học sinh</th><th>Trước</th><th>Sau</th></tr></thead>
        <tbody>{shown.map(({ id, username, time, action, previous, current }) => (
          <tr key={id}>
            <td>{formatTime.format(new Date(time))}</td><td>{username}</td><td>{actions[action] || action}</td>
            <td>{current?.code ? `${current.code} · ${current.name}` : '—'}</td>
            <td>{describe(previous)}</td><td>{describe(current)}</td>
          </tr>
        ))}</tbody>
      </table>}
    </PaginatedTable>
  )
}

export default function AttendancePanel({ classroomId, minDate, maxDate, initialDate, isAdmin = false }) {
  const [date, setDate] = useState(initialDate)
  const [period, setPeriod] = useState('AM')
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const [draft, setDraft] = useState({})
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [failure, setFailure] = useState('')
  const [showHistory, setShowHistory] = useState(false)
  const [historyRevision, setHistoryRevision] = useState(0)
  const key = `${date}:${period}:${attempt}`
  const current = result?.key === key ? result : null
  const sessionStatus = current?.session?.status
  const editable = current?.canWrite && !['LOCKED', 'CANCELLED'].includes(sessionStatus)
  const canLock = current?.canLock && !['LOCKED', 'CANCELLED'].includes(sessionStatus)
  const entries = (current?.students ?? []).flatMap((student) => {
    const value = draft[student.id]
    if (!value || (value.status === (student.status ?? '') && value.note === (student.note ?? ''))) return []
    return [{ studentId: student.id, enrollmentId: student.enrollmentId, ...value,
      previousStatus: student.status, previousNote: student.note }]
  })

  useEffect(() => {
    if (!date) return
    const controller = new AbortController()
    const { signal } = controller
    getAttendanceScope(classroomId, date, period, signal)
      .then((data) => { if (!signal.aborted) setResult({ key, ...data }) })
      .catch((error) => { if (!signal.aborted) setResult({ key, error: error.message }) })
    return () => controller.abort()
  }, [classroomId, date, period, key])

  function changeScope(update, value) {
    if (entries.length && !window.confirm('Bỏ các thay đổi chưa lưu?')) return
    update(value)
    setDraft({})
    setResult(null)
    setFailure('')
    setMessage('')
    setShowHistory(false)
  }

  function changeStudent(student, field, value) {
    setDraft((previous) => ({
      ...previous,
      [student.id]: { status: student.status ?? '', note: student.note ?? '', ...previous[student.id], [field]: value },
    }))
  }

  async function submit(action) {
    if (action === 'results' && entries.some(({ status }) => !status)) {
      setFailure('Chọn trạng thái cho các học sinh đã nhập ghi chú.')
      return
    }
    if (action === 'lock' && !window.confirm('Chốt buổi điểm danh này?')) return
    if (action === 'unlock' && !window.confirm('Mở khóa buổi điểm danh này?')) return
    setBusy(true)
    setFailure('')
    setMessage('')
    try {
      const data = await updateAttendance(action, { classroomId, date, period }, action === 'results' ? entries : undefined)
      setResult({ key, ...data })
      setDraft({})
      setHistoryRevision((value) => value + 1)
      setMessage({ results: 'Đã lưu điểm danh.', lock: 'Đã chốt buổi điểm danh.', unlock: 'Đã mở khóa buổi điểm danh.' }[action])
    } catch (error) {
      setFailure(error.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section aria-label="Điểm danh">
      <div className="homeroom-controls">
        <label>Ngày điểm danh
          <input type="date" value={date} min={minDate} max={maxDate} disabled={busy}
            onChange={(event) => changeScope(setDate, event.target.value)} />
        </label>
        <label>Buổi
          <select value={period} disabled={busy} onChange={(event) => changeScope(setPeriod, event.target.value)}>
            <option value="AM">Sáng</option><option value="PM">Chiều</option>
          </select>
        </label>
      </div>
      {message && <p role="status" className="homeroom-message">{message}</p>}
      {failure && <p role="alert" className="homeroom-empty">{failure}</p>}
      {!date && <p className="homeroom-empty">Chọn ngày điểm danh.</p>}
      {date && !current && <p role="status" className="homeroom-empty">Đang tải điểm danh…</p>}
      {current?.error && <div className="homeroom-empty">
        <p role="alert">{current.error}</p>
        <button type="button" onClick={() => setAttempt((value) => value + 1)}>Thử lại</button>
      </div>}
      {current?.students && <>
        <p role="status" className="homeroom-empty">
          {sessionStatuses[sessionStatus] || 'Chưa có buổi điểm danh.'}
          {' · '}{current.students.filter(({ status }) => status).length}/{current.students.length} học sinh đã ghi
        </p>
        {!current.canWrite && !current.canLock && <p className="homeroom-empty">Bạn có quyền xem buổi điểm danh này.</p>}
        {current.students.length ? <PaginatedTable className="homeroom-table" rows={current.students} filterKey={key}>
          {(shown) => <table aria-label="Kết quả điểm danh">
            <thead><tr><th>Mã học sinh</th><th>Họ và tên</th><th>Trạng thái</th><th>Ghi chú</th></tr></thead>
            <tbody>{shown.map((student) => {
              const { id, code, name, status, note } = student
              return <tr key={id}>
                <td>{code}</td><td>{name}</td>
                <td>{editable ? <select aria-label={`Trạng thái ${code}`} disabled={busy}
                  value={draft[id]?.status ?? status ?? ''} onChange={(event) => changeStudent(student, 'status', event.target.value)}>
                  <option value="" disabled={Boolean(status)}>Chưa ghi</option>
                  {Object.entries(statuses).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select> : statuses[status] || 'Chưa ghi'}</td>
                <td>{editable ? <input aria-label={`Ghi chú ${code}`} maxLength={500} disabled={busy}
                  value={draft[id]?.note ?? note ?? ''} onChange={(event) => changeStudent(student, 'note', event.target.value)} />
                  : note || '—'}</td>
              </tr>
            })}</tbody>
          </table>}
        </PaginatedTable> : <p className="homeroom-empty">Không có học sinh trong phạm vi buổi.</p>}
        <div className="homeroom-controls homeroom-actions">
          {editable && current.students.length > 0 &&
            <button type="button" disabled={busy || !entries.length} onClick={() => submit('results')}>Lưu điểm danh</button>}
          {canLock && current.students.length > 0 &&
            <button type="button" disabled={busy || Boolean(entries.length)} onClick={() => submit('lock')}>Chốt buổi</button>}
          {isAdmin && sessionStatus === 'LOCKED' &&
            <button type="button" disabled={busy} onClick={() => submit('unlock')}>Mở khóa</button>}
          {current.session && current.canViewHistory && <button type="button" aria-expanded={showHistory} onClick={() => setShowHistory(!showHistory)}>
            {showHistory ? 'Ẩn lịch sử điểm danh' : 'Lịch sử điểm danh'}
          </button>}
          <button type="button" disabled={busy} onClick={() => changeScope(setAttempt, attempt + 1)}>Tải lại</button>
        </div>
        {current.session && current.canViewHistory && showHistory && <History key={`${key}:${historyRevision}`}
          classroomId={classroomId} date={date} period={period} />}
      </>}
    </section>
  )
}
