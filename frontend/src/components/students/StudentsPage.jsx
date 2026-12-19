import './StudentsPage.css'
import { useEffect, useState } from 'react'
import SchoolRecords from '../shared/SchoolRecords.jsx'
import Icon from '../shared/Icon.jsx'
import EnrollmentDialog from './EnrollmentDialog.jsx'
import { requestSchoolRecords } from '../../api/school-records.js'

const genderOptions = [
  { value: '', text: 'Chọn giới tính' },
  ...['Nam', 'Nữ', 'Khác'].map((value) => ({ value, text: value })),
]
const fields = [
  { name: 'code', label: 'Mã học sinh', maxLength: 12, placeholder: 'HS-2026-0001',
    pattern: '[Hh][Ss]-[0-9]{4}-(?!0000)[0-9]{4}',
    title: 'Nhập mã dạng HS-2026-0001, với số thứ tự từ 0001 đến 9999.' },
  { name: 'name', label: 'Họ và tên', maxLength: 100 },
  { name: 'birthDate', label: 'Ngày sinh', type: 'date', min: '1000-01-01',
    display: (value) => value.split('-').reverse().join('/') },
  { name: 'gender', label: 'Giới tính', options: genderOptions },
  { name: 'address', label: 'Địa chỉ', maxLength: 250, required: false, display: (value) => value || '—' },
]

function toPayload(form) {
  return Object.fromEntries(form.entries())
}

export default function StudentsPage() {
  const [revision, setRevision] = useState(0)
  const [exporting, setExporting] = useState(false)
  const [exportError, setExportError] = useState('')
  const [status, setStatus] = useState('')
  const [search, setSearch] = useState('')
  const [student, setStudent] = useState(null)
  const [years, setYears] = useState([])
  const [classes, setClasses] = useState([])
  const [yearId, setYearId] = useState('')
  const [classroomId, setClassroomId] = useState('')
  const [loadingClasses, setLoadingClasses] = useState(false)
  const [filterError, setFilterError] = useState('')
  const [filterAttempt, setFilterAttempt] = useState(0)
  const keyword = search.trim().toLocaleLowerCase('vi')
  const query = new URLSearchParams()
  if (yearId) query.set('yearId', yearId)
  if (classroomId) query.set('classroomId', classroomId)
  async function download() {
    setExporting(true)
    setExportError('')
    const params = new URLSearchParams(query)
    params.set('search', keyword)
    if (status) params.set('status', status)
    try {
      await requestSchoolRecords('/students/excel?' + params, { filename: 'hoc-sinh.xlsx' })
    } catch {
      setExportError('Không thể xuất Excel. Kiểm tra kết nối và thử lại.')
    } finally {
      setExporting(false)
    }
  }
  const listPath = query.size ? `/students?${query}` : '/students'

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    requestSchoolRecords('/academic-years', { signal })
      .then((rows) => { if (!signal.aborted) setYears(rows) })
      .catch((error) => { if (!signal.aborted) setFilterError(error.message) })
    return () => controller.abort()
  }, [filterAttempt])

  useEffect(() => {
    if (!yearId) return
    const controller = new AbortController()
    const { signal } = controller
    requestSchoolRecords(`/academic-years/${yearId}/classes`, { signal })
      .then((rows) => { if (!signal.aborted) setClasses(rows) })
      .catch((error) => { if (!signal.aborted) setFilterError(error.message) })
      .finally(() => { if (!signal.aborted) setLoadingClasses(false) })
    return () => controller.abort()
  }, [yearId, filterAttempt])

  return (
    <section className="academic-years classrooms student-list" aria-labelledby="students-heading">
      <SchoolRecords numbered key={listPath + ':' + revision} path="/students" listPath={listPath} label="học sinh" fields={fields} toPayload={toPayload}
        columns={[...fields, { name: 'enrollmentStatus', label: 'Trạng thái' }]}
        filterKey={JSON.stringify([keyword, status])}
        renderRowActions={(row) => <>
          <button type="button" onClick={() => setStudent({ row, transfer: false })}>Xếp lớp</button>
          <button type="button" onClick={() => setStudent({ row, transfer: true })}>Chuyển lớp</button>
        </>}
        filter={(row) => (!status || row.enrollmentStatus === status) &&
          [row.code, row.name].some((value) => value.toLocaleLowerCase('vi').includes(keyword))}
        renderHeader={({ addButton, loading, loadError }) => (
          <>
            <header className="classrooms-heading">
              <h1 id="students-heading"><Icon name="users" /> Quản lý học sinh</h1>
              <div className="classrooms-actions">
                {addButton}
                <button type="button" disabled={loading || Boolean(loadError) || exporting} onClick={download}>
                  {exporting ? 'Đang xuất…' : 'Xuất Excel'}
                </button>
              </div>
            </header>
            {exportError && <p role="alert">{exportError}</p>}
            <div className="classrooms-filters">
              <label className="classrooms-search">
                <Icon name="search" />
                <input type="search" aria-label="Tìm theo mã hoặc tên học sinh"
                  placeholder="Tìm theo mã hoặc tên học sinh" value={search}
                  onChange={(event) => setSearch(event.target.value)} />
              </label>
              <select aria-label="Lọc theo năm học" value={yearId} onChange={(event) => {
                setYearId(event.target.value)
                setClassroomId('')
                setClasses([])
                setFilterError('')
                setLoadingClasses(Boolean(event.target.value))
              }}>
                <option value="">Tất cả học sinh</option>
                {years.map(({ id, code }) => <option key={id} value={id}>{code}</option>)}
              </select>
              <select aria-label="Lọc theo lớp" value={classroomId} disabled={!yearId || loadingClasses || !classes.length}
                onChange={(event) => setClassroomId(event.target.value)}>
                <option value="">{loadingClasses ? 'Đang tải lớp…' : 'Tất cả lớp'}</option>
                {classes.map(({ id, code, name }) => <option key={id} value={id}>{code} · {name}</option>)}
              </select>
              <select aria-label="Lọc theo trạng thái" value={status} onChange={event => setStatus(event.target.value)}>
                <option value="">Tất cả trạng thái</option>
                <option>Đang học</option>
                <option>Chưa xếp lớp</option>
              </select>
            </div>
            {yearId && <p>Danh sách theo lịch sử xếp lớp. Trạng thái tính theo hôm nay.</p>}
            {filterError && <div>
              <p role="alert">{filterError}</p>
              <button type="button" onClick={() => {
                setFilterError('')
                setLoadingClasses(Boolean(yearId))
                setFilterAttempt((previous) => previous + 1)
              }}>Tải lại bộ lọc</button>
            </div>}
          </>
        )} />
      {student && <EnrollmentDialog onSaved={() => setRevision(value => value + 1)} student={student.row} transfer={student.transfer} onClose={() => setStudent(null)} />}
    </section>
  )
}
