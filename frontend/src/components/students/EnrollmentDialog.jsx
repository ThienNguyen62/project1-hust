import { useEffect, useRef, useState } from 'react'
import { requestSchoolRecords } from '../../api/school-records.js'

export default function EnrollmentDialog({ student, onClose }) {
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
  const year = years.find(({ id }) => String(id) === yearId)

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
      const enrollment = await requestSchoolRecords(path, {
        method: 'POST',
        body: { yearId: Number(yearId), classroomId, startDate: form.get('startDate') },
      })
      const classroom = classes.find(({ id }) => id === classroomId)
      setHistory((rows) => [...rows, {
        ...enrollment, classroomCode: classroom.code, classroomName: classroom.name, yearCode: year.code,
      }].sort((a, b) => b.startDate.localeCompare(a.startDate) || b.id - a.id))
      setNotice('Đã xếp lớp cho học sinh.')
    } catch (failure) {
      setError(failure.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <dialog ref={dialog} className="academic-years-dialog" aria-label="Xếp lớp cho học sinh" onClose={onClose}
      onCancel={(event) => { if (saving) event.preventDefault() }}>
      <form onSubmit={submit}>
        <h3>Xếp lớp cho {student.name}</h3>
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
                setYearId(event.target.value)
              }}>
                <option value="">Chọn năm học</option>
                {years.map(({ id, code }) => <option key={id} value={id}>{code}</option>)}
              </select>
            </label>
            <div>
              <label>
                Lớp
                {!yearId ? (
                  <button type="button" onClick={() => setShowYearHint(true)}>
                    Chọn lớp
                  </button>
                ) : (
                  <select
                    key={yearId}
                    name="classroomId"
                    required
                    disabled={loadingClasses || !classes.length}
                  >
                    <option value="">
                      {loadingClasses ? 'Đang tải lớp…' : 'Chọn lớp'}
                    </option>
                    {classes.map(({ id, code, name }) => (
                      <option key={id} value={id}>{code} · {name}</option>
                    ))}
                  </select>
                )}
              </label>

              <div role="status">
                {showYearHint && <small>Vui lòng chọn năm học trước.</small>}
              </div>
            </div>
            <label>Ngày vào lớp
              <input key={yearId} type="date" name="startDate" min={year?.startDate} max={year?.endDate} required />
            </label>
          </div>
          <div className="academic-years-actions">
            <button type="button" onClick={() => dialog.current.close()}>Đóng</button>
            <button type="submit" disabled={loadingClasses || !classes.length}>{saving ? 'Đang lưu…' : 'Xếp lớp'}</button>
          </div>
        </fieldset>
        {yearId && !loadingClasses && !classes.length && !error && <p>Năm học này chưa có lớp.</p>}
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
