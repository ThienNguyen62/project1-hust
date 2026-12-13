import { useEffect, useState } from 'react'
import PaginatedTable from '../shared/PaginatedTable.jsx'
import { request } from '../../api/management.js'
import './management.css'

export function Load({ path, children }) {
  const [state, setState] = useState({})
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    request(path, 'GET', undefined, undefined, signal)
      .then(data => { if (!signal.aborted) setState({ path, data }) })
      .catch(err => { if (!signal.aborted) setState({ path, error:err.message }) })
    return () => controller.abort()
  }, [path])
  if (state.path !== path) return <p role="status">Đang tải…</p>
  if (state.error) return <p role="alert">{state.error}</p>
  return children(state.data)
}

export function Table({ rows, columns, filter }) {
  if (!rows.length) return <p>Không có dữ liệu phù hợp.</p>
  return <PaginatedTable rows={rows} filterKey={filter} className="mg-scroll">
    {shown => <table><thead><tr>{columns.map(([label]) => <th key={label}>{label}</th>)}</tr></thead>
      <tbody>{shown.map((r,i) => <tr key={r.id ?? i}>{columns.map(([label,key]) =>
        <td key={label}>{(typeof key === 'function' ? key(r) : r[key]) ?? '—'}</td>)}</tr>)}</tbody>
    </table>}
  </PaginatedTable>
}

export function Download({ path, name, children }) {
  const [status,setStatus] = useState('')
  async function download() {
    setStatus('Đang tạo tệp…')
    try { await request(path,'GET',undefined,name); setStatus('') }
    catch (err) { setStatus(err.message) }
  }
  return <><button type="button" disabled={status === 'Đang tạo tệp…'} onClick={download}>{children}</button>
    <span role="status">{status}</span></>
}
