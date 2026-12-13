import { useEffect, useState } from 'react'
import { listHomeroomStudents, requestSchoolRecords } from '../../api/school-records.js'
import { defaultClassDate, displaySchoolDate } from '../classrooms/school-date.js'
import Icon from '../shared/Icon.jsx'
import PaginatedTable from '../shared/PaginatedTable.jsx'
import HomeroomDialog from './HomeroomDialog.jsx'
import AttendancePanel from './AttendancePanel.jsx'
import './HomeroomPage.css'

function History({ rows, onReplace }) {
  if (!rows.length) return <p className="homeroom-empty">Chưa có lịch sử phân công.</p>
  return (
    <ol className="homeroom-history">
      {rows.map((row) => (
        <li key={row.id}>
          <strong>{row.teacherName}</strong>
          <span>{row.teacherCode}</span>
          <p>Từ {displaySchoolDate(row.startDate)} {row.endDate
            ? `đến trước ${displaySchoolDate(row.endDate)}` : 'đến hết năm học'}</p>
          {onReplace && <button type="button" className="homeroom-link" onClick={() => onReplace(row)}>
            Thay từ phân công này
          </button>}
        </li>
      ))}
    </ol>
  )
}

function HomeroomStudents({ assignment }) {
  const { classroomId, startDate, yearEndDate } = assignment
  const [date, setDate] = useState(startDate)
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const requestKey = `${date}:${attempt}`
  const current = result?.key === requestKey ? result : null

  useEffect(() => {
    if (!date) return
    const controller = new AbortController()
    const { signal } = controller
    listHomeroomStudents(classroomId, date, signal)
      .then((students) => { if (!signal.aborted) setResult({ key: requestKey, students }) })
      .catch((error) => { if (!signal.aborted) setResult({ key: requestKey, error: error.message }) })
    return () => controller.abort()
  }, [classroomId, date, requestKey])

  return (
    <div>
      <div className="homeroom-controls">
        <label>Ngày xem học sinh
          <input type="date" value={date} min={startDate} max={yearEndDate}
            onChange={(event) => {
              setDate(event.target.value)
              setResult(null)
            }} />
        </label>
      </div>
      {!date ? <p className="homeroom-empty">Chọn ngày để xem danh sách.</p>
        : !current ? <p role="status" className="homeroom-empty">Đang tải danh sách học sinh…</p>
          : current.error ? <div className="homeroom-empty">
            <p role="alert">{current.error}</p>
            <button type="button" onClick={() => setAttempt((value) => value + 1)}>Thử lại</button>
          </div>
            : current.students.length ? <PaginatedTable className="homeroom-table" rows={current.students}>
              {(shown) => <table aria-label="Danh sách học sinh">
                <thead><tr>
                  <th scope="col">Mã học sinh</th>
                  <th scope="col">Họ và tên</th>
                  <th scope="col">Ngày sinh</th><th scope="col">Giới tính</th>
                </tr></thead>
                <tbody>{shown.map(({ id, code, name, birthDate, gender }) => (
                  <tr key={id}>
                    <td>{code}</td>
                    <td>{name}</td>
                    <td>{birthDate ? displaySchoolDate(birthDate) : '—'}</td>
                    <td>{gender || '—'}</td>
                  </tr>
                ))}</tbody>
              </table>}
            </PaginatedTable> : <p className="homeroom-empty">Không có học sinh để hiển thị vào ngày đã chọn.</p>}
    </div>
  )
}

