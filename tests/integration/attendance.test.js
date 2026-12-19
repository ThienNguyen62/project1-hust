import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { randomUUID } from 'node:crypto'
import { isolated } from '../helpers/isolated-mysql.js'
import { schoolDay } from '../../backend/src/modules/academics/services/current-year.service.js'

test('BR-01 · attendance dates, roles and direct HTTP writes',{timeout:120000},() => isolated(async db => {
  const {getPool} = await import('../../backend/src/config/database.js')
  const pool = getPool()
  const q = async (sql,args=[]) => (await db.query(sql,args))[0]
  const {default:app}=await import('../../backend/src/app.js')
  const {hashPassword}=await import('../../backend/src/modules/auth/services/auth.service.js')
  const server=app.listen(0,'127.0.0.1')
  await once(server,'listening')
  let cookie=''
  async function api(path,method='GET',body,status=200) {
    const res=await fetch('http://127.0.0.1:'+server.address().port+'/api/'+path,{
      method,headers:{Origin:process.env.CLIENT_ORIGIN,Cookie:cookie,'Content-Type':'application/json'},
      body:JSON.stringify(body)})
    assert.equal(res.status,status,method+' '+path)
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
    const tomorrow=shift(1)
    await q("INSERT INTO NAM_HOC (MaNamHoc,TuNgay,DenNgay) VALUES ('2026-2027',?,?)",[shift(-5),shift(5)])
    await q("INSERT INTO LOP_HOC (NamHocID,MaLop,TenLop,Khoi) VALUES (1,'A','A',10),(1,'B','B',10)")
    await q("INSERT INTO PHAN_CONG_CHU_NHIEM (GiaoVienID,LopHocID,TuNgay) VALUES (1,1,?)",[shift(-3)])
    await q("INSERT INTO HOC_SINH (MaHocSinh,HoTen,NgaySinh,GioiTinh) VALUES ('HS-2026-0001','Test','2010-01-01','Nam')")
    await q("INSERT INTO XEP_LOP (HocSinhID,LopHocID,TuNgay) VALUES (1,1,?)",[shift(-3)])
    await q("INSERT INTO BUOI_DIEM_DANH (LopHocID,NgayHoc,Buoi,TrangThai) VALUES (1,?,'AM','OPEN')",[tomorrow])
    await q("INSERT INTO CHI_TIET_DIEM_DANH VALUES (1,1,1,1,'P',NULL)")
    const entry={studentId:1,enrollmentId:1,status:'E',note:'Test',previousStatus:null,previousNote:null}
    const scope={classroomId:1,date:tomorrow,period:'AM'}
    const path='attendance/scope?'+new URLSearchParams(scope)
    await api(path,'GET',undefined,401)
    for(const username of ['adm','gv']) {
      await api('auth/login','POST',{username,password})
      const data=await api(path)
      assert.equal(data.isFuture,true)
      assert.equal(data.canWrite,false)
      assert.equal(data.canLock,false)
      assert.equal(data.students[0].status,'P')
      const before=await q('SELECT COUNT(*) n FROM NHAT_KY_THAO_TAC')
      await api('attendance/results','PUT',{...scope,entries:[{...entry,previousStatus:'P'}]},409)
      await api('attendance/results','PUT',{...scope,period:'PM',entries:[entry]},409)
      await api('attendance/lock','POST',scope,409)
      assert.deepEqual(await q('SELECT COUNT(*) n FROM NHAT_KY_THAO_TAC'),before)
      assert.deepEqual(await q('SELECT TrangThai FROM BUOI_DIEM_DANH WHERE NgayHoc=?',[tomorrow]),[{TrangThai:'OPEN'}])
      assert.equal((await q('SELECT TrangThai FROM CHI_TIET_DIEM_DANH WHERE BuoiDiemDanhID=1'))[0].TrangThai,'P')
      for(const date of [shift(-1),today]) {
        const input={...scope,date,period:username==='adm'?'AM':'PM'}
        const saved=await api('attendance/results','PUT',{...input,entries:[entry]})
        assert.equal(saved.canLock,true)
        assert.equal((await api('attendance/lock','POST',input)).session.status,'LOCKED')
      }
    }
    await api('attendance/lock','POST',{...scope,classroomId:2},403)
  } finally {
    server.close()
    await pool.end()
  }
}))
