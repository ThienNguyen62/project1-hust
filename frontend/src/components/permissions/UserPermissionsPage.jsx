import { useEffect, useRef, useState } from 'react'
import { requestSchoolRecords } from '../../api/school-records.js'
import PaginatedTable from '../shared/PaginatedTable.jsx'

const roleNames = { ADMIN: 'Admin', GVCN: 'Giáo viên chủ nhiệm' }

function RoleSettings({ data, role, draft, setDraft, busy, onSave }) {
  const selected = data.roles.find(({ code }) => code === role)
  if (!selected) return <p>Chưa có danh sách vai trò.</p>
  const enabled = draft ?? selected.permissions
  const dirty = enabled.length !== selected.permissions.length || enabled.some((code) => !selected.permissions.includes(code))

  function toggle(code) {
    if (enabled.includes(code)) {
      setDraft(enabled.filter((value) => value !== code &&
        !(code === 'attendance.read' && value.startsWith('attendance.'))))
    } else {
      setDraft([...enabled, code])
    }
  }

  return <>
    {selected.fixed && <p>Admin có toàn bộ quyền nghiệp vụ được ứng dụng triển khai. Các quyền dưới đây được bật cố định.</p>}
    <PaginatedTable className="academic-years-table" rows={data.permissions}>
      {(rows) => <table aria-label="Quyền của vai trò">
        <thead><tr><th scope="col">Quyền</th><th scope="col">Cho phép</th></tr></thead>
        <tbody>{rows.map(({ code, label }) => (
          <tr key={code}><td>{label}</td><td>
            <input type="checkbox" aria-label={label} checked={enabled.includes(code)}
              disabled={busy || selected.fixed ||
                (code.startsWith('attendance.') && code !== 'attendance.read' && !enabled.includes('attendance.read'))}
              onChange={() => toggle(code)} />
          </td></tr>
        ))}</tbody>
      </table>}
    </PaginatedTable>
    {!selected.fixed && <button type="button" disabled={busy || !dirty}
      onClick={() => onSave(enabled, selected.permissions)}>Lưu quyền</button>}
  </>
}

