import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { randomUUID } from 'node:crypto'
import { isolated, backend } from '../helpers/isolated-mysql.js'
import { schoolDay } from '../../backend/src/modules/academics/services/current-year.service.js'

test('HS-TC-01/02 student status and workbook',{timeout:120000},() => isolated(async db => {
  const {getPool} = await import('../../backend/src/config/database.js')
  const pool = getPool()
  const q = async (sql,args=[]) => (await db.query(sql,args))[0]
  const {default:app}=await import('../../backend/src/app.js')
  const {hashPassword}=await import('../../backend/src/modules/auth/services/auth.service.js')
  const server=app.listen(0,'127.0.0.1')
  await once(server,'listening')
  let cookie=''
  const base='students'
  async function api(path,method='GET',body,status=200) {
    const res=await fetch('http://127.0.0.1:'+server.address().port+'/api/'+path,{
      method,headers:{Origin:process.env.CLIENT_ORIGIN,Cookie:cookie,'Content-Type':'application/json'},
      body:JSON.stringify(body)})
    assert.equal(res.status,status,method+' '+path)
    if(path==='auth/login') cookie=res.headers.get('set-cookie').split(';')[0]
    if(res.headers.get('content-type')?.includes('spreadsheet')) return Buffer.from(await res.arrayBuffer())
    return (await res.json()).data
  }
  try {
    const password=randomUUID()
    const hash=await hashPassword(password)
    await q("INSERT INTO TAI_KHOAN VALUES (1,'ADMIN','adm',?,'ACTIVE'),(2,'GVCN','gv',?,'ACTIVE')",[hash,hash])
    await q("INSERT INTO GIAO_VIEN (TaiKhoanID,MaGiaoVien,HoTen) VALUES (2,'GV001','A')")
    for(const status of [401,403]) {
      if(status===403) await api('auth/login','POST',{username:'gv',password})
      for(const path of [base,base+'/excel']) await api(path,'GET',undefined,status)
      await api(base,'POST',{},status)
    }
    await api('auth/login','POST',{username:'adm',password})
    const day=schoolDay()
    await q("INSERT INTO NAM_HOC (MaNamHoc,TuNgay,DenNgay) VALUES ('2026-2027',DATE_SUB(?,INTERVAL 1 MONTH),DATE_ADD(?,INTERVAL 1 MONTH))",[day,day])
    await q("INSERT INTO LOP_HOC (NamHocID,MaLop,TenLop,Khoi) VALUES (1,'A','A',10),(1,'B','B',10)")
    for(let i=1;i<=15;i++){
      await q("INSERT INTO HOC_SINH (MaHocSinh,HoTen,NgaySinh,GioiTinh) VALUES (?,?,'2010-01-01','Nam')",
        ['HS-2026-'+String(i).padStart(4,'0'),i===14?'Other':'Minh '+i])
      if(i===13) continue
      if(i===12) await q("INSERT INTO XEP_LOP (HocSinhID,LopHocID,TuNgay,DenNgay) VALUES (?,1,DATE_SUB(?,INTERVAL 1 DAY),?)",[i,day,day])
      else await q("INSERT INTO XEP_LOP (HocSinhID,LopHocID,TuNgay) VALUES (?,?,?)",[i,i===15?2:1,day])
    }
    await api('students/excel?yearId=abc','GET',undefined,400)
    const rows=await api(base)
    assert.equal(rows[0].enrollmentStatus,'Đang học')
    assert.equal(rows[11].enrollmentStatus,'Chưa xếp lớp')
    assert.equal(rows[12].enrollmentStatus,'Chưa xếp lớp')
    const book=new (backend('exceljs').Workbook)()
    await book.xlsx.load(await api('students/excel?yearId=1&classroomId=1&search=MINH'))
    const sheet=book.worksheets[0]
    assert.equal(sheet.rowCount,13)
    assert.equal(sheet.columnCount,7)
    assert.equal(sheet.getCell('G2').value,'Đang học')
    assert.equal(sheet.getCell('A13').value,12)
    assert.equal(sheet.getCell('G13').value,'Chưa xếp lớp')
    await api('students/excel?status=invalid','GET',undefined,400)
    const filtered=new (backend('exceljs').Workbook)()
    await filtered.xlsx.load(await api('students/excel?yearId=1&classroomId=1&search=MINH&status='+encodeURIComponent('Chưa xếp lớp')))
    assert.equal(filtered.worksheets[0].rowCount,2)
    assert.equal(filtered.worksheets[0].getCell('B2').value,'HS-2026-0012')
  } finally { server.close(); await pool.end() }
}))
