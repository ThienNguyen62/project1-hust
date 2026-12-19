import { useEffect, useRef, useState } from 'react'
import { listAcademicYears } from '../../api/academic-years.js'
import SchoolRecords from '../shared/SchoolRecords.jsx'
import Icon from '../shared/Icon.jsx'
import { defaultClassDate } from './school-date.js'
import './ClassroomsPage.css'
import { requestSchoolRecords } from '../../api/school-records.js'
import PaginatedTable from '../shared/PaginatedTable.jsx'

const grades = [10, 11, 12]
const fields = [
  { name: 'code', label: 'Mã lớp', maxLength: 20 },
  { name: 'name', label: 'Tên lớp', maxLength: 60 },
  { name: 'grade', label: 'Khối', options: grades.map((value) => ({ value, text: `Khối ${value}` })) },
]

function toPayload(form) {
  return { code: form.get('code'), name: form.get('name'), grade: Number(form.get('grade')) }
}

export default function ClassroomsPage() {
  const [years, setYears] = useState(null)
  const [yearId, setYearId] = useState('')
  const [date, setDate] = useState('')
  const [grade, setGrade] = useState('')
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [teacher, setTeacher] = useState('')
  const [detailId, setDetailId] = useState(null)
  const [exporting, setExporting] = useState(false)
  const [today] = useState(() => new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Ho_Chi_Minh'}).format(new Date()))

  useEffect(() => {
    const controller = new AbortController()
    listAcademicYears(controller.signal).then((data) => {
      if (controller.signal.aborted) return
      setYears(data)
      setYearId(data.length ? String((data.find(y => y.designated) ?? data[0]).id) : '')
    }).catch((cause) => {
      if (!controller.signal.aborted) setError(cause.message)
    })
    return () => controller.abort()
  }, [attempt])

  const year = years?.find((item) => String(item.id) === yearId)
  const viewDate = date || defaultClassDate(year)
  const keyword = search.trim().toLocaleLowerCase('vi')
  const title = <h1 id="classrooms-heading"><Icon name="users" /> Quản lý lớp học</h1>
  const teacherCode = teacher.startsWith('code:') ? teacher.slice(5) : ''
  const ended = year && year.endDate < today

  async function exportRows() {
    setError('')
    setExporting(true)
    try {
      const root = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '')
      const response = await fetch(root + `/api/academic-years/${yearId}/classes/excel?` + new URLSearchParams({
        date:viewDate, grade, search, ...(teacherCode ? {teacherCode} : {teacher}),
      }), {credentials:'include'})
      if (!response.ok) throw new Error((await response.json()).message || 'Không thể xuất Excel.')
      const link = document.createElement('a')
      link.href = URL.createObjectURL(await response.blob())
      link.download = 'lop-hoc.xlsx'
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href),10000)
    } catch (cause) { setError(cause.message) }
    finally { setExporting(false) }
  }

  return (
    <section className="academic-years classrooms" aria-labelledby="classrooms-heading">
      {!year && title}
      {error && <div className="academic-years-card">
        <p role="alert">{error}</p>
        <button type="button" onClick={() => { setError(''); if (years) return exportRows(); setAttempt((value) => value + 1) }}>Thử lại</button>
      </div>}
      {!years && !error && <p role="status">Đang tải năm học…</p>}
      {years?.length === 0 && <p>Hãy tạo năm học trước khi thêm lớp.</p>}
      {detailId && <ClassDetail path={`/academic-years/${yearId}/classes/${detailId}?date=${viewDate}`}
        onClose={() => setDetailId(null)} />}
      {year && <div>
        <SchoolRecords key={`${yearId}:${viewDate}`} path={`/academic-years/${yearId}/classes`}
          listPath={`/academic-years/${yearId}/classes?date=${viewDate}`} label="lớp học"
          fields={fields} toPayload={toPayload} filterKey={`${grade}:${keyword}:${teacher}`}
          numbered readOnlyReason={ended ? 'Năm học đã kết thúc, chỉ được tra cứu và xuất.' : ''}
          renderRowActions={row => <button onClick={() => setDetailId(row.id)}>Chi tiết</button>}
          columns={[
            ...fields,
            { name: 'size', label: 'Sĩ số' },
            { name: 'teacher', label: 'GVCN', display: (value) => value || 'Chưa phân công' },
          ]}
          formContext={<label>Năm học <input value={year.code} readOnly /></label>}
          filter={(row) => (!grade || row.grade === Number(grade)) && (!teacher || (teacher === 'none' ? !row.teacherCode : row.teacherCode === teacherCode)) &&
            [row.code, row.name].some((value) => value.toLocaleLowerCase('vi').includes(keyword))}
          renderHeader={({ rows, addButton, loading, loadError }) => (
            <>
              <header className="classrooms-heading">{title}<div className="classrooms-actions">{addButton}<button disabled={loading || Boolean(loadError) || exporting} onClick={exportRows}>{exporting ? 'Đang xuất…' : 'Xuất Excel'}</button></div></header>
              <dl className="classrooms-summary">
                {[['Tổng số lớp', rows.length, 'layers'], ...grades.map((value) =>
                  [`Khối ${value}`, rows.filter((row) => row.grade === value).length, 'school'],
                )].map(([label, count, icon]) => (
                  <div key={label}><Icon name={icon} /><dt>{label}</dt><dd>{loading || loadError ? '—' : count}</dd></div>
                ))}
              </dl>
              <div className="classrooms-filters">
                <label className="classrooms-search"><Icon name="search" />
                  <input aria-label="Tìm theo mã lớp hoặc tên lớp" type="search"
                    placeholder="Tìm theo mã lớp hoặc tên lớp" value={search}
                    onChange={(event) => setSearch(event.target.value)} />
                </label>
                <select aria-label="Năm học" value={yearId} onChange={(event) => {
                  setYearId(event.target.value)
                  setDate('')
                  setTeacher('')
                }}>
                  {years.map((item) => <option key={item.id} value={item.id}>Năm học: {item.code}</option>)}
                </select>
                <select aria-label="Khối" value={grade} onChange={(event) => setGrade(event.target.value)}>
                  <option value="">Tất cả khối</option>
                  {grades.map((value) => <option key={value} value={value}>Khối {value}</option>)}
                </select>
                <select aria-label="GVCN" value={teacher} onChange={e => setTeacher(e.target.value)}>
                  <option value="">Tất cả GVCN</option><option value="none">Chưa có GVCN</option>
                  {[...new Map(rows.filter(r => r.teacherCode).map(r => [r.teacherCode,r.teacher])).entries()].map(([code,name]) => <option key={code} value={`code:${code}`}>{code} · {name}</option>)}
                </select>
              <label className="classrooms-date">Ngày xem
                <input type="date" value={viewDate} min={year.startDate} max={year.endDate}
                  onChange={(event) => {
                    const next = event.target.value
                    if (next >= year.startDate && next <= year.endDate) { setDate(next); setTeacher('') }
                  }} />
              </label>
              </div>
            </>
          )} />
      </div>}
    </section>
  )
}

