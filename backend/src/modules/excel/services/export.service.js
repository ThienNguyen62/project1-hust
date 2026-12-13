// Tạo bảng Excel có định dạng và xuất báo cáo chuyên cần theo bộ lọc.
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
