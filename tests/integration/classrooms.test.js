import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { randomUUID } from 'node:crypto'
import { isolated, backend } from '../helpers/isolated-mysql.js'
import { ClassroomRepository } from '../../backend/src/modules/academics/repositories/classroom.repository.js'
import { ClassroomService } from '../../backend/src/modules/academics/services/classroom.service.js'
import { exportClasses } from '../../backend/src/modules/excel/services/classroom-export.service.js'

test('F2.3 isolated MySQL transactions and dependencies',{timeout:120000},() => isolated(async db => {
  const {getPool} = await import('../../backend/src/config/database.js')
  const pool = getPool()
  const service = new ClassroomService(new ClassroomRepository(getPool))
  const q = async (sql,args=[]) => (await db.query(sql,args))[0]
  const {default:app}=await import('../../backend/src/app.js')
  const {hashPassword}=await import('../../backend/src/modules/auth/services/auth.service.js')
  const server=app.listen(0,'127.0.0.1')
  await once(server,'listening')
  let cookie=''
  const base='academic-years/1/classes'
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
      for(const path of [base,base+'/1',base+'/excel']) await api(path,'GET',undefined,status)
      await api(base,'POST',{},status)
    }
    await api('auth/login','POST',{username:'adm',password})
    await q("INSERT INTO NAM_HOC (MaNamHoc,TuNgay,DenNgay,HienHanh) VALUES ('2090-2091','2090-09-01','2091-05-31',0),('2000-2001','2000-09-01','2001-05-31',0)")
    const input = {code:'Alpha',name:'Lớp mẫu',grade:10}
    const first = await service.save(1,input,undefined,1)
    await assert.rejects(service.save(1,{...input,code:'alpha',name:'Khác'},undefined,1),e => e.recordStatus===409)
    await assert.rejects(service.save(1,{...input,code:'Beta',name:'LỚP MẪU'},undefined,1),e => e.recordStatus===409)
    await assert.rejects(service.save(2,input,undefined,1),e => e.recordStatus===409)
    await service.save(1,{...input,grade:11},first.id,1)
    await q("INSERT INTO HOC_SINH (MaHocSinh,HoTen,NgaySinh,GioiTinh) VALUES ('HS-2090-0001','Học sinh','2075-01-01','Nam')")
    await q("INSERT INTO XEP_LOP (HocSinhID,LopHocID,TuNgay,DenNgay) VALUES (1,?,'2090-09-01','2090-10-01')",[first.id])
    await assert.rejects(service.save(1,{...input,grade:12},first.id,1),e => e.recordStatus===409)
    await assert.rejects(service.remove(1,first.id,1),e => e.recordStatus===409)
    assert.equal((await service.list(1,'2090-09-30'))[0].size,1)
    assert.equal((await service.list(1,'2090-10-01'))[0].size,0)
    assert.equal((await api(base+'/'+first.id+'?date=2090-09-30')).students.length,1)
    assert.ok((await exportClasses(service,1,{date:'2090-09-30'})).length>100)
    const second = await service.save(1,{code:'B',name:'B',grade:12},undefined,1)
    await service.remove(1,second.id,1)
    assert.equal((await q('SELECT COUNT(*) n FROM NHAT_KY_THAO_TAC'))[0].n,4)
    assert.equal((await q('SELECT COUNT(*) n FROM LOP_HOC'))[0].n,1)
    const logs=await q("SELECT * FROM NHAT_KY_THAO_TAC ORDER BY NhatKyID")
    assert.deepEqual(logs.map(l=>l.HanhDong),['CLASS_CREATE','CLASS_UPDATE','CLASS_CREATE','CLASS_DELETE'])
    assert.ok(logs.every(l=>l.TaiKhoanID===1))
    assert.equal(logs[1].DuLieuTruoc.grade,10)
    assert.equal(logs[1].DuLieuSau.grade,11)
    const log=service.repository.admin.log
    service.repository.admin.log=async()=>{throw Error('rollback')}
    await assert.rejects(service.save(1,{...input,code:'X',name:'X'},undefined,1),/rollback/)
    service.repository.admin.log=log
    assert.equal((await service.list(1)).length,1)
    await q("INSERT INTO LOP_HOC (NamHocID,MaLop,TenLop,Khoi) VALUES (2,'Alpha','Lớp mẫu',10)")
    const old='academic-years/2/classes'
    const [past]=await api(old)
    for(const method of ['PUT','DELETE']) await api(old+'/'+past.id,method,input,409)
    await api(old+'/excel')
    const target=await api(base,'POST',{code:'Target',name:'Target',grade:11},201)
    await api(base+'/'+target.id,'PUT',input,409)
    await q("INSERT INTO PHAN_CONG_CHU_NHIEM (GiaoVienID,LopHocID,TuNgay,DenNgay) VALUES (1,?,'2090-09-01','2090-10-01')",[target.id])
    await api(base+'/'+target.id,'DELETE',undefined,409)
    const teacherAt=async date=>(await api(base+'/'+target.id+'?date='+date)).teacherCode
    assert.equal(await teacherAt('2090-09-01'),'GV001')
    assert.equal(await teacherAt('2090-10-01'),null)
    const other=await api(base,'POST',{code:'Other',name:'Other',grade:10},201)
    await q("INSERT INTO BUOI_DIEM_DANH (LopHocID,NgayHoc,Buoi,TrangThai) VALUES (?,'2090-09-01','AM','PLANNED')",[other.id])
    await api(base+'/'+other.id,'DELETE',undefined,409)
    await api(base+'/'+other.id,'PUT',{...input,grade:12},409)
    for(let i=0;i<12;i++) await q('INSERT INTO LOP_HOC (NamHocID,MaLop,TenLop,Khoi) VALUES (1,?,?,11)',['Z'+i,'Z'+i])
    const book=new (backend('exceljs').Workbook)()
    await book.xlsx.load(await api(base+'/excel?date=2090-09-01&grade=11&teacher=none'))
    const assigned=new (backend('exceljs').Workbook)()
    await assigned.xlsx.load(await api(base+'/excel?date=2090-09-01&teacher=GV001&search=target'))
    assert.deepEqual(assigned.worksheets[0].getRow(2).values.slice(1),[1,'Target','Target',11,'2090-2091',0,'A'])
    assert.equal((await api(base+'?date=2089-01-01'))[0].effectiveDate,'2090-09-01')
    assert.equal((await api(base+'?date=2092-01-01'))[0].effectiveDate,'2091-05-31')
    await api(base+'?date=2090-02-30','GET',undefined,400)
    await api(base+'/99999','GET',undefined,404)
    const tab=book.worksheets[0]
    assert.equal(tab.rowCount,14)
    assert.deepEqual(tab.getRow(2).values.slice(1),[1,'Alpha','Lớp mẫu',11,'2090-2091',1,'Chưa phân công'])
    assert.equal(tab.getCell('A14').value,13)
  } finally { server.close(); await pool.end() }
}))
