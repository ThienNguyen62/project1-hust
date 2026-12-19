import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { once } from 'node:events'
import { isolated, backend } from '../helpers/isolated-mysql.js'
import { schoolDay } from '../../backend/src/modules/academics/services/current-year.service.js'

test('F2.1 HTTP + isolated MySQL', {timeout:120000}, t => isolated(async db => {
  const { default: app } = await import('../../backend/src/app.js')
  const { getPool } = await import('../../backend/src/config/database.js')
  const { hashPassword } = await import('../../backend/src/modules/auth/services/auth.service.js')
  const server = app.listen(0, '127.0.0.1')
  await once(server,'listening')
  try {
    const q = async (sql, args=[]) => (await db.query(sql,args))[0]
    const count = async table => (await q('SELECT COUNT(*) n FROM ' + table))[0].n
    const password = randomUUID()
    const hash = await hashPassword(password)
    await q("INSERT INTO TAI_KHOAN VALUES (1,'ADMIN','adm',?,'ACTIVE'),(2,'GVCN','gv',?,'ACTIVE')",[hash,hash])
    const today = schoolDay()
    const n = Number(today.slice(0,4))
    const make = y => ({code:y+'-'+(y+1),startDate:y+'-09-01',endDate:(y+1)+'-05-31'})
    const old = {...make(n-1),endDate:n+'-12-31'}
    const now = {...make(n),startDate:n+'-01-01'}
    for(const y of [make(n-2),old]) {
      await q('INSERT INTO NAM_HOC (MaNamHoc,TuNgay,DenNgay,HienHanh) VALUES (?,?,?,?)',
        [y.code,y.startDate,y.endDate,Number(y!==old)])
    }
    const years='academic-years', current='management/current/'
    let cookie=''
    async function api(path=years,method='GET',body,expected=200) {
      const binary=Buffer.isBuffer(body)
      const res=await fetch('http://127.0.0.1:'+server.address().port+'/api/'+path,{
        method,headers:{Origin:process.env.CLIENT_ORIGIN,Cookie:cookie,
          'Content-Type':binary?'application/octet-stream':'application/json'},
        body:binary?body:JSON.stringify(body)})
      if(path==='auth/login') cookie=res.headers.get('set-cookie')?.split(';')[0] || ''
      if(res.status!==expected) assert.fail(method+' '+path+' '+res.status+' '+(await res.text()).slice(0,150))
      if(res.headers.get('content-type')?.includes('spreadsheet')) return Buffer.from(await res.arrayBuffer())
      const json=await res.json()
      return expected>=400 ? json.message : json.data
    }
    const post=(data,status=201)=>api(years,'POST',data,status)
    const put=(id,data,status=200)=>api(years+'/'+id,'PUT',data,status)
    const remove=(id,status=200)=>api(years+'/'+id,'DELETE',undefined,status)
    const select=(id,status=200)=>api(current+id,'PUT',undefined,status)
    const active=async()=> (await q('SELECT NamHocID id FROM NAM_HOC WHERE HienHanh=1')).map(x=>x.id)
    await api(years,'GET',undefined,401)
    await api('auth/login','POST',{username:'adm',password})
    assert.deepEqual(await active(),[2])
    assert.deepEqual(await q('SELECT TaiKhoanID actor,HanhDong action FROM NHAT_KY_THAO_TAC'),
      [{actor:1,action:'AUTO_SET_CURRENT_YEAR'}])
    await select(1,409)
    assert.match(await remove(2,409),/hiện hành/)
    await remove(999999,404)
    console.log('PASS 024 026 031 036 040 044')
    const future = make(n+4)
    for(const code of ['2026-2028','2026-2026','abc']) await post({...future,code},400)
    for(const invalid of [{startDate:'2025-09-01'},{endDate:'2028-01-01'},{startDate:'2026-02-29'},
      {startDate:'2027-01-01',endDate:'2026-12-31'}]) await post({...make(2026),...invalid},400)
    await post({...future,note:'a'.repeat(501)},400)
    const record=await post({...future,note:'a'.repeat(500)})
    assert.equal(record.note.length,500)
    const id=record.id
    const terms=years+'/'+id+'/semesters'
    const [a,b]=await api(terms)
    assert.equal(a.startDate,future.startDate)
    assert.equal(b.endDate,future.endDate)
    assert.equal(Date.parse(b.startDate)-Date.parse(a.endDate),86400000)
    await post(future,409)
    assert.equal(await count('NAM_HOC'),3)
    await select(id,409)
    assert.match(await put(id,{...future,startDate:(n+4)+'-09-02'},409),/học kỳ/)
    await put(id,{...future,note:'mới'})
    assert.equal((await api()).find(x=>x.id===id).note,'mới')
    assert.deepEqual(await api(terms),[a,b])
    const term=(changes,status)=>api(terms+'/'+a.id,'PUT',{...a,...changes},status)
    await term({startDate:(n+4)+'-08-31'},400)
    await term({endDate:b.startDate},409)
    await term({endDate:(n+4)+'-12-01'},200)
    const updated=await api(terms)
    assert.equal(updated[0].endDate,(n+4)+'-12-01')
    assert.deepEqual(updated[1],b)
    const edge={...make(n+5),startDate:(n+5)+'-09-01'}
    const beforeEdge={...make(n+4),endDate:edge.startDate}
    await remove(id)
    assert.equal(await count('HOC_KY'),0)
    assert.equal(await count('NAM_HOC'),2)
    assert.deepEqual((await q("SELECT HanhDong a FROM NHAT_KY_THAO_TAC WHERE LoaiDoiTuong='NAM_HOC' AND KhoaDoiTuong=? ORDER BY NhatKyID",[String(id)])).map(x=>x.a),
      ['CREATE_YEAR','UPDATE_YEAR','DELETE_YEAR'])
    console.log('PASS 007 009 010 011 012 013 015 020 022 023 030 037 038 039 042')
    const noTerms=await post({...beforeEdge,createSemesters:false})
    assert.equal(noTerms.semesterCount,0)
    await post(edge,409)
    assert.equal(await count('NAM_HOC'),3)
    const changed=await put(noTerms.id,future)
    assert.equal(changed.endDate,future.endDate)
    await post({...make(n+8),copyClasses:true},409)
    assert.equal(await count('NAM_HOC'),3)
    const logs=await count('NHAT_KY_THAO_TAC')
    await put(noTerms.id,future)
    assert.equal(await count('NHAT_KY_THAO_TAC'),logs)
    await post({...edge,copyClasses:true},409)
    assert.equal(await count('NAM_HOC'),3)
    assert.equal(await count('HOC_KY'),0)
    console.log('PASS 008 016 019 046 065 066')
    await q("INSERT INTO LOP_HOC VALUES (1,2,'10A1','10A1',10)")
    await q("INSERT INTO GIAO_VIEN (TaiKhoanID,MaGiaoVien,HoTen) VALUES (2,'GV001','A')")
    await q("INSERT INTO HOC_SINH (MaHocSinh,HoTen,NgaySinh,GioiTinh) VALUES ('HS-2026-0001','B','2010-01-02','Nam')")
    await q('INSERT INTO XEP_LOP (HocSinhID,LopHocID,TuNgay) VALUES (1,1,?)',[old.startDate])
    await q('INSERT INTO PHAN_CONG_CHU_NHIEM (GiaoVienID,LopHocID,TuNgay) VALUES (1,1,?)',[old.startDate])
    await q("INSERT INTO BUOI_DIEM_DANH VALUES (1,1,?,'AM','LOCKED')",[today])
    await q("INSERT INTO CHI_TIET_DIEM_DANH VALUES (1,1,1,1,'P',NULL)")
    const history=()=>Promise.all(['HOC_SINH','XEP_LOP','PHAN_CONG_CHU_NHIEM','BUOI_DIEM_DANH','CHI_TIET_DIEM_DANH'].map(t=>q('SELECT * FROM '+t)))
    const original=await history()
    assert.match(await put(2,{...old,startDate:(n-1)+'-09-02'},409),/xếp lớp/)
    const next=await post({...now,confirmed:[old.code],copyClasses:true})
    assert.deepEqual(await active(),[2])
    assert.deepEqual(await q('SELECT MaLop,TenLop,Khoi FROM LOP_HOC WHERE NamHocID=? AND LopHocID<>1',[next.id]),
      [{MaLop:'10A1',TenLop:'10A1',Khoi:10}])
    await select(next.id)
    await select(next.id)
    await api()
    await api()
    assert.equal(await count("NHAT_KY_THAO_TAC WHERE HanhDong='SET_CURRENT_YEAR'"),1)
    assert.deepEqual(await active(),[next.id])
    assert.match(await remove(2,409),/lớp/)
    assert.deepEqual(await history(),original)
    const scope=await api('attendance/scope?classroomId=1&date='+today+'&period=AM')
    assert.equal(scope.session.status,'LOCKED')
    assert.equal(scope.students[0].code,'HS-2026-0001')
    console.log('PASS 067')
    const board=await api('dashboard/overview')
    assert.equal(board.year.id,next.id)
    const query='?year=2&from='+today+'&to='+today
    assert.equal((await api('management/report'+query)).total.P,1)
    const ExcelJS=backend('exceljs')
    const book=new ExcelJS.Workbook()
    await book.xlsx.load(await api('management/excel'+query))
    assert(book.worksheets[0].rowCount>1)
    console.log('PASS 018 021 025 029 043 045 047 048 049')
    const template=new ExcelJS.Workbook()
    await template.xlsx.load(await api('management/template/students'))
    template.worksheets[0].addRow(['HS-2026-0002','Nguyễn Văn C','2010-01-01','Nam','Hà Nội'])
    const imported=await api('management/import/students?save=1','POST',await template.xlsx.writeBuffer())
    assert.equal(imported.saved,true,JSON.stringify(imported.rows))
    assert.deepEqual(await q('SELECT * FROM XEP_LOP'),original[1])
    console.log('PASS 050')
    const parallel=await Promise.all([1,2].map(()=>fetch('http://127.0.0.1:'+server.address().port+'/api/'+years,
      {method:'POST',headers:{Origin:process.env.CLIENT_ORIGIN,Cookie:cookie,'Content-Type':'application/json'},body:JSON.stringify(make(n+10))})))
    assert.deepEqual(parallel.map(r=>r.status).sort(),[201,409])
    await Promise.all([select(2),select(next.id)])
    assert.equal((await active()).length,1)
    const totals=()=>Promise.all(['NAM_HOC','HOC_KY','NHAT_KY_THAO_TAC'].map(count))
    const snapshot=await totals()
    // Reject the log in the disposable instance only.
    await q("CREATE TRIGGER fail_log BEFORE INSERT ON NHAT_KY_THAO_TAC FOR EACH ROW SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='test rollback'")
    await post(make(n+12),500)
    await q('DROP TRIGGER fail_log')
    assert.deepEqual(await totals(),snapshot)
    console.log('PASS 051 052 053')
    await api('auth/login','POST',{username:'gv',password})
    await api(years,'GET',undefined,403)
    await post(future,403)
    await put(2,old,403)
    await remove(2,403)
    await select(2,403)
    console.log('PASS 041')
    // Advance only the Node clock. MySQL session timestamps still use UTC_TIMESTAMP.
    t.mock.timers.enable({apis:['Date'], now:Date.UTC(n+20,6,1)})
    await api('auth/login','POST',{username:'adm',password})
    assert.deepEqual(await active(),[])
    assert.equal((await api('dashboard/overview')).year,null)
    assert.equal((await api(years+'/2/classes'))[0].code,'10A1')
    assert.equal((await api('management/report'+query)).total.P,1)
    t.mock.timers.reset()
    const logCount=await count('NHAT_KY_THAO_TAC')
    await api()
    await api()
    assert.deepEqual(await active(),[next.id])
    assert.equal(await count('NHAT_KY_THAO_TAC'),logCount+1)
    console.log('PASS 059 068')
    // F2.1.1: keep time deterministic without changing the MySQL clock.
    const base=n+25
    t.mock.timers.enable({apis:['Date'],now:Date.UTC(base,6,1)})
    const empty=async y=>post({...make(y),createSemesters:false})
    const addClass=async (yearId,code)=> (await q(
      'INSERT INTO LOP_HOC (NamHocID,MaLop,TenLop,Khoi) VALUES (?,?,?,10)',[yearId,code,code])).insertId
    const editable=await empty(base+1)
    const renamed=await put(editable.id,make(base))
    assert.equal(renamed.code,make(base).code)
    const started={...make(base),startDate:base+'-06-01',note:'mở'}
    assert.equal((await put(editable.id,started)).designated,1)
    assert.deepEqual(await active(),[editable.id])
    const [[log]]=await db.query("SELECT DuLieuTruoc b,DuLieuSau a FROM NHAT_KY_THAO_TAC WHERE HanhDong='UPDATE_YEAR' AND KhoaDoiTuong=? ORDER BY NhatKyID DESC LIMIT 1",[String(editable.id)])
    assert.equal(log.b.startDate,renamed.startDate)
    assert.equal(log.b.designated,0)
    assert.equal(log.a.startDate,started.startDate)
    assert.equal(log.a.note,started.note)
    assert.equal(log.a.designated,1)
    assert.match(await put(editable.id,make(base+1),409),/đang diễn ra/)
    const ended=make(n-2)
    assert.match(await put(1,{...ended,endDate:(n-1)+'-06-01'},409),/đã kết thúc/)
    assert.equal((await put(1,{...ended,note:'lưu trữ'})).note,'lưu trữ')
    assert.equal((await put(editable.id,make(base))).designated,0)
    assert.deepEqual(await active(),[])
    console.log('PASS 071 072 074 079 080 085')

    const termYear=await post(make(base+3))
    const termPath=years+'/'+termYear.id+'/semesters'
    const keep=await api(termPath)
    const expanded={...make(base+3),startDate:(base+3)+'-08-15',endDate:(base+4)+'-06-15'}
    assert.equal((await put(termYear.id,expanded)).endDate,expanded.endDate)
    assert.deepEqual(await api(termPath),keep)
    assert.match(await put(termYear.id,make(base+7),409),/lớp hoặc học kỳ/)
    const y=base+5
    const bare=await empty(y)
    const cls=await addClass(bare.id,'10A1')
    const range={...make(y),startDate:y+'-08-01'}
    assert.equal((await put(bare.id,range)).startDate,range.startDate)
    assert.match(await put(bare.id,make(base+7),409),/lớp hoặc học kỳ/)
    const boundary=(y+1)+'-06-01'
    await q('INSERT INTO PHAN_CONG_CHU_NHIEM (GiaoVienID,LopHocID,TuNgay,DenNgay) VALUES (1,?,?,?)',
      [cls,range.startDate,boundary])
    const short={...range,endDate:(y+1)+'-05-30'}
    assert.match(await put(bare.id,short,409),/phân công chủ nhiệm/)
    assert.match(await put(bare.id,make(y),409),/phân công chủ nhiệm/)
    const wider={...range,startDate:y+'-07-31'}
    assert.equal((await put(bare.id,wider)).endDate,range.endDate)
    await q("INSERT INTO BUOI_DIEM_DANH (LopHocID,NgayHoc,Buoi,TrangThai) VALUES (?,?,'AM','PLANNED')",[cls,wider.startDate])
    assert.match(await put(bare.id,range,409),/điểm danh/)
    const bounds=(await api()).find(row=>row.id===bare.id).limits
    assert(bounds.some(b=>b.label==='phân công chủ nhiệm' && b.lastDay===range.endDate))
    assert(bounds.some(b=>b.label==='điểm danh' && b.firstDay===wider.startDate))
    console.log('PASS 073 075 076 077 084')

    const other=await empty(y+1)
    const dest=await addClass(other.id,'10B1')
    await q('INSERT INTO XEP_LOP (HocSinhID,LopHocID,TuNgay) VALUES (1,?,?),(1,?,?)',
      [cls,range.startDate,dest,make(y+1).startDate])
    const longer={...wider,endDate:make(y+1).startDate,confirmed:[other.code]}
    assert.match(await put(bare.id,longer,409),/Trùng lịch xếp lớp/)
    const dayBefore={...wider,endDate:(y+1)+'-08-31'}
    assert.match(await put(bare.id,{...dayBefore,confirmed:[other.code]},409),/tải lại/i)
    assert.equal((await put(bare.id,dayBefore)).endDate,dayBefore.endDate)
    await q('UPDATE XEP_LOP SET DenNgay=? WHERE LopHocID=?',[make(y+1).startDate,cls])
    assert.match(await put(bare.id,wider,409),/xếp lớp/)
    assert.equal((await put(bare.id,{...dayBefore,startDate:y+'-07-30'})).endDate,dayBefore.endDate)
    assert.equal((await q('SELECT COUNT(*) n FROM XEP_LOP WHERE LopHocID=? AND DenNgay=?',[cls,make(y+1).startDate]))[0].n,1)
    assert.deepEqual(await active(),[])
    t.mock.timers.reset()
    console.log('PASS 078 083 086')
  } finally {
    server.close()
    await getPool().end()
  }
}))
