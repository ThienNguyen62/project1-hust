import { useState } from 'react'
import { homeroom } from '../../navigation.js'
import { Download, Load, Table } from './Common.jsx'

const stats = [['Có mặt','P'],['Có phép','E'],['Không phép','U'],['Tỷ lệ',r => r.rate + '%']]
const names = [['Mã học sinh','code'],['Họ tên','name']]

const iso = date => date.toISOString().slice(0,10)

function range(year, mode, anchor) {
  const date = new Date(anchor)
  if (mode === 'week') date.setUTCDate(date.getUTCDate() - (date.getUTCDay()+6)%7)
  else date.setUTCDate(1)
  const from = iso(date)
  if (mode === 'week') date.setUTCDate(date.getUTCDate()+6)
  else date.setUTCMonth(date.getUTCMonth()+1,0)
  return { from:from < year.startDate ? year.startDate : from, to:iso(date) > year.endDate ? year.endDate : iso(date) }
}

function Results({ data, query, compact }) {
  const [view,setView] = useState('matrix')
  const [search,setSearch] = useState('')
  const { total, days } = data
  const tabs = {
    matrix:['Bảng chuyên cần',data.students,[['Lớp','classroom'],...names,...stats,
      ...data.columns.map(k => [k.replace('AM','Sáng').replace('PM','Chiều'),r => r.cells[k]])]],
    students:['Từng học sinh',data.individuals,[...names,...stats]],
    classes:['Theo lớp',data.classes,[['Khối','grade'],['Lớp','classroom'],...stats]],
    grades:['Theo khối',data.grades,[['Khối','grade'],...stats]],
  }
  const [,rows,columns] = tabs[view]
  return <>
    <div className="mg-metrics">{[['Tỷ lệ có mặt',total.rate == null ? '—' : total.rate+'%'],
      ['Có mặt',total.P],['Nghỉ có phép',total.E],['Nghỉ không phép',total.U]].map(([k,v]) =>
      <div key={k}>{k}<strong>{v}</strong></div>)}</div>
    {!days.length ? <p>Chưa có kết quả đã chốt trong khoảng này.</p> : <>
      <h3>Chuyên cần theo ngày</h3>
      <div className="mg-scroll"><div className="mg-chart">{days.map(d =>
        <div key={d.day} title={d.day}>
          <span>{d.rate}%</span><div><i style={{ height:d.rate+'%' }} /></div>
          <b>{d.E+d.U} nghỉ</b>{d.day.slice(5).split('-').reverse().join('/')}
        </div>)}</div></div>
      {compact ? <Table rows={data.classes} columns={tabs.classes[2]} /> : <>
        <div className="mg-bar">{Object.entries(tabs).map(([id,[label]]) =>
          <button key={id} aria-pressed={view === id} onClick={() => { setView(id); setSearch('') }}>{label}</button>)}
          <Download path={'excel?'+query+'&search='+encodeURIComponent(search.trim())} name={'chuyen-can-'+data.from+'-'+data.to}>Xuất Excel</Download>
        </div>
        {['matrix','students'].includes(view) && <input maxLength={120} placeholder="Mã hoặc tên học sinh" aria-label="Tìm trong bảng" value={search} onChange={e => setSearch(e.target.value)} />}
        {view === 'matrix' && <p>P · Có mặt &nbsp; E · Nghỉ có phép &nbsp; U · Nghỉ không phép &nbsp; — · Không có kết quả</p>}
        <Table filter={view+search} rows={rows.filter(r => !search || (r.code+' '+r.name).toLowerCase().includes(search.trim().toLowerCase()))} columns={columns} />
      </>}
    </>}
  </>
}

function Filters({ classes, terms, compact }) {
  const years = [...new Map(classes.map(c => [c.yearId,c])).values()]
  const initial = classes[0]
  const [filters,set] = useState({ year:initial.yearId, grade:'', classroom:'', from:initial.startDate, to:initial.endDate })
  const year = years.find(y => y.yearId === filters.year)
  const choices = classes.filter(c => c.yearId === year.yearId && (!filters.grade || c.grade === Number(filters.grade)))
  const query = new URLSearchParams(filters).toString()
  const anchor = filters.from || year.startDate
  const update = change => set({ ...filters,...change })
  return <>
    <div className="mg-bar">
      <label>Năm học<select value={filters.year} onChange={e => {
        const y = years.find(item => item.yearId === Number(e.target.value))
        set({ year:y.yearId,grade:'',classroom:'',from:y.startDate,to:y.endDate })
      }}>{years.map(y => <option key={y.yearId} value={y.yearId}>{y.yearCode}</option>)}</select></label>
      {!compact && <>
        <label>Khối<select value={filters.grade} onChange={e => update({ grade:e.target.value,classroom:'' })}>
          <option value="">Tất cả</option>{[10,11,12].map(g => <option key={g}>{g}</option>)}</select></label>
        <label>Lớp<select value={filters.classroom} onChange={e => update({ classroom:e.target.value })}>
          <option value="">Tất cả</option>{choices.map(c => <option value={c.id} key={c.id}>{c.code}</option>)}</select></label>
      </>}
      {['from','to'].map(k => <label key={k}>{k === 'from' ? 'Từ ngày' : 'Đến ngày'}
        <input type="date" min={year.startDate} max={year.endDate} value={filters[k]} onChange={e => update({ [k]:e.target.value })} /></label>)}
    </div>
    {!compact && <div className="mg-bar">
      <button onClick={() => update({ from:year.startDate,to:year.endDate })}>Cả năm</button>
      {terms.filter(t => t.yearId === year.yearId).map(t => <button key={t.num} onClick={() => update({ from:t.startDate,to:t.endDate })}>Học kỳ {t.num}</button>)}
      <button onClick={() => update(range(year,'week',anchor))}>Tuần của ngày bắt đầu</button>
      <button onClick={() => update(range(year,'month',anchor))}>Tháng của ngày bắt đầu</button>
    </div>}
    <p>Chỉ tính các buổi đã chốt trong phạm vi được phép.</p>
    <Load path={'report?'+query}>{data => <Results key={query} data={data} query={query} compact={compact} />}</Load>
  </>
}

export default function Reports({ compact=false, user }) {
  return <section className="mg">
    <h1>{compact ? 'Tổng quan lớp chủ nhiệm' : 'Báo cáo chuyên cần'}</h1>
    {compact && <a href={homeroom.href}>Xem lớp tôi phụ trách →</a>}
    {user.role === 'ADMIN' || user.permissions?.includes('attendance.read') ?
      <Load path="options">{options => options.classes.length ? <Filters {...options} compact={compact} /> :
        <p>Chưa có lớp trong phạm vi của bạn.</p>}</Load> : <p>Bạn chưa có quyền xem điểm danh.</p>}
  </section>
}
