import { useState, useRef, useEffect } from 'react'
import { request } from '../../api/management.js'
import { Load, Table } from './Common.jsx'

function PasswordFields() {
  return <>
    <label>Mật khẩu mới<input type="password" name="password" minLength={8} maxLength={128} autoComplete="new-password" required /></label>
    <label>Nhập lại mật khẩu<input type="password" name="repeat" autoComplete="new-password" required /></label>
  </>
}

function Form({ action, account, teachers, close, saved }) {
  const dialog = useRef(null)
  const [error,setError] = useState('')
  const [busy,setBusy] = useState(false)
  const personal = action === 'personal'
  useEffect(() => { if (dialog.current) dialog.current.showModal() }, [])
  async function submit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    if (data.password !== data.repeat) return setError('Hai mật khẩu chưa khớp.')
    delete data.repeat
    setBusy(true)
    try {
      if (personal) {
        await request('password','POST',data)
        window.location.replace('/login')
        return
      }
      await request(account ? 'accounts/' + account.id : 'accounts',account ? 'PUT' : 'POST',{ ...data, action })
      saved()
    } catch (err) { setError(err.message) }
    finally { setBusy(false) }
  }
  const title = { personal:'Đổi mật khẩu', create:'Cấp tài khoản giáo viên', rename:'Sửa tên đăng nhập',
    reset:'Đặt lại mật khẩu', LOCKED:'Khóa tài khoản', ACTIVE:'Mở khóa tài khoản' }[action]
  const form = <form onSubmit={submit} className="mg-form">
    <h2>{title} {account?.username}</h2>
    {personal && <label>Mật khẩu hiện tại<input type="password" name="current" required autoComplete="current-password" /></label>}
    {action === 'create' && <label>Giáo viên<select name="teacher" required defaultValue="">
      <option value="">Chọn hồ sơ chưa có tài khoản</option>
      {teachers.map(t => <option key={t.id} value={t.id}>{t.code} · {t.name}</option>)}
    </select></label>}
    {['create','rename'].includes(action) && <label>Tên đăng nhập<input name="username" required maxLength={100} defaultValue={account?.username} /></label>}
    {['personal','reset','create'].includes(action) && <PasswordFields />}
    {['reset','LOCKED','personal'].includes(action) && <p>Mọi phiên của tài khoản sẽ kết thúc sau khi xác nhận.</p>}
    {error && <p role="alert">{error}</p>}
    <div className="mg-bar">{close && <button type="button" disabled={busy} onClick={close}>Hủy</button>}
      <button className="mg-primary" disabled={busy}>{busy ? 'Đang lưu…' : 'Xác nhận'}</button></div>
  </form>
  return personal ? form : <dialog aria-label={title} ref={dialog} onCancel={close}>{form}</dialog>
}

export function PasswordPage() {
  return <section className="mg"><Form action="personal" /></section>
}

export function Accounts({ user }) {
  const [edit,setEdit] = useState(null)
  const [search,setSearch] = useState('')
  const [version,setVersion] = useState(0)
  return <section className="mg">
    <h1>Quản lý tài khoản</h1>
    <Load path={'accounts?v=' + version}>{({ accounts,teachers }) => <>
      <div className="mg-bar">
        <input aria-label="Tìm tài khoản" placeholder="Tên đăng nhập, giáo viên" value={search} onChange={e => setSearch(e.target.value)} />
        <button className="mg-primary" onClick={() => setEdit({ action:'create' })}>Cấp tài khoản</button>
      </div>
      {version > 0 && <p role="status">Đã cập nhật tài khoản.</p>}
      <Table filter={search} rows={accounts.filter(a => [a.username,a.teacherName].join(' ').toLowerCase().includes(search.trim().toLowerCase()))}
        columns={[['Tên đăng nhập','username'],['Giáo viên','teacherName'],['Vai trò','role'],
          ['Trạng thái',a => a.status === 'ACTIVE' ? 'Hoạt động' : 'Đã khóa'],
          ['Thao tác',a => <div className="mg-bar">
            <button onClick={() => setEdit({ action:'rename', account:a })}>Sửa</button>
            {a.id !== user.id && <>
              <button onClick={() => setEdit({ action:'reset', account:a })}>Đặt lại mật khẩu</button>
              <button onClick={() => setEdit({ action:a.status === 'ACTIVE' ? 'LOCKED' : 'ACTIVE', account:a })}>
                {a.status === 'ACTIVE' ? 'Khóa' : 'Mở khóa'}</button>
            </>}
          </div>]]} />
      {edit && <Form {...edit} teachers={teachers} close={() => setEdit(null)}
        saved={() => { setEdit(null); setVersion(version+1) }} />}
    </>}</Load>
  </section>
}
