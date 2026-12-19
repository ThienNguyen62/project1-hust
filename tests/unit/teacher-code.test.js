import test from 'node:test'
import assert from 'node:assert/strict'
import { backend } from '../helpers/isolated-mysql.js'
import { TeacherService } from '../../backend/src/modules/teachers/services/teacher.service.js'
import { exportClasses } from '../../backend/src/modules/excel/services/classroom-export.service.js'
import { importWorkbook, template } from '../../backend/src/modules/excel/services/import.service.js'

const ExcelJS = backend('exceljs')

test('GV-BR-02 · thêm, sửa và kiểm tra mã trong Excel', async () => {
  const service = new TeacherService({ save: row => row })
  const book = new ExcelJS.Workbook()
  await book.xlsx.load(await template('teachers'))
  const codes = ['GV000','GV999','none','GV01','GV1000','gv001','GV0A1']
  for (const code of codes) {
    book.worksheets[0].addRow([code,'Test'])
    for (const id of [undefined,1]) {
      const save = service.save({code,name:'Test'},id)
      if (codes.indexOf(code)<2) assert.equal((await save).code,code)
      else await assert.rejects(save,{recordStatus:400})
    }
  }
  const permissions = {runAsAdmin: (_,run) => run({query:async()=>[[]]})}
  const result = await importWorkbook(permissions,1,'teachers',await book.xlsx.writeBuffer(),true)
  assert.equal(result.saved,false)
  assert.deepEqual(result.rows.map(r=>Boolean(r.error)),[false,false,true,true,true,true,true])
})

test('CROSS-17 · tách mã cũ none và lớp chưa phân công khi xuất', async () => {
  const service = {list:async()=>[{code:'10A',name:'A',teacherCode:'none',teacher:'Test'},{code:'10B',name:'B'}]}
  for (const [query,code] of [[{teacherCode:'none'},'10A'],[{teacher:'none'},'10B']]) {
    const book = new ExcelJS.Workbook()
    await book.xlsx.load(await exportClasses(service,1,query))
    assert.equal(book.worksheets[0].rowCount,2)
    assert.equal(book.worksheets[0].getCell('B2').value,code)
  }
})
