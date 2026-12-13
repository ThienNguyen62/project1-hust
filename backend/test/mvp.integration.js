import app from '../src/app.js'
import {getPool} from '../src/config/database.js'
import {hashPassword} from '../src/modules/auth/services/auth.service.js'
import assert from 'node:assert/strict'
import ExcelJS from 'exceljs'
import {randomBytes} from 'node:crypto'
import {once} from 'node:events'
assert.equal(process.env.DB_HOST,'127.0.0.1')
assert.ok(process.env.DB_PORT && process.env.DB_PORT !== '3306' && process.env.MVP_TEST_DIR)
const pool=getPool()
const [[meta]]=await pool.query('select @@datadir dir')
assert.ok(process.env.MVP_TEST_DIR && /[\\/]school-mvp-[a-f0-9]{32}[\\/]?$/i.test(meta.dir)
  && meta.dir.replace(/[\\/]+$/,'').toLowerCase() === process.env.MVP_TEST_DIR.toLowerCase(),
  'Cần MySQL thử riêng với thư mục school-mvp-<32 chữ số hex> và MVP_TEST_DIR trùng @@datadir.')
// Chạy trên MySQL thử riêng đã nạp schema.sql và seed.sql, trong năm học mẫu 2026-2027.
const server=app.listen(0,'127.0.0.1')
await once(server,'listening')
const url='http://127.0.0.1:'+server.address().port+'/api/'
const m='management/'
let n=0
async function api(cookie,path,method='GET',body,status=200){
 const binary=Buffer.isBuffer(body)
 const r=await fetch(url+path,{method,headers:{origin:'http://localhost:5173',cookie,'content-type':binary?'application/octet-stream':'application/json'},body:binary?body:JSON.stringify(body)})
 if(r.status!==status)throw Error(path+' '+r.status+' '+(await r.text()).slice(0,180))
 n++
 if(status!==200)return
 if(path==='auth/login')return r.headers.get('set-cookie').split(';')[0]
 if(r.headers.get('content-disposition')){
   const book=new ExcelJS.Workbook();await book.xlsx.load(await r.arrayBuffer());return book
 }
 return (await r.json()).data
}
const login=(username,password,status)=>api('','auth/login','POST',{username,password},status)
const pw=randomBytes(12).toString('hex')
const suffix=pw.slice(0,6)
try{
 await pool.execute("UPDATE TAI_KHOAN SET MatKhauBam=? WHERE TenDangNhap='admin-demo'",[await hashPassword(pw)])
 const a=await login('admin-demo',pw),g=await login('gvcn-phancong-demo','GvcnDemo!2029')
 assert.equal((await api(a,'auth/me')).role,'ADMIN')
 await api('',m+'report','GET',undefined,401)
 assert.equal((await api(g,'auth/me')).verifiedHash,undefined)
 for(const p of ['accounts','logs','template/students'])await api(g,m+p,'GET',undefined,403)
 await api(a,'permissions/roles')
 await api(a,'permissions/accounts')
 await api(a,'dashboard/overview')
 const {classes}=await api(g,m+'options')
 const cls=classes.find(c=>c.code==='10-DD-MAU')
 const year=cls.yearId
 // Kiểm tra các router sau khi tách module, gồm cả trường hợp chưa đăng nhập và thiếu quyền.
 for (const path of ['teachers', 'students', 'academic-years/'+year+'/classes', 'academic-years/'+year+'/semesters']) {
   await api('',path,'GET',undefined,401)
   await api(g,path,'GET',undefined,403)
   assert.ok(Array.isArray(await api(a,path)))
 }
 assert.ok(Array.isArray(await api(g,'homeroom-assignments')))
 assert.equal((await api(g,'dashboard/header')).role,'GVCN')
 assert.equal((await api(a,'dashboard/header')).role,'ADMIN')
 await api(g,'dashboard/overview','GET',undefined,403)
 await api(a,'academic-years/invalid/classes','GET',undefined,400)
 await api(g,'attendance/scope?classroomId=invalid','GET',undefined,400)
 await api(a,'teachers','POST',{},400)
 await api(a,'academic-years/'+year+'/semesters','POST',{},400)
 const args={classroomId:cls.id,period:'AM',date:'2026-11-11'}
 const q=new URLSearchParams(args)
 const rep='?year='+year+'&from=2026-11-01&to=2026-12-13&classroom='+cls.id
 const report=()=>api(g,m+'report'+rep)
 const other=(await api(a,m+'options')).classes.find(c=>c.code==='10-DB-MAU')
 const scope=rep.replace(/classroom=.*/,'classroom='+other.id)
 await api(g,m+'excel'+scope,'GET',undefined,403)
 await api(g,m+'report'+scope,'GET',undefined,403)
 assert.equal((await api(a,m+'report'+scope)).columns.length,2)
 const roster=await api(g,'homeroom/students?classroomId='+cls.id+'&date='+args.date)
 assert.ok(roster)
 const {students,session}=await api(g,'attendance/scope?'+q)
 if(session?.status==='LOCKED')await api(a,'attendance/unlock','POST',args)
 assert.equal(students.length,2)
 const entries=students.map((s,i)=>({studentId:s.id,enrollmentId:s.enrollmentId,status:i?'E':'P',note:null,previousNote:s.note,previousStatus:s.status}))
 if(!students[1].status){
 await api(g,'attendance/results','PUT',{...args,entries:entries.slice(0,1)})
 await api(g,'attendance/lock','POST',args,409)
 }
 await api(g,'attendance/results','PUT',{...args,entries})
 await api(g,'attendance/lock','POST',args)
 await api(g,'attendance/results','PUT',{...args,entries},409)
 await api(g,'attendance/unlock','POST',args,403)
 assert.equal((await report()).total.rate,50)
 const target=(await api(a,m+'options')).classes.find(c=>c.code==='12-DB-MAU')
 const nextDay={yearId:year,classroomId:target.id,startDate:'2026-11-12',sourceId:students[0].enrollmentId}
 const transfer='students/'+students[0].id+'/enrollments/transfer'
 await api(a,transfer,'POST',{...nextDay,startDate:'2026-11-11'},409)
 await api(a,transfer,'POST',nextDay,201)
 assert.equal((await report()).total.rate,50)
 const nextScope=await api(g,'attendance/scope?'+new URLSearchParams({...args,date:nextDay.startDate}))
 assert.equal(nextScope.students.length,1)
 const filtered=await api(g,m+'excel'+rep+'&search=9101')
 assert.equal(filtered.worksheets[4].rowCount,2)
 await pool.execute("UPDATE PHAN_CONG_CHU_NHIEM SET DenNgay='2026-11-11' WHERE LopHocID=?",[cls.id])
 assert.equal((await report()).total.rate,null)
 await pool.execute("UPDATE PHAN_CONG_CHU_NHIEM SET DenNgay='2026-11-12' WHERE LopHocID=?",[cls.id])
 assert.equal((await report()).total.rate,50)
 await api(g,'attendance/results','PUT',{...args,entries},403)
 await pool.execute("UPDATE PHAN_CONG_CHU_NHIEM SET DenNgay=NULL WHERE LopHocID=?",[cls.id])
 await pool.execute("UPDATE XEP_LOP SET DenNgay='2026-11-11' WHERE XepLopID=?",[students[1].enrollmentId])
 assert.equal((await report()).total.rate,100)
 await pool.execute("UPDATE XEP_LOP SET DenNgay=NULL WHERE XepLopID=?",[students[1].enrollmentId])
 await pool.query("UPDATE VAI_TRO_QUYEN SET Bat=0 WHERE MaQuyen='attendance.read'")
 await api(g,m+'excel'+rep,'GET',undefined,403)
 await pool.query("UPDATE VAI_TRO_QUYEN SET Bat=1 WHERE MaQuyen='attendance.read'")
 const book=await api(g,m+'excel'+rep)
 assert.equal(book.worksheets[4].rowCount,3)
 await api(a,'attendance/unlock','POST',args)
 assert.equal((await report()).total.rate,null)
 assert.ok((await api(g,'attendance/history?'+q)).length)
 await api(a,m+'current/'+year,'PUT')
 await api(g,m+'current/'+year,'PUT',undefined,403)
 await api(a,m+'current/999999','PUT',undefined,404)
 await api(a,m+'accounts/'+(await api(a,'auth/me')).id,'PUT',{action:'LOCKED'},400)
 await api(g,m+'import/students','POST',Buffer.from('test'),403)
 await api(a,m+'import/students','POST',Buffer.from('test'),400)
 assert.ok((await api(a,'academic-years')).find(y=>y.id===year).designated)
 await api(a,'academic-years/'+year,'DELETE',undefined,409)
 console.log('Reports, enrollment, attendance, current year OK',n)
 for(const kind of ['teachers','students']){
  const template=await api(a,m+'template/'+kind)
  const tab=template.worksheets[0]
  const row=kind==='students'?['HS-2026-'+(1000+parseInt(suffix,16)%8000),'Học sinh mẫu','2010-12-01','Nữ','']:['GV-'+suffix,'Giáo viên mẫu','','']
  tab.addRow(row)
  const valid=await template.xlsx.writeBuffer()
  tab.addRow(row)
  const send=(buffer,save)=>api(a,m+'import/'+kind+'?save='+save,'POST',buffer)
  assert.equal((await send(await template.xlsx.writeBuffer(),1)).saved,false)
  assert.equal((await send(valid,0)).rows[0].error,'')
  assert.equal((await send(valid,1)).saved,true)
  assert.equal((await send(valid,1)).saved,false)
 }
 const teacher=(await api(a,m+'accounts')).teachers.find(t=>t.code==='GV-'+suffix).id
 const username='gv-'+suffix
 const id=await api(a,m+'accounts','POST',{teacher,username,password:pw})
 await api(a,m+'accounts','POST',{teacher,username:username+'2',password:pw},409)
 const edit=(action,data={})=>api(a,m+'accounts/'+id,'PUT',{action,...data})
 const one=await login(username,pw),two=await login(username,pw)
 await edit('LOCKED')
 for(const c of [one,two])await api(c,'auth/me','GET',undefined,401)
 await login(username,pw,401)
 await edit('ACTIVE')
 const three=await login(username,pw)
 await edit('reset',{password:pw+'new'})
 await api(three,'auth/me','GET',undefined,401)
 const four=await login(username,pw+'new')
 await api(four,m+'password','POST',{current:'incorrect',password:pw},403)
 await api(four,m+'password','POST',{current:pw+'new',password:pw})
 await api(four,'auth/me','GET',undefined,401)
 await edit('rename',{username:username+'x'})
 const last=await login(username+'x',pw)
 await api(last,'auth/logout','POST',undefined,204)
 await api(last,'auth/me','GET',undefined,401)
 const logs=await api(a,m+'logs?search=PASSWORD')
 assert.ok(logs.length>=2 && !JSON.stringify(logs).includes(pw))
 console.log('Passed HTTP checks',n)
}finally{server.close();await pool.end()}
