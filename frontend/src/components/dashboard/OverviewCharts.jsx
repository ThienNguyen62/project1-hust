import { useState } from 'react'
import { classrooms } from '../../navigation.js'
import { number, percent, seriesFor, segments } from './overviewMetrics.js'
import './OverviewCharts.css'

const marks = [['present','Có mặt','teal'], ['excused','Vắng có phép','amber'], ['unexcused','Vắng không phép','brick']]

function Tip({ text }) {
  return <span className="ov-tip" role="tooltip">{text}</span>
}

function Ring({ title, total, value, labels, radial }) {
  const ratio = total ? value / total : 0
  const details = labels.map((label, i) => {
    const count = i ? total - value : value
    return { label, count, text: label + ': ' + number.format(count) + ' · ' + percent.format(count / (total || 1)) }
  })
  return <section className={'ov-card ov-ring ' + (radial ? 'violet' : 'blue')}>
    <h2>{title}</h2>
    {!total ? <p className="ov-empty">{total === 0 ? 'Chưa có ' + (radial ? 'lớp học.' : 'hồ sơ học sinh.') : 'Chưa có dữ liệu phân bố.'}</p> :
      <>
        <div className="ov-gauge" tabIndex={0} role="img" aria-label={details.map(d => d.text).join(', ')}>
          <svg viewBox="0 0 120 120" aria-hidden="true" strokeWidth={radial ? 10 : 19} fill="none">
            <circle cx="60" cy="60" r="48" stroke="var(--rest)" />
            <circle cx="60" cy="60" r="48" stroke="var(--color)" pathLength="100"
              strokeDasharray={ratio * 100 + ' 100'} strokeLinecap={radial && value ? 'round' : 'butt'} transform="rotate(-90 60 60)" />
          </svg>
          <div><strong>{radial ? percent.format(ratio) : number.format(total)}</strong>{radial ? 'Đã phân công' : 'Hồ sơ'}</div>
          <Tip text={details.map(d => d.text).join(' • ')} />
        </div>
        {details.map(({label,count,text}, i) => <div key={label} className="ov-key" tabIndex={0}>
          <i style={{background:i ? 'var(--rest)' : 'var(--color)'}} />{label}<b>{number.format(count)}</b><Tip text={text}/>
        </div>)}
      </>}
  </section>
}

function Area({ rows }) {
  return <svg className="ov-area" viewBox="0 0 600 150" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="ov-wave" x2="0" y2="1">
      <stop stopColor="#5089ff" stopOpacity=".43"/><stop offset="1" stopColor="#a6bdff" stopOpacity=".05"/>
    </linearGradient></defs>
    {segments(rows).map(points => <g key={points[0][0]}>
      <polygon points={[ [points[0][0],150], ...points, [points.at(-1)[0],150] ].join(' ')} fill="url(#ov-wave)"/>
      <polyline points={points.join(' ')} stroke="#426ce6" strokeWidth="3" fill="none" vectorEffect="non-scaling-stroke"/>
    </g>)}
  </svg>
}

