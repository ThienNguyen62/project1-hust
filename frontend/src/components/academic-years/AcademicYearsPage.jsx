import { useEffect, useRef, useState } from 'react'
import { deleteAcademicYear, listAcademicYears, saveAcademicYear } from '../../api/academic-years.js'
import './AcademicYearsPage.css'
import { request } from '../../api/management.js'
import Semesters from './Semesters.jsx'
import PaginatedTable from '../shared/PaginatedTable.jsx'

const emptyForm = { startYear: '', startDate: '', endDate: '', note: '', createSemesters: true, copyClasses: false }
const statuses = { upcoming: 'Sắp diễn ra', future: 'Chưa diễn ra', active: 'Đang diễn ra', ended: 'Đã kết thúc' }

const calendar = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' })
const schoolDay = () => calendar.format(new Date())

function deletionReason(year) {
  if (year.designated) return 'Không thể xóa năm hiện hành.'
  return year.classCount ? 'Không thể xóa vì còn ' + year.classCount + ' lớp.' : ''
}

function editProblem(year, code, form, duplicate, today) {
  const { startDate, endDate, note } = form
  if (!code || !startDate || !endDate) return 'Nhập đủ năm bắt đầu và hai ngày hợp lệ.'
  if (startDate.slice(0, 4) !== code.slice(0, 4) || endDate.slice(0, 4) !== code.slice(5) || startDate >= endDate) {
    return 'Ngày bắt đầu và kết thúc phải thuộc hai năm tương ứng trong mã.'
  }
  if (duplicate) return 'Mã năm học đã tồn tại.'
  if ([...note.trim()].length > 500) return 'Ghi chú tối đa 500 ký tự.'
  if (!year || (startDate === year.startDate && endDate === year.endDate && code === year.code)) return ''
  if (year.endDate < today) return 'Năm đã kết thúc, chỉ được sửa ghi chú.'
  if (code !== year.code && (year.startDate <= today || year.classCount || year.semesterCount)) {
    return 'Không thể đổi năm bắt đầu. Hãy mở lại biểu mẫu.'
  }
  for (const { label, firstDay, lastDay, nextDay } of year.limits ?? []) {
    if (startDate > firstDay) return 'Ngày bắt đầu phải từ ' + formatDate(firstDay) + ' trở về trước vì có ' + label + '.'
    if (endDate < lastDay) return 'Ngày kết thúc phải từ ' + formatDate(lastDay) + ' trở đi vì có ' + label + '.'
    if (nextDay && endDate >= nextDay) return 'Trùng lịch xếp lớp khác từ ' + formatDate(nextDay) + '.'
  }
  return ''
}

function nextStart(years, today) {
  return years.reduce((first, { startDate }) =>
    startDate > today && (!first || startDate < first) ? startDate : first, null)
}

function getStatus({ startDate, endDate }, today, next) {
  if (today < startDate) return !next || startDate <= next ? 'upcoming' : 'future'
  return today > endDate ? 'ended' : 'active'
}

function formatDate(date) {
  return date.split('-').reverse().join('/')
}

