import { useState } from 'react'
import { request } from '../../api/management.js'
import { Download, Load, Table } from './Common.jsx'

export function Logs() {
  const [search,setSearch] = useState('')
  const [page,setPage] = useState(1)
  return <section className="mg"><h1>Nhật ký thao tác</h1>
    <input aria-label="Tra cứu nhật ký" placeholder="Tài khoản, hành động, đối tượng" value={search} maxLength={120}
      onChange={e => { setPage(1); setSearch(e.target.value) }} />
    <Load path={'logs?'+new URLSearchParams({ search,page })}>{rows => <>
      <Table rows={rows.slice(0,10)} columns={[['Thời điểm (VN)','stamp'],['Tài khoản','username'],['Hành động','action'],
        ['Đối tượng',r => r.kind+' · '+r.target],['Thay đổi',r => <details><summary>Chi tiết</summary>
          <pre>{JSON.stringify({ Trước:r.previous,Sau:r.latest },null,2)}</pre></details>]]} />
      <div className="mg-bar"><button disabled={page===1} onClick={() => setPage(page-1)}>Trang trước</button>
        Trang {page}<button disabled={rows.length<=10} onClick={() => setPage(page+1)}>Trang sau</button></div>
    </>}</Load>
  </section>
}

export function ImportPage() {
  const [kind,setKind] = useState('students')
  const [file,setFile] = useState(null)
  const [result,setResult] = useState(null)
  const [error,setError] = useState('')
  const [busy,setBusy] = useState(false)
  function reset(file) { setFile(file); setResult(null); setError('') }
  async function send(save) {
    setBusy(true)
    setError('')
    try { setResult(await request('import/'+kind+'?save='+Number(save),'POST',file)) }
    catch (err) { setError(err.message); setResult(null) }
    finally { setBusy(false) }
  }
  const count = result?.rows.filter(row => row.error).length
  return <section className="mg"><h1>Nhập danh sách Excel</h1>
    <p>Dùng mẫu .xlsx, tối đa 500 dòng và 2 MB. Giữ nguyên tiêu đề, nhập mã và số điện thoại dạng văn bản.</p>
    {kind === 'students' && <p>Mã dạng HS-2026-0001. Ngày sinh dạng YYYY-MM-DD. Giới tính Nam, Nữ hoặc Khác.</p>}
    <div className="mg-bar">
      <select aria-label="Loại hồ sơ" disabled={busy} value={kind} onChange={e => { setKind(e.target.value); reset(null) }}>
        <option value="students">Học sinh</option><option value="teachers">Giáo viên</option>
      </select>
      <Download path={'template/'+kind} name={'mau-'+kind}>Tải mẫu</Download>
      <input key={kind} type="file" accept=".xlsx" disabled={busy} onChange={e => reset(e.target.files[0])} />
      <button disabled={!file || busy || result?.saved} onClick={() => send(false)}>Kiểm tra</button>
    </div>
    {busy && <p>Đang xử lý…</p>}
    {error && <p role="alert">{error}</p>}
    {result && <>
      <p role="status">{result.saved ? 'Đã lưu '+result.rows.length+' hồ sơ.' : result.rows.length+' dòng, '+count+' dòng lỗi. Chưa lưu.'}</p>
      <Table rows={result.rows} columns={[['Dòng','number'],['Mã',r => r.data?.code],['Họ tên',r => r.data?.name],['Kết quả',r => r.error || 'Hợp lệ']]} />
      {!result.saved && !count && <button className="mg-primary" disabled={busy} onClick={() => send(true)}>Xác nhận lưu {result.rows.length} hồ sơ</button>}
    </>}
  </section>
}