export default function UserPermissionsPage({ accounts, userId }) {
  const [data, setData] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const [loadError, setLoadError] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [role, setRole] = useState('GVCN')
  const [draft, setDraft] = useState(null)
  const [search, setSearch] = useState('')
  const [target, setTarget] = useState(null)
  const [nextRole, setNextRole] = useState('')
  const dialog = useRef(null)
  const endpoint = accounts ? '/permissions/accounts' : '/permissions/roles'
  const title = accounts ? 'Phân cấp cho tài khoản' : 'Danh sách vai trò'

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    requestSchoolRecords(endpoint, { signal })
      .then((payload) => { if (!signal.aborted) setData(payload) })
      .catch((failure) => { if (!signal.aborted) setLoadError(failure.message) })
    return () => controller.abort()
  }, [endpoint, attempt])

  function reload() {
    setData(null)
    setDraft(null)
    setLoadError('')
    setError('')
    setNotice('')
    setAttempt((value) => value + 1)
  }

  async function savePermissions(permissions, previousPermissions) {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const saved = await requestSchoolRecords(`/permissions/roles/${role}`, {
        method: 'PUT', body: { permissions, previousPermissions },
      })
      setData((current) => ({ ...current, roles: current.roles.map((item) =>
        item.code === saved.role ? { ...item, permissions: saved.permissions } : item) }))
      setDraft(null)
      setNotice('Đã cập nhật quyền cho vai trò.')
    } catch (failure) {
      setError(failure.message)
    } finally {
      setBusy(false)
    }
  }

  function openAccount(account) {
    setTarget(account)
    setNextRole(account.role)
    setError('')
    setNotice('')
    dialog.current.showModal()
  }

  async function saveAccount(event) {
    event.preventDefault()
    if (busy || !target || nextRole === target.role) return
    setError('')
    setBusy(true)
    try {
      const saved = await requestSchoolRecords(`/permissions/accounts/${target.id}/role`, {
        method: 'PUT', body: { role: nextRole, previousRole: target.role },
      })
      if (saved.id === userId && saved.role !== 'ADMIN') {
        window.location.hash = '#/'
        window.location.reload()
        return
      }
      setData((current) => current.map((account) => account.id === saved.id ? { ...account, ...saved } : account))
      dialog.current.close()
      setNotice('Đã cập nhật vai trò cho tài khoản.')
    } catch (failure) {
      setError(failure.message)
    } finally {
      setBusy(false)
    }
  }

  const keyword = search.trim().toLocaleLowerCase('vi')
  const visible = accounts && data ? data.filter(({ username, teacherName }) =>
    [username, teacherName].some((value) => value?.toLocaleLowerCase('vi').includes(keyword))) : []

  return (
    <section className="academic-years classrooms" aria-labelledby="permissions-title">
      <div className="records-layout">
        <header className="classrooms-heading"><h1 id="permissions-title">{title}</h1></header>
        <div className="academic-years-card">
          {!data && !loadError && <p role="status">Đang tải…</p>}
          {loadError && <p role="alert">{loadError}</p>}
          {notice && <p role="status">{notice}</p>}
          {error && !target && <p role="alert">{error}</p>}
          <div className="homeroom-controls">
            {data && (accounts ? <label>Tìm tài khoản
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} />
            </label> : <label>Vai trò
              <select value={role} disabled={busy} onChange={(event) => {
                setRole(event.target.value)
                setDraft(null)
                setError('')
                setNotice('')
              }}>
                {data.roles.map(({ code }) => <option value={code} key={code}>{roleNames[code]}</option>)}
              </select>
            </label>)}
            {(data || loadError) && <button type="button" disabled={busy} onClick={reload}>Tải lại</button>}
          </div>
          {data && !accounts && <RoleSettings {...{ data, role, draft, setDraft, busy }} onSave={savePermissions} />}
          {data && accounts && (visible.length ? <PaginatedTable className="academic-years-table" rows={visible} filterKey={keyword}>
            {(rows) => <table aria-label="Danh sách tài khoản">
              <thead><tr><th>Tài khoản</th><th>Giáo viên liên kết</th><th>Vai trò</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
              <tbody>{rows.map((account) => <tr key={account.id}>
                <td>{account.username}</td><td>{account.teacherName || '—'}</td><td>{roleNames[account.role] || account.role}</td>
                <td>{account.status === 'ACTIVE' ? 'Đang hoạt động' : 'Đã khóa'}</td>
                <td><button type="button" onClick={() => openAccount(account)}>Đổi vai trò</button></td>
              </tr>)}</tbody>
            </table>}
          </PaginatedTable> : <p>Không có tài khoản phù hợp.</p>)}
        </div>
      </div>
      <dialog ref={dialog} className="academic-years-dialog" aria-label="Đổi vai trò"
        onCancel={(event) => { if (busy) event.preventDefault() }} onClose={() => { setTarget(null); setError('') }}>
        {target && <form onSubmit={saveAccount}>
          <h3>Đổi vai trò · {target.username}</h3>
          <div className="academic-years-fields"><label>Vai trò
            <select value={nextRole} disabled={busy} onChange={(event) => setNextRole(event.target.value)}>
              {Object.entries(roleNames).map(([code, name]) => <option value={code} key={code}>{name}</option>)}
            </select>
          </label></div>
          {target.id === userId && nextRole !== 'ADMIN' && <p>Đổi vai trò sẽ đưa bạn về trang chủ GVCN.</p>}
          {error && <p role="alert">{error}</p>}
          <div className="academic-years-actions">
            <button type="button" disabled={busy} onClick={() => dialog.current.close()}>Hủy</button>
            <button type="submit" disabled={busy || nextRole === target.role}>{busy ? 'Đang lưu…' : 'Lưu vai trò'}</button>
          </div>
        </form>}
      </dialog>
    </section>
  )
}
