// Tạo bảng Excel có định dạng và xuất báo cáo chuyên cần theo bộ lọc.
import { recordError } from '../../../shared/errors/record-error.js'
import { isValidDate } from '../../../shared/validators/date.validator.js'
import ExcelJS from 'exceljs'

export function sheet(book, title, headers, rows) {
  const tab = book.addWorksheet(title, { views: [{ state:'frozen', ySplit:1, xSplit:1 }] })
  tab.columns = headers.map(header => ({ header, width:header === 'Họ tên' ? 32 : 19 }))
  const first = tab.getRow(1)
  first.height = 24
  first.eachCell(cell => {
    cell.font = { bold:true, color:{ argb:'FFFFFFFF' } }
    cell.fill = { type:'pattern', pattern:'solid', fgColor:{ argb:'FF13665F' } }
  })
  tab.addRows(rows)
  return tab
}

export function exportReport(data) {
  const book = new ExcelJS.Workbook()
  const stats = ['Có mặt','Có phép','Không phép','Có mặt (%)']
  const counts = r => [r.P,r.E,r.U,r.rate]
  sheet(book,'Tổng quan',['Năm học','Từ ngày','Đến ngày',...stats],[[data.year,data.from,data.to,...counts(data.total)]])
  sheet(book,'Theo khối',['Khối',...stats],data.grades.map(r => [r.grade,...counts(r)]))
  sheet(book,'Theo lớp',['Khối','Lớp',...stats],data.classes.map(r => [r.grade,r.classroom,...counts(r)]))
  sheet(book,'Từng học sinh',['Mã học sinh','Họ tên',...stats],data.individuals.map(r => [r.code,r.name,...counts(r)]))
  sheet(book,'Chuyên cần',['Lớp','Mã học sinh','Họ tên',...stats,...data.columns],
    data.students.map(r => [r.classroom,r.code,r.name,...counts(r),...data.columns.map(k => r.cells[k] ?? null)]))
  return book.xlsx.writeBuffer()
}

export async function exportHomeroom(classrooms, { yearId, date, grade = '', status = '', search = '' }) {
  const labels = { '': 'Tất cả lớp', assigned: 'Đã có GVCN', unassigned: 'Chưa phân công' }
  if (typeof yearId !== 'string' || !Number.isSafeInteger(Number(yearId)) || !/^[1-9]\d*$/.test(yearId) ||
      typeof date !== 'string' || !isValidDate(date) || !['', '10', '11', '12'].includes(grade) ||
      typeof status !== 'string' || !Object.hasOwn(labels, status) || typeof search !== 'string') {
    throw recordError(400, 'Bộ lọc không hợp lệ.')
  }
  const keyword = search.trim().toLocaleLowerCase('vi')
  const rows = (await classrooms.list(Number(yearId), date)).filter(row =>
    (!grade || String(row.grade) === grade) &&
    (!status || (status === 'assigned') === Boolean(row.homeroomAssignmentId)) &&
    [row.code, row.name, row.teacher, row.teacherCode].some(value => value?.toLocaleLowerCase('vi').includes(keyword)))
  if (!rows.length) throw recordError(404, 'Không có lớp phù hợp.')
  if (rows[0].effectiveDate !== date) throw recordError(400, 'Ngày xem ngoài năm học.')

  const book = new ExcelJS.Workbook()
  const tab = book.addWorksheet('Phân công chủ nhiệm')
  tab.columns = [8, 18, 10, 34, 19, 23].map(width => ({ width }))
  tab.mergeCells('A1:F1')
  tab.getCell('A1').value = 'DANH SÁCH PHÂN CÔNG CHỦ NHIỆM'
  tab.getCell('A1').font = { bold: true, size: 14 }
  tab.getCell('A1').alignment = { horizontal: 'center' }
  tab.getRow(1).height = 26
  tab.mergeCells('A2:F2')
  tab.getCell('A2').value = `Năm học: ${rows[0].yearCode}    Ngày xem: ${date.split('-').reverse().join('/')}    Khối: ${grade || 'Tất cả'}    Trạng thái: ${labels[status]}`
  const header = tab.addRow(['STT', 'Mã lớp', 'Khối', 'Họ tên GVCN', 'Ngày bắt đầu', 'Trạng thái'])
  header.eachCell(cell => {
    cell.font = { bold: true }
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE7EFFC' } }
  })
  rows.forEach((row, index) => {
    const line = tab.addRow([index + 1, row.code, row.grade, row.teacher || 'Chưa phân công',
      row.assignmentStart ? new Date(row.assignmentStart) : '—', row.homeroomAssignmentId ? labels.assigned : labels.unassigned])
    line.getCell(5).numFmt = 'dd/mm/yyyy'
  })
  const edge = { style: 'thin', color: { argb: 'FFB8C6DA' } }
  tab.eachRow((row, index) => {
    if (index >= 3) row.eachCell(cell => { cell.border = { top: edge, bottom: edge, left: edge, right: edge } })
  })
  return book.xlsx.writeBuffer()
}

export async function exportStudents(service, filters, search = '', status = '') {
  if (!['', 'Đang học', 'Chưa xếp lớp'].includes(status)) {
    throw Object.assign(new Error('Trạng thái không hợp lệ.'), { status: 400 })
  }
  if (typeof search !== 'string') throw Object.assign(new Error('Từ khóa không hợp lệ.'), { status: 400 })
  const keyword = search.trim().toLocaleLowerCase('vi')
  const students = (await service.list(filters)).filter(row =>
    (!status || row.enrollmentStatus === status) &&
    [row.code, row.name].some(value => value.toLocaleLowerCase('vi').includes(keyword)))
  const book = new ExcelJS.Workbook()
  sheet(book, 'Học sinh', ['STT', 'Mã học sinh', 'Họ và tên', 'Ngày sinh', 'Giới tính', 'Địa chỉ', 'Trạng thái'],
    students.map((row, i) => [i + 1, row.code, row.name, row.birthDate.split('-').reverse().join('/'),
      row.gender, row.address || '—', row.enrollmentStatus]))
  return book.xlsx.writeBuffer()
}
