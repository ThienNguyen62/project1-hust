import { useEffect, useImperativeHandle, useState } from 'react'
import { getAttendanceHistory, getAttendanceScope, updateAttendance } from '../../api/school-records.js'
import PaginatedTable from '../shared/PaginatedTable.jsx'

const schoolDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' })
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

const marks = [
  { code: 'P', letter: 'C', label: 'Có mặt' },
  { code: 'U', letter: 'K', label: 'Vắng không phép' },
  { code: 'E', letter: 'P', label: 'Vắng có phép' },
]

function warnBeforeUnload(event) {
  event.preventDefault()
  event.returnValue = true
}

export default function AttendancePanel({ ref, classroomId, date, period, isAdmin }) {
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
  const future = current?.isFuture
  const open = !['LOCKED', 'CANCELLED'].includes(sessionStatus)
  const editable = current?.canWrite && open && !future
  const canLock = current?.canLock && open && !future
  const showInput = editable || (future && open)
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
      .then((data) => {
        if (!signal.aborted) setResult({ key, ...data, isFuture: data.isFuture ?? (date > schoolDate.format(new Date())) })
      })
      .catch((error) => { if (!signal.aborted) setResult({ key, error: error.message }) })
    return () => controller.abort()
  }, [classroomId, date, period, key])

  const dirty = entries.length > 0
  function allowChange() {
    return !busy && (!dirty || window.confirm('Bỏ các thay đổi điểm danh chưa lưu?'))
  }

  useEffect(() => {
    if (!dirty && !busy) return
    window.addEventListener('beforeunload', warnBeforeUnload)
    return () => window.removeEventListener('beforeunload', warnBeforeUnload)
  }, [dirty, busy])

  useImperativeHandle(ref, () => ({
    allowChange,
    allowUnload: () => window.removeEventListener('beforeunload', warnBeforeUnload),
  }))

  const students = current?.students ?? []
  const statusOf = student => draft[student.id]?.status ?? student.status
  const counts = { P: 0, U: 0, E: 0, missing: 0 }
  for (const student of students) counts[statusOf(student) || 'missing']++

  function fillPresent() {
    if (!editable || busy) return
    const next = { ...draft }
    for (const student of students) {
      if (!statusOf(student)) next[student.id] = { status: 'P', note: draft[student.id]?.note ?? student.note ?? '' }
    }
    setDraft(next)
  }

  function changeScope(update, value) {
    if (!allowChange()) return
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
    if (future && action !== 'unlock') return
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
      {message && <p role="status" className="homeroom-message">{message}</p>}
      {failure && <p role="alert" className="homeroom-empty">{failure}</p>}
      {!date && <p className="homeroom-empty">Chọn ngày điểm danh.</p>}
      {date && !current && <p role="status" className="homeroom-empty">Đang tải điểm danh…</p>}
      {current?.error && <div className="homeroom-empty">
        <p role="alert">{current.error}</p>
        <button type="button" onClick={() => setAttempt((value) => value + 1)}>Thử lại</button>
      </div>}
      {current?.students && <>
        {future && <p role="status" className="homeroom-message">
          Ngày tương lai theo giờ Việt Nam. Bạn có thể xem danh sách, nhưng chưa thể nhập, lưu hoặc chốt điểm danh.
        </p>}
        <p role="status" className="homeroom-empty">
          {sessionStatuses[sessionStatus] || 'Chưa có buổi điểm danh.'}
        </p>
        <dl className="attendance-stats" aria-live="polite">
          <div><dt>Sĩ số</dt><dd>{students.length}</dd></div>
          {marks.map(mark => <div key={mark.code} data-mark={mark.code}>
            <dt>{mark.label}</dt><dd>{counts[mark.code]}</dd>
          </div>)}
          <div><dt>Chưa điểm danh</dt><dd>{counts.missing}</dd></div>
        </dl>
        <div className="attendance-tools">
          {marks.map(mark => <span key={mark.code} data-mark={mark.code}>{mark.letter} – {mark.label}</span>)}
          {showInput && <button type="button" disabled={!editable || busy || !counts.missing} onClick={fillPresent}>Điểm danh tự động</button>}
        </div>
        {students.length ? <PaginatedTable className="homeroom-table attendance-grid" rows={students} filterKey={key}>
          {shown => <table aria-label="Kết quả điểm danh">
            <thead><tr><th>STT</th><th>Họ và tên</th><th className="attendance-note">Ghi chú</th>
              {marks.map(mark => <th key={mark.code} data-mark={mark.code}>{mark.letter}</th>)}
            </tr></thead>
            <tbody>{shown.map(student => {
              const { id, name, code, status, note } = student
              const text = draft[id]?.note ?? note ?? ''
              return <tr key={id}>
                <td>{students.indexOf(student) + 1}</td>
                <th scope="row" title={code}>{name}</th>
                <td className="attendance-note">
                  {showInput ? <input type="text" aria-label={`Ghi chú ${code}`} disabled={!editable || busy}
                    maxLength={500} value={text} placeholder="Nhập ghi chú"
                    onChange={event => changeStudent(student, 'note', event.target.value)} /> : text || '—'}
                </td>
                {marks.map(mark => <td key={mark.code} data-mark={mark.code}>
                  <input type="checkbox" checked={statusOf(student) === mark.code} disabled={!editable || busy}
                    aria-label={`${mark.label} · ${name} · ${code}`}
                    onChange={event => changeStudent(student, 'status', event.target.checked ? mark.code : status ?? '')} />
                </td>)}
              </tr>
            })}</tbody>
          </table>}
        </PaginatedTable> : <p>Không có học sinh trong lớp vào ngày này.</p>}
        <div className="homeroom-controls homeroom-actions">
          {showInput && current.students.length > 0 &&
            <button type="button" disabled={!editable || busy || !entries.length} onClick={() => submit('results')}>Lưu điểm danh</button>}
          {(canLock || (future && open)) && current.students.length > 0 &&
            <button type="button" disabled={!canLock || busy || Boolean(entries.length)} onClick={() => submit('lock')}>Chốt buổi</button>}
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