function ClassDetail({ path, onClose }) {
  const dialog = useRef(null)
  const [detail, setDetail] = useState(null)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    dialog.current.showModal()
    const controller = new AbortController()
    requestSchoolRecords(path, { signal: controller.signal })
      .then(setDetail)
      .catch(cause => { if (!controller.signal.aborted) setError(cause.message) })
    return () => controller.abort()
  }, [path])

  const keyword = search.trim().toLocaleLowerCase('vi')
  const students = detail?.students.filter(student =>
    [student.name, student.code].some(value => value.toLocaleLowerCase('vi').includes(keyword)))

  return (
    <dialog ref={dialog} className="academic-years-dialog class-detail" aria-labelledby="class-detail-title" onClose={onClose}>
      <h2 id="class-detail-title">Chi tiết lớp học</h2>
      <div className="class-detail-body">
        {error && <p role="alert">{error}</p>}
        {!detail && !error && <p role="status">Đang tải chi tiết…</p>}
        {detail && <>
          <h3>{detail.code} · {detail.name}</h3>
          <dl>
            <div><dt>Năm học</dt><dd>{detail.yearCode}</dd></div>
            <div><dt>Khối</dt><dd>{detail.grade}</dd></div>
            <div><dt>Ngày xem</dt><dd>{detail.effectiveDate.split('-').reverse().join('/')}</dd></div>
            <div><dt>GVCN</dt><dd>{detail.teacher || 'Chưa phân công'}</dd></div>
            <div><dt>Sĩ số</dt><dd>{detail.size}</dd></div>
          </dl>
          <label className="classrooms-search"><Icon name="search" />
            <input type="text" inputMode="search" aria-label="Tìm học sinh" placeholder="Tìm theo mã hoặc tên học sinh"
              value={search} onChange={event => setSearch(event.target.value)} />
          </label>
          {students.length ? <PaginatedTable rows={students} filterKey={keyword}>
            {rows => <table>
              <thead><tr><th>STT</th><th>Mã học sinh</th><th>Họ tên</th></tr></thead>
              <tbody>{rows.map(student => <tr key={student.id}>
                <td>{students.indexOf(student) + 1}</td><td>{student.code}</td><td>{student.name}</td>
              </tr>)}</tbody>
            </table>}
          </PaginatedTable> : <p>{keyword ? 'Không tìm thấy học sinh.' : 'Lớp chưa có học sinh tại ngày xem.'}</p>}
        </>}
      </div>
      <div className="academic-years-actions">
        <button type="button" onClick={() => dialog.current.close()}>Đóng</button>
      </div>
    </dialog>
  )
}
