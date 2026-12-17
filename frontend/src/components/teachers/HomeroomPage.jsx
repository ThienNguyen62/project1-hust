import { useEffect, useState } from 'react'
import { listHomeroomStudents } from '../../api/school-records.js'
import { displaySchoolDate } from '../classrooms/school-date.js'
import PaginatedTable from '../shared/PaginatedTable.jsx'
import HomeroomDialog from './HomeroomDialog.jsx'
import ClassSelection, { History } from './ClassSelection.jsx'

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
  const [dialog, setDialog] = useState(null)

  function openDialog(classroom, chosenYear, viewDate, source = null) {
    setDialog({
      source, initialDate: viewDate,
      classroom: {
        ...classroom, yearId: chosenYear.id, yearCode: chosenYear.code,
        startDate: chosenYear.startDate, endDate: chosenYear.endDate,
      },
    })
  }

  return (
    <ClassSelection canManage={canManage} title={canManage ? 'Phân công chủ nhiệm' : 'Lớp tôi phụ trách'}
      renderActions={({ row, assignment, selectedId, toggle, chosenYear, viewDate }) => <>
        {(!row.homeroomAssignmentId || assignment) && <button type="button"
          onClick={() => openDialog(row, chosenYear, viewDate, assignment)}>{assignment ? 'Thay GVCN' : 'Phân công'}</button>}
        <button type="button" className="homeroom-link" aria-expanded={selectedId === row.id} onClick={toggle}>Lịch sử</button>
      </>}
      renderHistory={({ selected, selectedHistory, chosenYear, viewDate, close }) => (
        <aside className="homeroom-panel" aria-label={`Lịch sử lớp ${selected.code}`}>
          <header><h2>Lịch sử · {selected.code}</h2>
            <button type="button" className="homeroom-link" onClick={close}>Đóng</button>
          </header>
          <History rows={selectedHistory} onReplace={row => openDialog(selected, chosenYear, viewDate, row)} />
        </aside>
      )}
      renderTeacher={({ row, expanded, toggle }) => permissions.includes('students.read') && <>
        <div className="homeroom-controls">
          <button type="button" className="homeroom-link" aria-expanded={expanded} onClick={toggle}>
            {expanded ? 'Ẩn danh sách học sinh' : 'Xem danh sách học sinh'}
          </button>
        </div>
        {expanded && <HomeroomStudents assignment={row} />}
      </>}
      renderDialog={saved => dialog && <HomeroomDialog {...dialog} onClose={() => setDialog(null)} onSaved={message => {
        saved(dialog.classroom.id, message)
        setDialog(null)
      }} />}
    />
  )
}