function DailyChart({ data, stacked }) {
  const [days, setDays] = useState(7)
  const [selectedDay, selectDay] = useState('')
  const rows = seriesFor(data, days)
  const selected = rows.find(row => row.day === selectedDay) || rows.findLast(row => row.total)
  const max = Math.max(...rows.map(r => r.total))
  const top = stacked ? Math.ceil(max / 2) * 2 : 100
  return <section className="ov-card ov-wide">
    <header><h2>{stacked ? 'Chuyên cần theo ngày' : 'Xu hướng chuyên cần'}</h2>
      {!stacked && data.attendance.trend30 && <div className="ov-switch">
        {[7,30].map(n => <button key={n} aria-pressed={n === days} onClick={() => setDays(n)}>{n} ngày</button>)}
      </div>}
    </header>
    <p>{stacked ? 'Lượt điểm danh · 7 ngày' : 'Tỷ lệ có mặt (%)'} · Buổi đã chốt</p>
    {!max ? <p className="ov-empty">Chưa có kết quả đã chốt trong {days} ngày qua.</p> :
      <>
        <div className="ov-plot">
          {[top,top/2,0].map(t => <span className="ov-axis" key={t} style={{bottom:t/top*100+'%'}}>{number.format(t)}</span>)}
          {!stacked && <Area rows={rows}/>}
          {rows.map((row,i) => {
            const info = row.label + ' · ' + (row.total ?
              percent.format(row.rate) + ' · ' + number.format(row.total) + ' lượt — ' +
                marks.map(([k,label]) => label + ': ' + number.format(row[k])).join(', ') : 'Chưa có dữ liệu')
            return <button key={row.day} aria-label={info} className="ov-hit"
              aria-pressed={stacked ? selected?.day === row.day : undefined}
              onClick={() => selectDay(row.day)} onFocus={() => selectDay(row.day)}
              style={{'--shift': i < days*.33 ? '-10%' : i >= days*.67 ? '-90%' : '-50%'}}>
              {row.total > 0 && (stacked ?
                <span className="ov-stack">{marks.map(([k,,tone]) =>
                  <i key={k} className={tone} style={{height:row[k]/top*100+'%'}}/>)}</span> :
                <i className="ov-point" style={{bottom:row.rate*100+'%'}}/>)}
              {(days === 7 || i % 6 === 2) && <span className="ov-date">{row.label}</span>}
              <Tip text={info}/>
            </button>
          })}
        </div>
        <div className="ov-legend">
          {stacked && <b>{selected.label}</b>}
          {stacked ? marks.map(([k,label,tone]) =>
          <span key={k}><i className={tone}/>{label} {selected.total ? number.format(selected[k]) : '—'}</span>) : <span><i className="blue"/>Có mặt · Khoảng trống là ngày chưa có dữ liệu</span>}</div>
      </>}
  </section>
}

function Grades({ grades }) {
  const total = grades.reduce((sum,g) => sum + g.students, 0)
  return <section className="ov-card ov-half">
    <header><h2>Phân bố theo khối</h2><a href={classrooms.href}>Quản lý lớp học →</a></header>
    {grades.map(({grade, students, classrooms: count}, i) =>
      <div tabIndex={0} className={'ov-grade ' + ['blue','violet','teal'][i]} key={grade}>
        <b>Khối {grade}</b><span>{number.format(students)} học sinh · {count} lớp</span>
        <progress aria-label={'Tỷ trọng học sinh khối ' + grade} value={students} max={total || 1}/>
        <Tip text={total ? percent.format(students/total) + ' học sinh đang thuộc lớp' : 'Chưa có học sinh thuộc lớp'}/>
      </div>)}
  </section>
}

function Progress({ sessions: {total, recorded, locked} }) {
  return <section className="ov-card ov-half ov-progress teal">
    <h2>Điểm danh hôm nay</h2>
    {total ? <>
      <strong>{percent.format(recorded/total)}</strong> {recorded}/{total} buổi đã ghi nhận
      <progress value={recorded} max={total} aria-label="Tiến độ điểm danh"/>
      <div className="ov-legend"><span><i className="teal"/>{locked} đã chốt</span>
        <span><i className="amber"/>{recorded-locked} chờ chốt</span><span><i className="brick"/>{total-recorded} chưa ghi</span></div>
    </> : <p className="ov-empty">Hôm nay chưa có buổi điểm danh theo lịch.</p>}
  </section>
}

export function OverviewCharts({ data }) {
  const total = data.counts.classrooms
  return <div className="ov-grid">
    <DailyChart data={data}/>
    <Ring title="Phân bố học sinh" total={data.membership?.total} value={data.membership?.assigned}
      labels={['Đang thuộc lớp','Chưa thuộc lớp']}/>
    <DailyChart data={data} stacked/>
    <Ring title="Phân công chủ nhiệm" total={total} value={total-data.tasks.noHomeroom.length}
      labels={['Đã có GVCN','Chưa có GVCN']} radial/>
    <Grades grades={data.grades}/>
    <Progress sessions={data.todaySessions}/>
  </div>
}
