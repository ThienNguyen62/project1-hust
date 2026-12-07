import { useEffect, useRef, useState } from 'react'
import { requestSchoolRecords } from '../../api/school-records.js'

function shiftDate(date, days) {
  const shifted = new Date(`${date}T00:00:00Z`)
  shifted.setUTCDate(shifted.getUTCDate() + days)
  return shifted.toISOString().slice(0, 10)
}

export default function HomeroomDialog({ source, classroom, initialDate, onClose, onSaved }) {
  const dialog = useRef(null)
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [loadError, setLoadError] = useState('')
  const [formError, setFormError] = useState('')
  const title = source ? 'Thay giáo viên chủ nhiệm' : 'Phân công giáo viên chủ nhiệm'
  const availableTeachers = teachers.filter(({ id }) => id !== source?.teacherId)
  const minDate = source ? shiftDate(source.startDate, 1) : classroom.startDate
  const maxDate = source
    ? (source.endDate ? shiftDate(source.endDate, -1) : source.yearEndDate)
    : classroom.endDate
  const startDate = initialDate && minDate && maxDate && minDate <= maxDate
    ? (initialDate < minDate ? minDate : initialDate > maxDate ? maxDate : initialDate)
    : undefined

  useEffect(() => {
    dialog.current.showModal()
    const controller = new AbortController()
    const { signal } = controller
    requestSchoolRecords('/teachers', { signal })
      .then((rows) => { if (!signal.aborted) setTeachers(rows) })
      .catch((error) => { if (!signal.aborted) setLoadError(error.message) })
      .finally(() => { if (!signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [])

  async function submit(event) {
    event.preventDefault()
    if (saving) return
    const form = new FormData(event.currentTarget)
    const path = '/homeroom-assignments' + (source ? `/${source.id}/replacement` : '')
    const body = {
      yearId: classroom.yearId,
      classroomId: classroom.id,
      teacherId: Number(form.get('teacherId')),
      startDate: form.get('startDate'),
      endDate: form.get('endDate') || null,
    }
    setSaving(true)
    setFormError('')
    try {
      await requestSchoolRecords(path, { method: 'POST', body })
      onSaved(source ? 'Đã thay giáo viên chủ nhiệm.' : 'Đã phân công giáo viên chủ nhiệm.')
    } catch (error) {
      setFormError(error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <dialog ref={dialog} className="academic-years-dialog" aria-label={title} onClose={onClose}
      onCancel={(event) => { if (saving) event.preventDefault() }}>
      <form onSubmit={submit}>
        <h3>{title}</h3>
        {source && <p>{source.yearCode} · {source.classroomCode} · Giáo viên cũ: {source.teacherName}</p>}
        {classroom && !source && <p>{classroom.yearCode} · {classroom.code} · {classroom.name}</p>}
        {loading && <p role="status">Đang tải dữ liệu…</p>}
        <fieldset disabled={saving || loading}>
          <div className="academic-years-fields">
            <label>{source ? 'Giáo viên mới' : 'Giáo viên'}
              <select name="teacherId" required>
                <option value="">Chọn giáo viên</option>
                {availableTeachers.map(({ id, code, name }) => <option key={id} value={id}>{code} · {name}</option>)}
              </select>
            </label>
            <label>{source ? 'Ngày thay GVCN' : 'Ngày bắt đầu'}
              <input type="date" name="startDate" min={minDate} max={maxDate}
                defaultValue={startDate} required />
            </label>
            {!source && <label>Ngày kết thúc
              <input type="date" name="endDate" min={minDate}
                max={maxDate && shiftDate(maxDate, 1)} />
              <small>Ngày kết thúc không thuộc kỳ phân công. Để trống nếu phụ trách đến hết năm học.</small>
            </label>}
          </div>
        </fieldset>
        {minDate > maxDate && <p>Khoảng phân công này không còn ngày hợp lệ để thay GVCN.</p>}
        {!loading && !availableTeachers.length && !loadError && <p>Chưa có giáo viên để chọn.</p>}
        {(formError || loadError) && <p role="alert">{formError || loadError}</p>}
        <div className="academic-years-actions">
          <button type="button" disabled={saving} onClick={() => dialog.current.close()}>Đóng</button>
          <button type="submit" disabled={loading || saving || Boolean(loadError) ||
            !availableTeachers.length || minDate > maxDate}>
            {saving ? 'Đang lưu…' : 'Lưu phân công'}
          </button>
        </div>
      </form>
    </dialog>
  )
}