export default function HomeroomPage({ canManage, permissions = [] }) {
  const [history, setHistory] = useState([])
  const [years, setYears] = useState([])
  const [yearId, setYearId] = useState('')
  const [date, setDate] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [attendanceId, setAttendanceId] = useState(null)
  const [snapshot, setSnapshot] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [dialog, setDialog] = useState(null)
  const chosenYear = years.find(({ id }) => String(id) === yearId)
  const viewDate = date || defaultClassDate(chosenYear)
  const viewKey = `${yearId}:${viewDate}:${attempt}`
  const classes = snapshot?.key === viewKey ? snapshot.rows : []
  const waitingForClasses = canManage && chosenYear && snapshot?.key !== viewKey
  const keyword = search.trim().toLocaleLowerCase('vi')
  const matches = (...values) => values.some((value) => value?.toLocaleLowerCase('vi').includes(keyword))
  const teacherYears = [...new Set(history.map((row) => row.yearCode))]
  const teacherRows = history.filter((row) => (!yearId || row.yearCode === yearId) &&
    matches(row.classroomCode, row.classroomName))
  const visible = classes.filter((row) =>
    (!status || (status === 'assigned') === Boolean(row.homeroomAssignmentId)) &&
    matches(row.code, row.name, row.teacher, row.teacherCode))
  const assigned = classes.filter((row) => row.homeroomAssignmentId).length
  const selected = classes.find(({ id }) => id === selectedId)
  const attendanceClass = classes.find(({ id }) => id === attendanceId)
  const selectedHistory = history.filter((row) => row.classroomId === selected?.id)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    Promise.all([
      requestSchoolRecords('/homeroom-assignments', { signal }),
      canManage ? requestSchoolRecords('/academic-years', { signal }) : Promise.resolve([]),
    ]).then(([rows, yearRows]) => {
      if (signal.aborted) return
      setHistory(rows)
      setYears(yearRows)
      if (canManage) setYearId((current) => (
        yearRows.some(({ id }) => String(id) === current) ? current : String((yearRows.find(y => y.designated) ?? yearRows[0])?.id ?? '')
      ))
    }).catch((failure) => { if (!signal.aborted) setError(failure.message) })
      .finally(() => { if (!signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [canManage, attempt])

  useEffect(() => {
    if (!canManage || !viewDate) return
    const controller = new AbortController()
    const { signal } = controller
    requestSchoolRecords(`/academic-years/${yearId}/classes?date=${viewDate}`, { signal })
      .then((rows) => { if (!signal.aborted) setSnapshot({ key: viewKey, rows }) })
      .catch((failure) => { if (!signal.aborted) setSnapshot({ key: viewKey, rows: [], error: failure.message }) })
    return () => controller.abort()
  }, [canManage, yearId, viewDate, viewKey])

  function reload() {
    setError('')
    setLoading(true)
    setAttempt((previous) => previous + 1)
  }

  function openDialog(classroom, source = null) {
    setDialog({
      source, initialDate: viewDate,
      classroom: {
        ...classroom, yearId: chosenYear.id, yearCode: chosenYear.code,
        startDate: chosenYear.startDate, endDate: chosenYear.endDate,
      },
    })
  }

  const loadError = error || (snapshot?.key === viewKey && snapshot.error)

  return (
    <section className="academic-years classrooms homeroom" aria-labelledby="homeroom-heading">
      <div className="records-layout">
        <header className="classrooms-heading">
          <h1 id="homeroom-heading"><Icon name="clipboard" /> {canManage ? 'Phân công chủ nhiệm' : 'Lớp tôi phụ trách'}</h1>
        </header>
        <div className="homeroom-controls">
          <label>Năm học
            <select value={yearId} onChange={(event) => {
              setYearId(event.target.value)
              setDate('')
              setSelectedId(null)
              setAttendanceId(null)
            }}>
              {!canManage && <option value="">Tất cả năm học</option>}
              {canManage ? years.map(({ id, code }) => <option key={id} value={id}>{code}</option>)
                : teacherYears.map((code) => <option key={code} value={code}>{code}</option>)}
            </select>
          </label>
          {canManage && <>
            <label>Ngày xem
              <input type="date" value={viewDate} min={chosenYear?.startDate} max={chosenYear?.endDate}
                disabled={!chosenYear} onChange={(event) => {
                  const next = event.target.value
                  if (next >= chosenYear.startDate && next <= chosenYear.endDate) setDate(next)
                }} />
            </label>
            <label>Trạng thái
              <select value={status} onChange={(event) => setStatus(event.target.value)}>
                <option value="">Tất cả lớp</option>
                <option value="assigned">Đã có GVCN</option>
                <option value="unassigned">Chưa phân công</option>
              </select>
            </label>
          </>}
          <label>Tìm kiếm
            <input type="search" placeholder={canManage ? 'Mã lớp hoặc tên giáo viên' : 'Mã lớp hoặc tên lớp'}
              value={search} onChange={(event) => setSearch(event.target.value)} />
          </label>
        </div>
        {notice && <p role="status" className="homeroom-message">{notice}</p>}
        {loadError && <div><p role="alert">{loadError}</p><button type="button" onClick={reload}>Thử lại</button></div>}
        {(loading || waitingForClasses) && !loadError && <p role="status">Đang tải phân công…</p>}
        {!loading && !waitingForClasses && !loadError && (canManage ? <>
          {chosenYear && <dl className="homeroom-overview">
            <div><dt>Tổng số lớp</dt><dd>{classes.length}</dd></div>
            <div><dt>Đã có GVCN</dt><dd>{assigned}</dd></div>
            <div><dt>Chưa phân công</dt><dd>{classes.length - assigned}</dd></div>
          </dl>}
          <div className={selected ? 'homeroom-workspace has-history' : 'homeroom-workspace'}>
            <div className="homeroom-panel">
              <header><h2>Danh sách lớp</h2><span>{visible.length} lớp</span></header>
              {visible.length ? <PaginatedTable className="homeroom-table" rows={visible}
                filterKey={`${viewKey}:${status}:${keyword}`}>
                {(shown) => <table>
                  <thead><tr><th scope="col">Lớp</th><th scope="col">GVCN theo ngày</th><th scope="col">Thao tác</th></tr></thead>
                  <tbody>{shown.map((row) => {
                    const assignment = history.find(({ id }) => id === row.homeroomAssignmentId)
                    return (
                      <tr key={row.id}>
                        <td><strong>{row.code}</strong><small>{row.name}</small></td>
                        <td>{row.teacher ? <><strong>{row.teacher}</strong><small>{row.teacherCode}</small></>
                          : <span className="homeroom-unassigned">Chưa phân công</span>}</td>
                        <td className="homeroom-actions">
                          {(!row.homeroomAssignmentId || assignment) && <button type="button"
                            onClick={() => openDialog(row, assignment)}>{assignment ? 'Thay GVCN' : 'Phân công'}</button>}
                          <button type="button" className="homeroom-link" aria-expanded={selectedId === row.id}
                            onClick={() => setSelectedId(selectedId === row.id ? null : row.id)}>Lịch sử</button>
                          <button type="button" className="homeroom-link" aria-expanded={attendanceId === row.id}
                            onClick={() => setAttendanceId(attendanceId === row.id ? null : row.id)}>Điểm danh</button>
                        </td>
                      </tr>
                    )
                  })}</tbody>
                </table>}
              </PaginatedTable> : <p className="homeroom-empty">{chosenYear ? 'Không có lớp phù hợp.' : 'Chưa có năm học.'}</p>}
            </div>
            {selected && <aside className="homeroom-panel" aria-label={`Lịch sử lớp ${selected.code}`}>
              <header><h2>Lịch sử · {selected.code}</h2>
                <button type="button" className="homeroom-link" onClick={() => setSelectedId(null)}>Đóng</button>
              </header>
              <History rows={selectedHistory} onReplace={(row) => openDialog(selected, row)} />
            </aside>}
          </div>
          {attendanceClass && <div className="homeroom-panel">
            <header><h2>Điểm danh · {attendanceClass.code}</h2></header>
            <AttendancePanel key={attendanceClass.id} classroomId={attendanceClass.id} minDate={chosenYear.startDate}
              maxDate={chosenYear.endDate} initialDate={viewDate} isAdmin />
          </div>}
        </> : <div className="homeroom-teacher-history">
          {teacherRows.length ? teacherRows.map((row) => (
            <article className="homeroom-panel" key={row.id}>
              <header><h2>{row.classroomCode} · {row.classroomName}</h2><span>{row.yearCode}</span></header>
              <History rows={[row]} />
              <div className="homeroom-controls">
                {permissions.includes('students.read') && <button type="button" className="homeroom-link" aria-expanded={selectedId === row.id}
                  onClick={() => {
                    setAttendanceId(null)
                    setSelectedId(selectedId === row.id ? null : row.id)
                  }}>
                  {selectedId === row.id ? 'Ẩn danh sách học sinh' : 'Xem danh sách học sinh'}
                </button>}
                {permissions.includes('attendance.read') && <button type="button" className="homeroom-link" aria-expanded={attendanceId === row.id}
                  onClick={() => {
                    setSelectedId(null)
                    setAttendanceId(attendanceId === row.id ? null : row.id)
                  }}>
                  {attendanceId === row.id ? 'Đóng điểm danh' : 'Điểm danh'}
                </button>}
              </div>
              {selectedId === row.id && <HomeroomStudents assignment={row} />}
              {attendanceId === row.id && <AttendancePanel classroomId={row.classroomId} minDate={row.startDate}
                maxDate={row.yearEndDate} initialDate={row.startDate} />}
            </article>
          )) : <p>Không có phân công phù hợp.</p>}
        </div>)}
      </div>
      {dialog && <HomeroomDialog {...dialog} onClose={() => setDialog(null)} onSaved={(message) => {
        setSelectedId(dialog.classroom.id)
        setDialog(null)
        setNotice(message)
        reload()
      }} />}
    </section>
  )
}
