import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { randomUUID } from 'node:crypto'
import { backend, isolated } from '../helpers/isolated-mysql.js'
import { schoolDay } from '../../backend/src/modules/academics/services/current-year.service.js'

test('School workflows · HTTP + isolated MySQL',{timeout:120000},t => isolated(async db => {
  const {getPool} = await import('../../backend/src/config/database.js')
  const pool = getPool()
  const q = async (sql,args=[]) => (await db.query(sql,args))[0]
  const {default:app}=await import('../../backend/src/app.js')
  const {hashPassword}=await import('../../backend/src/modules/auth/services/auth.service.js')
  const server=app.listen(0,'127.0.0.1')
  await once(server,'listening')
  let cookie=''
  async function api(path,method='GET',body,status=200) {
    const binary=Buffer.isBuffer(body)
    const res=await fetch('http://127.0.0.1:'+server.address().port+'/api/'+path,{
      method,headers:{Origin:process.env.CLIENT_ORIGIN,Cookie:cookie,'Content-Type':binary?'application/octet-stream':'application/json'},
      body:binary?body:JSON.stringify(body)})
    assert.equal(res.status,status,method+' '+path)
    if(status>=400 || status===204) return
    if(!res.headers.get('content-type').includes('json')) {
      const book=new (backend('exceljs').Workbook)()
      await book.xlsx.load(await res.arrayBuffer())
      return book.worksheets[0]
    }
    if(path==='auth/login') cookie=res.headers.get('set-cookie').split(';')[0]
    return (await res.json()).data
  }
  try {
    const password=randomUUID()
    const hash=await hashPassword(password)
    await q("INSERT INTO TAI_KHOAN VALUES (1,'ADMIN','adm',?,'ACTIVE'),(2,'GVCN','gv',?,'ACTIVE')",[hash,hash])
    await q("INSERT INTO GIAO_VIEN (TaiKhoanID,MaGiaoVien,HoTen) VALUES (2,'GV001','A')")
    const today=schoolDay()
    const shift = offset => {
      const date = new Date(today+'T00:00:00Z')
      date.setUTCDate(date.getUTCDate()+offset)
      return date.toISOString().slice(0,10)
    }

    await q("INSERT INTO NAM_HOC (MaNamHoc,TuNgay,DenNgay) VALUES ('2026-2027',?,?)",[shift(-5),shift(5)])
    await q("INSERT INTO LOP_HOC (NamHocID,MaLop,TenLop,Khoi) VALUES (1,'A','A',10),(1,'B','B',10)")
    await q("INSERT INTO PHAN_CONG_CHU_NHIEM (GiaoVienID,LopHocID,TuNgay) VALUES (1,1,?)",[shift(-3)])
    await q("INSERT INTO HOC_SINH (MaHocSinh,HoTen,NgaySinh,GioiTinh) VALUES ('HS-2026-0001','Test','2010-01-01','Nam')")
    await q("INSERT INTO XEP_LOP (HocSinhID,LopHocID,TuNgay) VALUES (1,1,?)",[shift(-3)])

    const sessions=new Map()
    async function login(username) {
      if (!sessions.has(username)) {
        cookie='' // Each account signs in from a separate browser session.
        await api('auth/login','POST',{username,password})
        sessions.set(username,cookie)
      }
      cookie=sessions.get(username)
    }
    const admin = async () => { await login('adm') }
    const report = 'management/report?year=1&from='+shift(-3)+'&to='+today
    const codes = async () => (await api('teachers')).map(row=>row.code)

    await t.test('F1 · session, logout and role boundaries', async () => {
      await api('auth/me','GET',undefined,401)
      await login('gv')
      assert.equal((await api('auth/me')).role,'GVCN')
      for (const path of ['management/accounts','permissions/roles','teachers','management/logs',
        'dashboard/overview','management/template/teachers','management/homeroom/excel']) {
        await api(path,'GET',undefined,403)
      }
      await api('homeroom-assignments','POST',{},403)
      await api('auth/logout','POST',undefined,204)
      sessions.delete('gv')
      await api('auth/me','GET',undefined,401)
    })

    await t.test('Dashboard · current year, class sizes and private header', async () => {
      await admin()
      const data=await api('dashboard/overview')
      assert.equal(data.today,today)
      assert.equal(data.counts.classrooms,2)
      assert.equal(data.counts.students,1)
      assert.equal(data.counts.teachers,1)
      assert.equal(data.tasks.noHomeroom.length,1)
      assert.equal((await api('dashboard/header')).profile,null)
      await login('gv')
      const header=await api('dashboard/header')
      assert.equal(header.username,'gv')
      assert.ok(header.profile)
      assert.ok(Array.isArray(header.notices))
    })

    await t.test('F4.1 · teacher CRUD, duplicate and linked records', async () => {
      await admin()
      const body={code:'GV999',name:'Teacher'}
      await api('teachers','POST',{...body,code:'GV99'},400)
      const teacher=await api('teachers','POST',body,201)
      await api('teachers','POST',body,409)
      const path='teachers/'+teacher.id
      await api(path,'PUT',{...body,code:'GV000'})
      assert.ok((await codes()).includes('GV000'))
      await api(path,'DELETE')
      assert.deepEqual(await codes(),['GV001'])
      await api('teachers/1','DELETE',undefined,409)
    })

    await t.test('F1 · link account, prevent self-lock and revoke locked session', async () => {
      await admin()
      const teacher=await api('teachers','POST',{code:'GV002',name:'Second'},201)
      const body={teacher:teacher.id,username:'second',password}
      const id=await api('management/accounts','POST',body)
      await api('management/accounts','POST',{...body,username:'other'},409)
      await api('management/accounts/1','PUT',{action:'LOCKED'},400)
      await login('second')
      const session=cookie
      await admin()
      await api('management/accounts/'+id,'PUT',{action:'LOCKED'})
      cookie=session
      await api('auth/me','GET',undefined,401)
    })

    await t.test('F6 · locked sessions, search, Excel and teacher scope', async () => {
      await admin()
      assert.equal((await api(report)).total.rate,null)
      for (const [i,mark] of ['P','E','U','P'].entries()) {
        const [row]=await db.query("INSERT INTO BUOI_DIEM_DANH (LopHocID,NgayHoc,Buoi,TrangThai) VALUES (1,?,'AM',?)",
          [shift(i-3),i===3?'OPEN':'LOCKED'])
        await q('INSERT INTO CHI_TIET_DIEM_DANH VALUES (?,1,1,1,?,NULL)',[row.insertId,mark])
      }
      const result=await api(report)
      assert.deepEqual(result.total,{P:1,E:1,U:1,rate:33.33})
      assert.equal(result.individuals.length,1)
      assert.equal((await api(report+'&search=missing')).total.rate,null)
      const sheet=await api(report.replace('/report','/excel'))
      const individual=sheet.workbook.getWorksheet('Từng học sinh')
      assert.deepEqual(individual.getRow(2).values.slice(1),['HS-2026-0001','Test',1,1,1,33.33])
      assert.equal(sheet.workbook.getWorksheet('Chuyên cần').getCell('B2').value,'HS-2026-0001')
      await login('gv')
      await api(report+'&classroom=2','GET',undefined,403)
      assert.deepEqual((await api(report)).total,result.total)
      await q("UPDATE BUOI_DIEM_DANH SET TrangThai='OPEN' WHERE NgayHoc=?",[shift(-3)])
      assert.deepEqual((await api(report)).total,{P:0,E:1,U:1,rate:0})
    })

    await t.test('F4.2 · overlap rejection, replacement and history', async () => {
      await admin()
      const teacher=await api('teachers','POST',{code:'GV003',name:'Third'},201)
      const body={yearId:1,classroomId:1,teacherId:teacher.id,startDate:today}
      await api('homeroom-assignments','POST',body,409)
      await api('homeroom-assignments/1/replacement','POST',body,201)
      const rows=await q("SELECT GiaoVienID id, DenNgay=? ended, TuNgay=? started FROM PHAN_CONG_CHU_NHIEM ORDER BY TuNgay",[today,today])
      assert.equal(rows.length,2)
      assert.equal(rows[0].ended,1)
      assert.equal(rows[1].started,1)
      assert.equal(rows[1].id,teacher.id)
      await api('teachers/'+teacher.id,'DELETE',undefined,409)
    })

    await t.test('F7 · Excel preview, atomic import and audit trail', async () => {
      await admin()
      const sheet=await api('management/template/teachers')
      sheet.addRow(['GV004','Fourth'])
      const path='management/import/teachers'
      const file=await sheet.workbook.xlsx.writeBuffer()
      assert.equal((await api(path,'POST',file)).saved,false)
      assert.ok(!(await codes()).includes('GV004'))
      sheet.addRow(['GV001','Duplicate'])
      assert.equal((await api(path+'?save=1','POST',await sheet.workbook.xlsx.writeBuffer())).saved,false)
      assert.ok(!(await codes()).includes('GV004'))
      assert.equal((await api(path+'?save=1','POST',file)).saved,true)
      assert.ok((await codes()).includes('GV004'))
      assert.ok(JSON.stringify(await api('management/logs?search=IMPORT_EXCEL')).includes('IMPORT_EXCEL'))
    })

    await t.test('F3 · create, edit, enroll, transfer and preserve history', async () => {
      await admin()
      const student={code:'HS-2026-0002',name:'New',birthDate:'2010-02-03',gender:'Nam'}
      const {id}=await api('students','POST',student,201)
      const path='students/'+id
      await api(path,'PUT',{...student,name:'Updated'})
      const enroll=path+'/enrollments'
      const body={yearId:1,classroomId:2,startDate:shift(-1)}
      await api(enroll,'POST',body,201)
      await api(enroll,'POST',body,409)
      const [source]=await api(enroll)
      const move={...body,sourceId:source.id,classroomId:1,startDate:today}
      await api(enroll+'/transfer','POST',move,201)
      await api(enroll+'/transfer','POST',move,409)
      const history=await api(enroll)
      assert.equal(history.length,2)
      assert.equal(history.find(row=>row.classroomId===2).endDate,today)
      assert.equal(history.find(row=>row.classroomId===1).startDate,today)
      await api(path,'DELETE',undefined,409)
    })

    await t.test('F1 · fixed permissions, stale roles and last active admin', async () => {
      await admin()
      await api('permissions/roles/ADMIN','PUT',{},403)
      await api('permissions/roles/GVCN','PUT',{permissions:['attendance.write'],previousPermissions:[]},400)
      const path='permissions/accounts/2/role'
      const unchanged=await api(path,'PUT',{role:'GVCN',previousRole:'ADMIN'})
      assert.equal(unchanged.role,'GVCN')
      await api(path,'PUT',{role:'ADMIN',previousRole:'ADMIN'},409)
      await api('permissions/roles/GVCN','PUT',{permissions:['students.read'],previousPermissions:[]},409)
      await api('permissions/accounts/1/role','PUT',{role:'GVCN',previousRole:'ADMIN'},409)
      assert.equal((await api('auth/me')).role,'ADMIN')
    })

    await t.test('F1 · password change invalidates previous session', async () => {
      await login('gv')
      const next=randomUUID()
      await api('management/password','POST',{current:randomUUID(),password:next},403)
      await api('management/password','POST',{current:password,password:next})
      await api('auth/me','GET',undefined,401)
      await api('auth/login','POST',{username:'gv',password:next})
      assert.equal((await api('auth/me')).username,'gv')
    })
  } finally {
    server.close()
    await pool.end()
  }
}))