export default function AcademicYearsPage() {
  const [form, setForm] = useState(emptyForm)
  const [years, setYears] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [notice, setNotice] = useState('')
  const [editing, setEditing] = useState(null)
  const [semesterYear, setSemesterYear] = useState(null)
  const semesterDialog = useRef(null)
  const [deleting, setDeleting] = useState(null)
  const [deleteError, setDeleteError] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const dialog = useRef(null)
  const deleteDialog = useRef(null)
  const [currentFilter, setCurrentFilter] = useState('')
  const [today, setToday] = useState(schoolDay)
  useEffect(() => {
    const refresh = () => setToday(schoolDay())
    const timer = setInterval(refresh, 30000)
    window.addEventListener('focus', refresh)
    return () => {
      clearInterval(timer)
      window.removeEventListener('focus', refresh)
    }
  }, [])
  const startYear = Number(form.startYear)
  const code = Number.isInteger(startYear) && startYear >= 1000 && startYear <= 9998
    ? `${startYear}-${startYear + 1}` : ''
  const ended = Boolean(editing && editing.endDate < today)
  const yearReason = !editing ? '' : ended ? 'Năm học đã kết thúc.'
    : editing.startDate <= today ? 'Năm học đang diễn ra.'
    : editing.semesterCount || editing.classCount ? 'Đã có lớp hoặc học kỳ.' : ''
  const previous = years.find(y => y.code === [startYear - 1, startYear].join('-'))
  const others = years.filter(y => y.id !== editing?.id)
  const problem = editProblem(editing, code, form, others.some(y => y.code === code), today)
  const unchanged = editing && editing.code === code && editing.startDate === form.startDate &&
    editing.endDate === form.endDate && (editing.note || '').trim() === form.note.trim()
  const overlaps = others.filter(y => y.startDate <= form.endDate && form.startDate <= y.endDate)
  const warning = !problem && overlaps.length ? 'Thời gian giao với năm học ' + overlaps.map(y => y.code).join(', ') : ''
  const next = nextStart(years, today)
  const statusOf = year => getStatus(year, today, next)
  const visibleYears = years.filter((year) =>
    year.code.includes(search.trim()) &&
      (!currentFilter || Boolean(year.designated) === (currentFilter === 'yes')) && (!statusFilter || statusOf(year) === statusFilter),
  )
  const ongoing = years.filter((year) => statusOf(year) === 'active')
  const summary = [
    ['Tổng số năm học', years.length],
    ['Đang diễn ra', ongoing.map((year) => year.code).join(', ') || 'Chưa có'],
    ['Sắp diễn ra', years.filter((year) => statusOf(year) === 'upcoming').length],
    [statuses.future, years.filter(year => statusOf(year) === 'future').length],
    ['Đã kết thúc', years.filter((year) => statusOf(year) === 'ended').length],
  ]

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const data = await listAcademicYears(controller.signal)
        if (!controller.signal.aborted) {
          setYears(data)
          setLoadError('')
        }
      } catch (error) {
        if (!controller.signal.aborted) setLoadError(error.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [attempt, today])

  function retryLoad() {
    setLoading(true)
    setLoadError('')
    setAttempt((previous) => previous + 1)
  }

  function updateField(event) {
    setSaveError('')
    const { name, value, checked, type } = event.target
    if (name === 'startYear') {
      const year = Number(value)
      const valid = Number.isInteger(year) && year >= 1000 && year <= 9998
      setForm(old => ({ ...old, startYear: value, copyClasses: false,
        startDate: valid ? year + '-09-01' : '', endDate: valid ? (year + 1) + '-05-31' : '' }))
      return
    }
    setForm((previous) => ({ ...previous, [name]: type === 'checkbox' ? checked : value }))
  }

  function openForm(year = null) {
    setEditing(year)
    setForm(year ? {
      startYear: year.code.slice(0, 4), startDate: year.startDate, endDate: year.endDate,
      note: year.note || '', createSemesters: false, copyClasses: false,
    } : emptyForm)
    setSaveError('')
    dialog.current.showModal()
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (saving || loading || loadError || unchanged || problem) return
    if (warning && !window.confirm(warning + '. Bạn vẫn muốn lưu?')) return
    setSaveError('')
    setNotice('')
    setSaving(true)

    try {
      const { startDate, endDate, note, createSemesters, copyClasses } = form
      const year = await saveAcademicYear({ code, startDate, endDate, note, createSemesters,
        copyClasses, confirmed: overlaps.map(y => y.code) }, editing?.id)
      dialog.current?.close()
      setNotice(editing ? `Đã cập nhật năm học ${year.code}.` :
        `Đã tạo năm học ${year.code}${year.semesterCount ? ' và hai học kỳ' : ''}.`)
      retryLoad()
    } catch (error) {
      setSaveError(error.message)
    } finally {
      setSaving(false)
    }
  }

  function confirmDeletion(year) {
    setDeleting(year)
    setDeleteError('')
    deleteDialog.current.showModal()
  }

  async function handleDelete(event) {
    event.preventDefault()
    if (!deleting || saving) return
    setSaving(true)
    setDeleteError('')
    setNotice('')
    try {
      await deleteAcademicYear(deleting.id)
      retryLoad()
      deleteDialog.current?.close()
      setNotice(`Đã xóa năm học ${deleting.code}.`)
    } catch (error) {
      setDeleteError(error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="academic-years" aria-labelledby="academic-years-heading">
      <header className="academic-years-header">
        <h1 id="academic-years-heading">Quản lý năm học</h1>
        <button type="button" onClick={() => openForm()} disabled={loading || Boolean(loadError)}>
          + Thêm năm học
        </button>
      </header>

      {!loading && !loadError && (
        <dl className="academic-years-summary">
          {summary.map(([label, value]) => (
            <div className="academic-years-card" key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      )}
      {notice && <p role="status">{notice}</p>}

      <dialog ref={dialog} className="academic-years-dialog" aria-labelledby="academic-year-form-title"
        onCancel={(event) => { if (saving) event.preventDefault() }}>
      <form onSubmit={handleSubmit}>
        <h2 id="academic-year-form-title">{editing ? 'Sửa năm học' : 'Thêm năm học'}</h2>
        <fieldset disabled={saving}>
          <div className="academic-years-fields">
            <label>Năm bắt đầu
              <input name="startYear" aria-describedby={yearReason ? 'year-start-help' : undefined} disabled={Boolean(yearReason)} type="number" min="1000" max="9998" step="1"
                value={form.startYear} onChange={updateField} required />
            </label>
            <label>Tên năm học<input value={code} disabled aria-describedby="year-name-help" /></label>
            <label>Ngày bắt đầu<input name="startDate" type="date" disabled={ended} aria-describedby={ended ? 'year-date-help' : undefined}
              min={code ? startYear + '-01-01' : undefined} max={code ? startYear + '-12-31' : undefined}
              value={form.startDate} onChange={updateField} required /></label>
            <label>Ngày kết thúc<input name="endDate" type="date" disabled={ended} aria-describedby={ended ? 'year-date-help' : undefined}
              min={code ? (startYear + 1) + '-01-01' : undefined} max={code ? (startYear + 1) + '-12-31' : undefined}
              value={form.endDate} onChange={updateField} required /></label>
          </div>
          <p id="year-name-help">Tên năm học tự sinh từ năm bắt đầu.</p>
          {yearReason && <p id="year-start-help">Không thể đổi năm bắt đầu. {yearReason}</p>}
          {ended && <p id="year-date-help">Ngày bắt đầu và kết thúc đã khóa vì năm học đã kết thúc.</p>}
          {problem && (editing || form.startYear) && <p role="alert">{problem}</p>}
          {warning && <p className="year-warning" role="alert">{warning}</p>}
          {!editing && previous?.classCount > 0 && (
            <label className="academic-years-checkbox">
              <input name="copyClasses" type="checkbox" checked={form.copyClasses} onChange={updateField} />
              Sao chép {previous.classCount} lớp từ {previous.code} (chỉ mã, tên và khối)
            </label>
          )}
          <p>Trạng thái theo ngày: {form.startDate && form.endDate && form.startDate < form.endDate
            ? statuses[getStatus(form, today, nextStart(others, today))] : 'Chưa xác định'}</p>
          {!editing && <label className="academic-years-checkbox">
            <input name="createSemesters" type="checkbox" checked={form.createSemesters}
              onChange={updateField} />
            Tự động tạo hai học kỳ
          </label>}
          {!editing && form.createSemesters && <p>Khoảng ngày được chia thành hai học kỳ liên tiếp, gần bằng nhau.</p>}
          <label className="academic-years-note">Ghi chú
            <textarea name="note" rows="3" maxLength={500} value={form.note} onChange={updateField} />
          </label>
          <div className="academic-years-actions">
            <button type="button" onClick={() => dialog.current.close()}>Hủy</button>
            <button type="submit" disabled={Boolean(unchanged || problem || loading || loadError)}>{saving ? 'Đang lưu…' : 'Lưu'}</button>
          </div>
        </fieldset>
        {saveError && <p role="alert">{saveError}</p>}
      </form>
      </dialog>

      <dialog ref={deleteDialog} className="academic-years-dialog" aria-labelledby="delete-year-title"
        onCancel={(event) => { if (saving) event.preventDefault() }}>
        <form onSubmit={handleDelete}>
          <h2 id="delete-year-title">Xóa năm học {deleting?.code}?</h2>
          <p>Xóa vĩnh viễn năm học và {deleting?.semesterCount} học kỳ. Không thể hoàn tác.</p>
          {deleteError && <p role="alert">{deleteError}</p>}
          <div className="academic-years-actions">
            <button type="button" disabled={saving} onClick={() => deleteDialog.current.close()}>Hủy</button>
            <button type="submit" disabled={saving}>{saving ? 'Đang xóa…' : 'Xóa năm học'}</button>
          </div>
        </form>
      </dialog>

      <dialog ref={semesterDialog} className="academic-years-dialog" aria-label="Quản lý học kỳ"
        onClose={() => { setSemesterYear(null); retryLoad() }}>
        {semesterYear && <><h2>Học kỳ · {semesterYear.code}</h2><Semesters year={semesterYear} /></>}
        <button type="button" onClick={() => semesterDialog.current.close()}>Đóng</button>
      </dialog>

      <div className="academic-years-card">
        <h2>Danh sách năm học</h2>
        {years.length > 0 && (
          <div className="academic-years-filters">
            <input type="search" aria-label="Tìm năm học" placeholder="Tìm năm học…"
              value={search} onChange={(event) => setSearch(event.target.value)} />
            <select aria-label="Lọc trạng thái" value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}>
              <option value="">Tất cả trạng thái</option>
              {Object.entries(statuses).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
            <select aria-label="Lọc năm hiện hành" value={currentFilter} onChange={e => setCurrentFilter(e.target.value)}>
              <option value="">Tất cả năm học</option>
              <option value="yes">Hiện hành</option>
              <option value="no">Không hiện hành</option>
            </select>
          </div>
        )}
        {loading && <p role="status">Đang tải danh sách…</p>}
        {loadError && (
          <div>
            <p role="alert">{loadError}</p>
            <button type="button" onClick={retryLoad}>Tải lại danh sách</button>
          </div>
        )}
        {!loading && !loadError && years.length === 0 && <p>Chưa có năm học.</p>}
        {!loading && !loadError && years.length > 0 && visibleYears.length === 0 && <p>Không tìm thấy năm học phù hợp.</p>}
        {!loading && !loadError && visibleYears.length > 0 && (
          <PaginatedTable className="academic-years-table" rows={visibleYears} filterKey={`${search.trim()}:${statusFilter}:${currentFilter}`}>
            {(shown) => <table>
              <thead><tr>
                {['STT', 'Năm học', 'Bắt đầu', 'Kết thúc', 'Thời gian', 'Hiện hành', 'Học kỳ', 'Ghi chú', 'Thao tác'].map(
                  (label) => <th key={label} scope="col">{label}</th>,
                )}
              </tr></thead>
              <tbody>
                {shown.map((year) => (
                  <tr key={year.id}>
                    <td>{visibleYears.indexOf(year) + 1}</td>
                    <th scope="row">{year.code}</th>
                    <td>{formatDate(year.startDate)}</td>
                    <td>{formatDate(year.endDate)}</td>
                    <td><span className="academic-years-status" data-status={statusOf(year)}>
                      {statuses[statusOf(year)]}
                    </span></td>
                    <td>
                      {year.designated ? <strong>Hiện hành</strong> : statusOf(year) !== 'active' ? '—' :
                        <button type="button" disabled={saving} onClick={async () => {
                          if (!window.confirm('Đặt ' + year.code + ' làm năm hiện hành? Năm mặc định sẽ thay đổi. Dữ liệu cũ được giữ nguyên.')) return
                          setSaving(true)
                          try {
                            await request('current/' + year.id, 'PUT')
                            retryLoad()
                            setNotice('Năm hiện hành là ' + year.code)
                          } catch (err) { setNotice(err.message) }
                          finally { setSaving(false) }
                        }}>Đặt hiện hành</button>}
                    </td>
                    <td>{year.semesterCount}</td>
                    <td className="academic-years-note-cell">{year.note || '—'}</td>
                    <td className="academic-years-row-actions">
                      <button type="button" onClick={() => {
                        setSemesterYear(year)
                        semesterDialog.current.showModal()
                      }}>Học kỳ</button>
                      <button type="button" aria-label={`Sửa năm học ${year.code}`}
                        onClick={() => openForm(year)}>Sửa</button>
                      <button type="button" disabled={saving || Boolean(deletionReason(year))}
                        aria-label={`Xóa năm học ${year.code}`}
                        onClick={() => confirmDeletion(year)}>Xóa</button>
                      {deletionReason(year) && <small>{deletionReason(year)}</small>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>}
          </PaginatedTable>
        )}
      </div>
    </section>
  )
}
