// Lọc theo quyền và thời gian, đếm số buổi có mặt, nghỉ có phép, nghỉ không phép và tính tỷ lệ chuyên cần.
import { isValidDate } from './academic-year.service.js'

export function ensure(ok, message, status = 400) {
  if (!ok) throw Object.assign(new Error(message), { recordStatus: status })
}

export function positive(value) {
  ensure(/^[1-9]\d{0,8}$/.test(String(value)) && ['number','string'].includes(typeof value), 'Mã không hợp lệ.')
  return Number(value)
}

function summarize(rows, group) {
  const groups = new Map()
  for (const row of rows) {
    const fields = group(row)
    const key = JSON.stringify(fields)
    if (!groups.has(key)) groups.set(key, { ...fields, P: 0, E: 0, U: 0 })
    const item = groups.get(key)
    item[row.mark]++
    if (fields.code && fields.classroom) {
      item.cells ??= {}
      item.cells[row.day + ' ' + row.shift] = row.mark
    }
  }
  return Array.from(groups.values(), item => ({
    ...item, rate: Number((100 * item.P / (item.P + item.E + item.U)).toFixed(2))
  }))
}

export class ReportService {
  constructor(repository) { this.repository = repository }

  actor(user) {
    if (user.role === 'ADMIN') return null
    ensure(user.role === 'GVCN' && user.permissions.includes('attendance.read'), 'Không có quyền xem báo cáo.', 403)
    return user.id
  }

  options(user) { return this.repository.options(this.actor(user)) }

  async report(user, query) {
    const { from, to } = query
    ensure(isValidDate(from) && isValidDate(to) && from <= to, 'Khoảng ngày không hợp lệ.')
    const year = positive(query.year)
    const grade = query.grade ? positive(query.grade) : null
    const classroom = query.classroom ? positive(query.classroom) : null
    const { classes } = await this.options(user)
    const selected = classes.find(c => c.yearId === year && (!grade || grade === c.grade) && (!classroom || classroom === c.id))
    ensure(selected, 'Lớp không thuộc phạm vi được xem.', 403)
    ensure(from >= selected.startDate && to <= selected.endDate, 'Ngày phải thuộc năm học đã chọn.')
    const search = String(query.search ?? '').trim().toLowerCase()
    ensure(search.length <= 120, 'Từ khóa quá dài.')
    const records = await this.repository.records(this.actor(user), year, grade, classroom, from, to)
    const rows = search ? records.filter(r => (r.code + ' ' + r.name).toLowerCase().includes(search)) : records
    return {
      year: selected.yearCode, from, to,
      total: summarize(rows, () => ({}))[0] ?? { P: 0, E: 0, U: 0, rate: null },
      days: summarize(rows, ({ day }) => ({ day })),
      grades: summarize(rows, ({ grade }) => ({ grade })),
      classes: summarize(rows, ({ grade, classroom }) => ({ grade, classroom })),
      students: summarize(rows, ({ code, name, classroom }) => ({ code, name, classroom })),
      individuals: summarize(rows, ({ code, name }) => ({ code, name })),
      columns: [...new Set(rows.map(row => row.day + ' ' + row.shift))]
    }
  }
}
