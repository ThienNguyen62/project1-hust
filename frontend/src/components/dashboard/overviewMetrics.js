export const number = new Intl.NumberFormat('vi-VN')
export const percent = new Intl.NumberFormat('vi-VN', { style: 'percent', maximumFractionDigits: 1 })
export const totalAttendance = row => row.present + row.excused + row.unexcused

export function seriesFor({ today, attendance }, days) {
  const rows = new Map((days === 7 ? attendance.trend : attendance.trend30).map(row => [row.day, row]))
  return Array.from({ length: days }, (_, i) => {
    const date = new Date(today + 'T00:00:00Z')
    date.setUTCDate(date.getUTCDate() + i + 1 - days)
    const day = date.toISOString().slice(0, 10)
    const row = rows.get(day)
    const total = row ? totalAttendance(row) : 0
    return { ...row, day, label: day.slice(8) + '/' + day.slice(5, 7), total,
      rate: total ? row.present / total : null }
  })
}

// Break the path at days without any locked results.
export function segments(rows) {
  const paths = []
  rows.forEach(({ rate }, i) => {
    if (rate === null) return
    if (!i || rows[i-1].rate === null) paths.push([])
    paths.at(-1).push([(i + 0.5) * 600 / rows.length, 150 * (1 - rate)])
  })
  return paths
}
