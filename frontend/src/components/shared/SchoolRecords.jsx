import { useEffect, useRef, useState } from 'react'
import { requestSchoolRecords } from '../../api/school-records.js'
import PaginatedTable from './PaginatedTable.jsx'

export default function SchoolRecords({
  path, listPath = path, label, fields, toPayload, filter = () => true,
  columns = fields, renderHeader, renderRowActions, formContext, filterKey, readOnlyReason = '', numbered = false,
}) {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [attempt, setAttempt] = useState(0)
  const [loadError, setLoadError] = useState('')
  const [formError, setFormError] = useState('')
  const [notice, setNotice] = useState('')
  const [action, setAction] = useState(null)
  const [saving, setSaving] = useState(false)
  const dialog = useRef(null)

  useEffect(() => {
    const controller = new AbortController()
    requestSchoolRecords(listPath, { signal: controller.signal })
      .then((data) => { if (!controller.signal.aborted) setRows(data) })
      .catch((error) => { if (!controller.signal.aborted) setLoadError(error.message) })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [listPath, attempt])

  function reload() {
    setLoadError('')
    setLoading(true)
    setAttempt((previous) => previous + 1)
  }

  function open(mode, row) {
    setAction({ mode, row })
    setFormError('')
    dialog.current.showModal()
  }

  async function submit(event) {
    event.preventDefault()
    if (saving) return
    const { mode, row } = action
    const method = { add: 'POST', edit: 'PUT', delete: 'DELETE' }[mode]
    const endpoint = row ? `${path}/${row.id}` : path
    const body = mode === 'delete' ? undefined : toPayload(new FormData(event.currentTarget))
    setSaving(true)
    setFormError('')
    setNotice('')
    try {
      await requestSchoolRecords(endpoint, { method, body })
      dialog.current?.close()
      setNotice(`Đã ${{ add: 'thêm', edit: 'sửa', delete: 'xóa' }[mode]} ${label}.`)
      reload()
    } catch (error) {
      setFormError(error.message)
    } finally {
      setSaving(false)
    }
  }

  const visible = rows.filter(filter)
  const formTitle = action ? `${{ add: 'Thêm', edit: 'Sửa', delete: 'Xóa' }[action.mode]} ${label}` : ''
  const addButton = <button type="button" className="records-add" onClick={() => open('add')}
    title={readOnlyReason} disabled={loading || Boolean(loadError) || Boolean(readOnlyReason)}>+ Thêm {label}</button>

  return (
    <div className={renderHeader ? 'records-layout' : 'academic-years-card'}>
      {renderHeader ? renderHeader({ rows, addButton, loading, loadError }) : addButton}
      {notice && <p role="status">{notice}</p>}
      {readOnlyReason && <p>{readOnlyReason}</p>}
      {loading && <p role="status">Đang tải danh sách…</p>}
      {loadError && <div><p role="alert">{loadError}</p><button type="button" onClick={reload}>Thử lại</button></div>}
      {!loading && !loadError && visible.length === 0 && <p>Không có {label} phù hợp.</p>}
      {!loading && !loadError && visible.length > 0 && (
        <PaginatedTable className="academic-years-table" rows={visible} filterKey={JSON.stringify([listPath, filterKey])}>
          {(shown) => <table>
            <thead><tr>{numbered && <th scope="col">STT</th>}{columns.map((field) => <th key={field.name} scope="col">{field.label}</th>)}
              <th scope="col">Thao tác</th></tr></thead>
            <tbody>{shown.map((row) => (
              <tr key={row.id}>
                {numbered && <td>{visible.indexOf(row) + 1}</td>}
                {columns.map((field) => <td key={field.name}>{field.display?.(row[field.name]) ?? row[field.name]}</td>)}
                <td className="academic-years-row-actions">
                  {renderRowActions?.(row)}
                  <button type="button" title={readOnlyReason} disabled={Boolean(readOnlyReason)} onClick={() => open('edit', row)}>Sửa</button>
                  <button type="button" title={readOnlyReason || row.deleteReason} disabled={Boolean(readOnlyReason || row.deleteReason)} onClick={() => open('delete', row)}>Xóa</button>
                </td>
              </tr>
            ))}</tbody>
          </table>}
        </PaginatedTable>
      )}
      <dialog ref={dialog} className="academic-years-dialog" aria-label={formTitle}
        onClose={() => setAction(null)}
        onCancel={(event) => { if (saving) event.preventDefault() }}>
        {action && (
          <form onSubmit={submit}>
            <h3>{formTitle}</h3>
            <fieldset disabled={saving}>
              {action.mode === 'delete' ? <p>Bạn xác nhận xóa {label} {action.row.code ?? action.row.number}?</p> : (
                <div className="academic-years-fields">
                  {Boolean(action.row?.gradeLocked) && <><input type="hidden" name="grade" value={action.row.grade} /><p>Không thể đổi khối vì đã có xếp lớp hoặc điểm danh.</p></>}
                  {fields.map(({ name, label: fieldLabel, options, display: _display, required = true, ...input }) => (
                    <label key={name}>{fieldLabel}
                      {options ? (
                        <select disabled={Boolean(name === "grade" && action.row?.gradeLocked)} name={name} required={required} defaultValue={
                          options.some(({ value }) => value === action.row?.[name]) ? action.row[name] : options[0].value
                        }>
                          {options.map(({ value, text }) => <option key={value} value={value}>{text}</option>)}
                        </select>
                      ) : <input {...input} name={name} defaultValue={action.row?.[name] ?? ''} required={required} />}
                    </label>
                  ))}
                  {formContext}
                </div>
              )}
              <div className="academic-years-actions">
                <button type="button" onClick={() => dialog.current.close()}>Hủy</button>
                <button type="submit">{saving ? 'Đang xử lý…' : action.mode === 'delete' ? 'Xóa' : 'Lưu'}</button>
              </div>
            </fieldset>
            {formError && <p role="alert">{formError}</p>}
          </form>
        )}
      </dialog>
    </div>
  )
}
