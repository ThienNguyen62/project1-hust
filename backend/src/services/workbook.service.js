// Tạo mẫu Excel, kiểm tra từng dòng khi nhập hồ sơ và xuất báo cáo chuyên cần.
import ExcelJS from 'exceljs'
import { StudentService } from './student.service.js'
import { TeacherService } from './teacher.service.js'
import { ensure } from './report.service.js'

const layouts = {
  students: {
    title: 'Học sinh', headers: ['Mã học sinh','Họ tên','Ngày sinh','Giới tính','Địa chỉ'],
    fields: ['code','name','birthDate','gender','address'], Service: StudentService,
    existing: 'SELECT MaHocSinh code FROM HOC_SINH',
    insert: 'INSERT INTO HOC_SINH (MaHocSinh,HoTen,NgaySinh,GioiTinh,DiaChi) VALUES (?,?,?,?,?)'
  },
  teachers: {
    title: 'Giáo viên', headers: ['Mã giáo viên','Họ tên','Email','Số điện thoại'],
    fields: ['code','name','email','phone'], Service: TeacherService,
    existing: 'SELECT MaGiaoVien code FROM GIAO_VIEN',
    insert: 'INSERT INTO GIAO_VIEN (MaGiaoVien,HoTen,Email,SoDienThoai) VALUES (?,?,?,?)'
  }
}

function layout(kind) {
  ensure(Object.hasOwn(layouts,kind), 'Loại hồ sơ không hợp lệ.')
  return layouts[kind]
}

function sheet(book, title, headers, rows) {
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

export function template(kind) {
  const { title, headers } = layout(kind)
  const book = new ExcelJS.Workbook()
  const tab = sheet(book,title,headers,[])
  tab.columns.forEach(column => { column.numFmt = '@' })
  return book.xlsx.writeBuffer()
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

const normalize = code => code.normalize('NFD').replace(/\p{M}/gu,'').toUpperCase().replaceAll('Đ','D')

async function readRows(spec, buffer) {
  ensure(Buffer.isBuffer(buffer) && buffer.length, 'Chọn tệp .xlsx hợp lệ.')
  const book = new ExcelJS.Workbook()
  try { await book.xlsx.load(buffer, { ignoreNodes:['drawing','picture','dataValidations'] }) }
  catch { ensure(false,'Không đọc được tệp .xlsx.') }
  const tab = book.worksheets[0]
  ensure(tab && book.worksheets.length === 1 && tab.rowCount <= 501 && tab.columnCount === spec.headers.length &&
    spec.headers.every((h,i) => tab.getCell(1,i+1).value === h), 'Dùng đúng mẫu Excel, tối đa 500 dòng dữ liệu.')
  const validator = new spec.Service({ save: row => row })
  const rows = []
  const seen = new Map()
  for (let number=2; number<=tab.rowCount; number++) {
    const line = tab.getRow(number)
    if (!line.hasValues) continue
    const item = { number, error:'' }
    rows.push(item)
    try {
      const input = {}
      spec.fields.forEach((field,index) => {
        let value = line.getCell(index+1).value ?? ''
        if (value instanceof Date && field === 'birthDate') value = value.toISOString().slice(0,10)
        ensure(typeof value === 'string' || typeof value === 'number', 'Chỉ dùng giá trị, không dùng công thức.')
        input[field] = String(value).trim()
      })
      item.data = await validator.save(input)
      const key = normalize(item.data.code)
      if (seen.has(key)) item.error = seen.get(key).error = 'Trùng mã trong tệp.'
      seen.set(key,item)
    } catch (error) {
      if (!error.recordStatus) throw error
      item.error = error.message
    }
  }
  ensure(rows.length, 'Tệp chưa có dữ liệu.')
  return rows
}

export async function importWorkbook(management, actor, kind, buffer, save) {
  const spec = layout(kind)
  const rows = await readRows(spec, buffer)
  return management.admin(actor, async db => {
    const [existing] = await db.query(spec.existing)
    const codes = new Set(existing.map(r => normalize(r.code)))
    for (const item of rows) {
      if (item.data && codes.has(normalize(item.data.code))) item.error = 'Mã đã tồn tại trong hệ thống.'
    }
    if (!save || rows.some(row => row.error)) return { rows, saved:false }
    for (const { data, number } of rows) {
      try { await db.execute(spec.insert, spec.fields.map(field => data[field])) }
      catch (err) {
        if (err.code === 'ER_DUP_ENTRY') ensure(false,'Dòng ' + number + ' trùng mã. Chưa lưu tệp.',409)
        throw err
      }
    }
    await management.repo.log(db,actor,'IMPORT_EXCEL',kind,rows.length,null,{ codes: rows.map(r => r.data.code) })
    return { rows, saved:true }
  })
}
