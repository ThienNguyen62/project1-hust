import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { randomUUID } from 'node:crypto'
import { chromium, expect } from '@playwright/test'
import { isolated, backend } from '../helpers/isolated-mysql.js'
import { schoolDay } from '../../backend/src/modules/academics/services/current-year.service.js'

test('V1 · Chrome + Express + isolated MySQL', { timeout: 120000 }, t => isolated(async db => {
  const { default: app } = await import('../../backend/src/app.js')
  const { getPool } = await import('../../backend/src/config/database.js')
  const { hashPassword } = await import('../../backend/src/modules/auth/services/auth.service.js')
  const server = app.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const port = server.address().port
  const password = randomUUID()
  const today = schoolDay()
  const date = new Date(today + 'T00:00:00Z')
  date.setUTCDate(date.getUTCDate() + 1)
  const tomorrow = date.toISOString().slice(0, 10)
  const origin = process.env.CLIENT_ORIGIN
  const api = 'http://localhost:3000/api/'
  const menu = 'a[href="#/tien-ich/1"]'
  let browser

  async function login(username) {
    const page = await browser.newPage()
    await page.goto(origin + '/login')
    // Verify Chrome reaches the disposable server before sending any credentials.
    const [probe] = await Promise.all([
      page.waitForResponse(r => r.url() === api + 'auth/me'),
      page.evaluate(url => fetch(url).then(r => r.status), api + 'auth/me')
    ])
    assert.equal((await probe.serverAddr()).port, port)
    await page.locator('[name=username]').fill(username)
    await page.locator('[name=password]').fill(password)
    await page.getByText('Đăng nhập', { exact: true }).click()
    await page.waitForURL('**/dashboard**')
    return page
  }

  try {
    const [[instance]] = await getPool().query('SELECT @@port AS port')
    assert.equal(instance.port, Number(process.env.DB_PORT))
    const hash = await hashPassword(password)
    await db.query("INSERT INTO TAI_KHOAN VALUES (1,'ADMIN','adm',?,'ACTIVE'),(2,'GVCN','gv',?,'ACTIVE')", [hash, hash])
    await db.query("INSERT INTO GIAO_VIEN (TaiKhoanID,MaGiaoVien,HoTen) VALUES (2,'GV001','Lan')")
    await db.query("INSERT INTO NAM_HOC (MaNamHoc,TuNgay,DenNgay) VALUES ('2026-2027',?,?)", [today,tomorrow])
    await db.query("INSERT INTO LOP_HOC (NamHocID,MaLop,TenLop,Khoi) VALUES (1,'10A','10A',10)")
    await db.query("INSERT INTO PHAN_CONG_CHU_NHIEM (GiaoVienID,LopHocID,TuNgay) VALUES (1,1,?)", [today])
    await db.query("INSERT INTO HOC_SINH (MaHocSinh,HoTen,NgaySinh,GioiTinh) VALUES ('HS-2026-0001','An','2010-01-01','Nam'),('HS-2026-0002','Binh','2010-02-01','Nam')")
    await db.query("INSERT INTO XEP_LOP (HocSinhID,LopHocID,TuNgay) VALUES (1,1,?),(2,1,?)", [today,tomorrow])
    await db.query("INSERT INTO BUOI_DIEM_DANH (LopHocID,NgayHoc,Buoi,TrangThai) VALUES (1,?,'AM','LOCKED')", [today])
    await db.query("INSERT INTO CHI_TIET_DIEM_DANH VALUES (1,1,1,1,'P',NULL)")
    browser = await chromium.launch({ channel: 'chrome', args: [
      '--host-resolver-rules=MAP localhost:3000 127.0.0.1:' + port
    ] })

    await t.test('CROSS-22 · pending enrollment counts as history only', async () => {
      const page = await login('adm')
      await expect(page.locator(menu)).toHaveCount(1)
      await expect(page.getByText('Tổng quan nhà trường')).toBeVisible()
      const data = await page.evaluate(url => fetch(url, { credentials: 'include' }).then(r => r.json()), api + 'dashboard/overview')
      assert.deepEqual(data.data.membership, { total: 2, assigned: 1 })
      assert.deepEqual(data.data.tasks.unassigned, [])
      await page.goto(origin + '/dashboard#/tac-vu/3')
      await expect(page.locator('tr').filter({ hasText: 'Binh' })).toContainText('Chưa xếp lớp')
    })

    await t.test('BC-TC-01 · no attendance access', async () => {
      await db.query("UPDATE VAI_TRO_QUYEN SET Bat=0 WHERE MaVaiTro='GVCN' AND MaQuyen LIKE 'attendance.%'")
      const page = await login('gv')
      await expect(page.getByText('Bạn chưa có quyền xem điểm danh.')).toBeVisible()
      await expect(page.locator(menu)).toHaveCount(0)
      await page.goto(origin + '/dashboard#/tien-ich/1')
      await expect(page.getByRole('heading', { name: 'Báo cáo chuyên cần' })).toBeVisible()
      await expect(page.getByText('Bạn chưa có quyền xem điểm danh.')).toBeVisible()
      const query = '?year=1&from=' + today + '&to=' + tomorrow
      for (const path of ['options', 'report' + query, 'excel' + query]) {
        const status = await page.evaluate(url => fetch(url, { credentials: 'include' }).then(r => r.status), api + 'management/' + path)
        assert.equal(status, 403, path)
      }
    })

    await t.test('BC-TC-02 · report access without student profiles', async () => {
      await db.query("UPDATE VAI_TRO_QUYEN SET Bat=(MaQuyen='attendance.read') WHERE MaVaiTro='GVCN'")
      const page = await login('gv')
      await page.getByRole('button', { name: 'Học sinh', exact: true }).click()
      await page.locator(menu).click()
      await expect(page.locator('tbody')).toContainText('HS-2026-0001')
      const download = page.waitForEvent('download')
      await page.getByText('Xuất Excel', { exact: true }).click()
      const book = new (backend('exceljs').Workbook)()
      await book.xlsx.readFile(await (await download).path())
      const sheet = book.getWorksheet('Từng học sinh')
      assert.equal(sheet.rowCount, 2)
      assert.deepEqual(sheet.getRow(2).values.slice(1), ['HS-2026-0001','An',1,0,0,100])
      await page.goto(origin + '/dashboard#/tac-vu/5')
      await expect(page.getByText('Lớp tôi phụ trách')).toBeVisible()
      await expect(page.getByText('Xem danh sách học sinh')).toHaveCount(0)
      const status = await page.evaluate(url => fetch(url, { credentials: 'include' }).then(r => r.status),
        api + 'homeroom/students?classroomId=1&date=' + today)
      assert.equal(status, 403)
    })
  } finally {
    await browser?.close()
    server.close()
    await getPool().end()
  }
}))
