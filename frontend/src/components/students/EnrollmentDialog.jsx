import { useEffect, useRef, useState } from 'react'
import { requestSchoolRecords } from '../../api/school-records.js'

export default function EnrollmentDialog({ student, onClose, onSaved, transfer = false }) {
  const dialog = useRef(null)
  const path = `/students/${student.id}/enrollments`
  const [years, setYears] = useState([])
  const [yearId, setYearId] = useState('')
  const [classes, setClasses] = useState([])
  const [history, setHistory] = useState([])
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadingClasses, setLoadingClasses] = useState(false)
  const [saving, setSaving] = useState(false)
  const [showYearHint, setShowYearHint] = useState(false)
  const [sourceId, setSourceId] = useState('')
  const year = years.find(({ id }) => String(id) === yearId)
  const source = history.find(({ id }) => String(id) === sourceId)
  const availableClasses = classes.filter(({ id }) => id !== source?.classroomId)
  const action = transfer ? 'Chuyển lớp' : 'Xếp lớp'

  useEffect(() => {
    dialog.current.showModal()
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    Promise.all([requestSchoolRecords('/academic-years', { signal }), requestSchoolRecords(path, { signal })])
      .then(([availableYears, enrollments]) => {
        if (signal.aborted) return
        setYears(availableYears)
        setHistory(enrollments)
      })
      .catch((failure) => { if (!signal.aborted) setError(failure.message) })
      .finally(() => { if (!signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [path])

  useEffect(() => {
    if (!yearId) return
    const controller = new AbortController()
    const { signal } = controller
    requestSchoolRecords(`/academic-years/${yearId}/classes`, { signal })
      .then((rows) => { if (!signal.aborted) setClasses(rows) })
      .catch((failure) => { if (!signal.aborted) setError(failure.message) })
      .finally(() => { if (!signal.aborted) setLoadingClasses(false) })
    return () => controller.abort()
  }, [yearId])

  async function submit(event) {
    event.preventDefault()
    if (saving) return
    const form = new FormData(event.currentTarget)
    const classroomId = Number(form.get('classroomId'))
    setSaving(true)
    setError('')
    setNotice('')
    try {
      const enrollment = await requestSchoolRecords(transfer ? `${path}/transfer` : path, {
        method: 'POST',
        body: { yearId: Number(yearId), classroomId, startDate: form.get('startDate'),
          ...(transfer && { sourceId: Number(sourceId) }) },
      })
      const classroom = classes.find(({ id }) => id === classroomId)
      setHistory((rows) => [...rows.map((row) => transfer && row.id === Number(sourceId)
        ? { ...row, endDate: enrollment.startDate } : row), {
        ...enrollment, classroomCode: classroom.code, classroomName: classroom.name, yearCode: year.code,
      }].sort((a, b) => b.startDate.localeCompare(a.startDate) || b.id - a.id))
      if (transfer) setSourceId('')
      onSaved?.()
      setNotice(transfer ? 'Đã chuyển lớp cho học sinh.' : 'Đã xếp lớp cho học sinh.')
    } catch (failure) {
      setError(failure.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <dialog ref={dialog} className="academic-years-dialog" aria-label={`${action} cho học sinh`} onClose={onClose}
      onCancel={(event) => { if (saving) event.preventDefault() }}>
      <form onSubmit={submit}>
        <h3>{action} cho {student.name}</h3>
        {loading && <p role="status">Đang tải dữ liệu…</p>}
        <fieldset disabled={saving || loading}>
          <div className="academic-years-fields">
            <label>Năm học
              <select value={yearId} required onChange={(event) => {
                setClasses([])
                setError('')
                setNotice('')
                setLoadingClasses(Boolean(event.target.value))
                setShowYearHint(false)
                setSourceId('')
                setYearId(event.target.value)
              }}>
                <option value="">Chọn năm học</option>
                {years.map(({ id, code }) => <option key={id} value={id}>{code}</option>)}
              </select>
            </label>
            {transfer && (
              <label>Lớp đang học vào ngày chuyển
                <select value={sourceId} required disabled={!year}
                  onChange={(event) => setSourceId(event.target.value)}>
                  <option value="">Chọn lớp cũ</option>
                  {history.filter((row) => row.yearCode === year?.code).map((row) => (
                    <option key={row.id} value={row.id}>
                      {row.classroomCode} · {row.startDate} đến {row.endDate || 'hết năm học'}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <div>
              <label>
                {transfer ? 'Lớp đích' : 'Lớp'}
                {!yearId ? (
                  <button type="button" onClick={() => setShowYearHint(true)}>
                    Chọn lớp
                  </button>
                ) : (
                  <select
                    key={`${yearId}-${sourceId}`}
                    name="classroomId"
                    required
                    disabled={loadingClasses || !availableClasses.length || (transfer && !source)}
                  >
                    <option value="">
                      {loadingClasses ? 'Đang tải lớp…' : 'Chọn lớp'}
                    </option>
                    {availableClasses.map(({ id, code, name }) => (
                      <option key={id} value={id}>{code} · {name}</option>
                    ))}
                  </select>
                )}
              </label>

              <div role="status">
                {showYearHint && <small>Vui lòng chọn năm học trước.</small>}
              </div>
            </div>
            <label>{transfer ? 'Ngày chuyển lớp' : 'Ngày vào lớp'}
              <input key={yearId} type="date" name="startDate" min={year?.startDate} max={year?.endDate} required />
            </label>
          </div>
          <div className="academic-years-actions">
            <button type="button" onClick={() => dialog.current.close()}>Đóng</button>
            <button type="submit" disabled={loadingClasses || !availableClasses.length || (transfer && !source)}>
              {saving ? 'Đang lưu…' : action}
            </button>
          </div>
        </fieldset>
        {yearId && !loadingClasses && !classes.length && !error && <p>Năm học này chưa có lớp.</p>}
        {transfer && year && !history.some((row) => row.yearCode === year.code) &&
          <p>Học sinh chưa có bản ghi xếp lớp trong năm học này.</p>}
        {notice && <p role="status">{notice}</p>}
        {error && <p role="alert">{error}</p>}
        {!loading && history.length > 0 && <>
          <h4>Lịch sử xếp lớp</h4>
          <ul>
            {history.map((row) => (
              <li key={row.id}>
                {row.yearCode} · {row.classroomCode} · {row.startDate} đến {row.endDate || 'hết năm học'}
                {row.endDate && ' (không gồm ngày kết thúc)'}
              </li>
            ))}
          </ul>
        </>}
      </form>
    </dialog>
  )
}
