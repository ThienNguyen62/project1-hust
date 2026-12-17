import ClassSelection from './ClassSelection.jsx'
import AttendancePanel from './AttendancePanel.jsx'

export default function AttendancePage({ canManage }) {
  return (
    <ClassSelection canManage={canManage} title="Quản lý điểm danh"
      renderActions={({ row, selectedId, toggle }) => (
        <button type="button" className="homeroom-link" aria-expanded={selectedId === row.id} onClick={toggle}>Điểm danh</button>
      )}
      renderPanel={({ selected, chosenYear, viewDate }) => (
        <div className="homeroom-panel">
          <header><h2>Điểm danh · {selected.code}</h2></header>
          <AttendancePanel key={selected.id} classroomId={selected.id} minDate={chosenYear.startDate}
            maxDate={chosenYear.endDate} initialDate={viewDate} isAdmin />
        </div>
      )}
      renderTeacher={({ row, expanded, toggle }) => <>
        <div className="homeroom-controls">
          <button type="button" className="homeroom-link" aria-expanded={expanded} onClick={toggle}>
            {expanded ? 'Đóng điểm danh' : 'Điểm danh'}
          </button>
        </div>
        {expanded && <AttendancePanel classroomId={row.classroomId} minDate={row.startDate}
          maxDate={row.yearEndDate} initialDate={row.startDate} />}
      </>}
    />
  )
}
