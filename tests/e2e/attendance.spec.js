import { test, expect } from '@playwright/test'

const url = '/dashboard#/diem-danh'
const table = 'table[aria-label="Kết quả điểm danh"]'
const button = (page, name) => page.getByRole('button', {name, exact:true})
const mark = (page, i = 0) => page.locator(table + ' input[type=checkbox]').nth(i)
const home = page => page.locator('a[href="#/"]').first()
const note = page => page.locator('input[aria-label="Ghi chú HS0"]')

async function setup(page, admin = false) {
  const state = { dialogs: [], accept: false, writes: [], logout: 0 }
  page.on('dialog', async dialog => {
    state.dialogs.push(dialog.type())
    if (state.accept) await dialog.accept()
    else await dialog.dismiss()
  })
  const scope = { canWrite:true, canLock:true, session:null, students:Array.from({length:12}, (_,i) =>
    ({ id:i+1, enrollmentId:i+1, name:'Test '+i, code:'HS'+i, status:null, note:null })) }
  const dates = {startDate:'2020-01-01',endDate:'2099-12-31'}
  await page.route(/^https?:\/\/[^/]+\/api\//, async route => {
    const request = route.request()
    const path = new URL(request.url()).pathname
    let data = {notices:[], username:'demo', role:admin?'ADMIN':'GVCN'}
    if (path.endsWith('/me')) data = {role:admin?'ADMIN':'GVCN',username:'demo',permissions:['attendance.read','attendance.write','attendance.lock']}
    if (path.endsWith('/logout')) { state.logout++; return route.fulfill({status:204}) }
    if (path.endsWith('/options')) data = {classes:[],terms:[]}
    if (path.endsWith('/homeroom-assignments')) data = [{...dates,yearEndDate:dates.endDate,classroomId:1,classroomCode:'10A'}]
    if (path.endsWith('/academic-years')) data = [1,2].map(id => ({...dates,id,code:'Year '+id}))
    if (path.endsWith('/classes')) data = [1,2].map(id => ({id,code:'10A'+id,grade:10}))
    if (path.includes('/attendance/')) {
      data = scope
      if (state.today && path.endsWith('/scope')) {
        const isFuture = new URL(request.url()).searchParams.get('date') > state.today
        data = {...scope, isFuture, canWrite:!isFuture, canLock:!isFuture}
      }
      if (request.method() !== 'GET') {
        const {entries} = request.postDataJSON()
        state.writes.push({path,entries})
        if (state.delay) await state.delay
        if (state.error === 'network') return route.abort()
        if (state.error) return route.fulfill({status:409,json:{message:'Conflict'}})
        for (const row of entries || []) Object.assign(scope.students[row.studentId-1], {status:row.status,note:row.note})
        scope.session = {status:path.endsWith('/lock')?'LOCKED':'OPEN'}
      }
    }
    return route.fulfill({json:{data}})
  })
  await page.goto(url)
  if (admin) await page.locator('.attendance-scope select').last().selectOption('1')
  await expect(mark(page)).toBeVisible()
  return state
}

test('FIX-01 · C/K/P, hoàn tác, ghi chú và phân trang', async ({page}) => {
  const state = await setup(page)
  for (const i of [0,1,2]) {
    await mark(page,i).check()
    await home(page).click()
    await expect(mark(page,i)).toBeChecked()
    await mark(page,i).uncheck()
  }
  await expect(button(page,'Lưu điểm danh')).toBeDisabled()
  await note(page).fill('ghi chú')
  await button(page,'Trang 2').click()
  await home(page).click()
  await expect(button(page,'Trang 2')).toHaveAttribute('aria-current','page')
  await button(page,'Trang 1').click()
  await expect(note(page)).toHaveValue('ghi chú')
  await note(page).fill('')
  await home(page).click()
  await expect(page).toHaveURL(/#\/$/)
  expect(state.dialogs).toHaveLength(4)
  expect(state.writes).toHaveLength(0)
})

test('FIX-01 · Back và Forward hai hướng, hủy rồi xác nhận một lần', async ({page}) => {
  const state = await setup(page)
  await home(page).click()
  await page.goto(url)
  await page.goto('/dashboard#/mat-khau')
  await page.goBack()
  await mark(page).check()
  const length = await page.evaluate(() => history.length)
  for (const step of [-1,1,-1,1]) {
    const count = state.dialogs.length
    await page.evaluate(step => history.go(step), step)
    await expect.poll(() => state.dialogs.length).toBe(count+1)
    await expect(page).toHaveURL(/#\/diem-danh$/)
    await expect(mark(page)).toBeChecked()
    expect(await page.evaluate(() => history.length)).toBe(length)
  }
  state.accept = true
  await page.goForward()
  await expect(page).toHaveURL(/#\/mat-khau$/)
  await page.goBack()
  await expect(mark(page)).not.toBeChecked()
  await page.goBack()
  await expect(page).toHaveURL(/#\/$/)
  expect(state.dialogs).toHaveLength(5)
})

test('FIX-01 · Admin đổi phạm vi, tải bảng, điền tự động', async ({page}) => {
  const state = await setup(page,true)
  await button(page,'Điểm danh tự động').click()
  const selects = page.locator('.attendance-scope select')
  const date = page.locator('.attendance-scope input')
  const original = await date.inputValue()
  await selects.first().selectOption('2')
  await selects.last().selectOption('2')
  await date.fill(original === '2026-01-01' ? '2026-01-02' : '2026-01-01')
  for (const label of ['Buổi chiều','Khối 11','Tải lại']) await button(page,label).click()
  await expect(date).toHaveValue(original)
  await expect(selects.first()).toHaveValue('1')
  await expect(selects.last()).toHaveValue('1')
  await expect(mark(page)).toBeChecked()
  expect(state.dialogs).toHaveLength(6)
  state.accept = true
  await button(page,'Buổi chiều').click()
  await expect(mark(page)).not.toBeChecked()
  expect(state.dialogs).toHaveLength(7)
})

test('FIX-01 · chờ lưu, lỗi mạng, 409, lưu lô rồi chốt và mở khóa', async ({page}) => {
  const state = await setup(page,true)
  await button(page,'Điểm danh tự động').click()
  let release
  state.delay = new Promise(resolve => { release = resolve })
  state.error = 'network'
  const save = button(page,'Lưu điểm danh')
  await save.click()
  await expect.poll(() => state.writes.length).toBe(1)
  await home(page).click()
  await button(page,'Buổi chiều').click()
  await button(page,'Hồ sơ cá nhân').click()
  await button(page,'Đăng xuất').click()
  expect(state.logout).toBe(0)
  await button(page,'Hồ sơ cá nhân').click()
  await expect(mark(page)).toBeChecked()
  expect(state.dialogs).toHaveLength(0)
  release()
  await expect(save).toBeEnabled()
  await home(page).click()
  state.error = 'conflict'
  await save.click()
  await expect(page.getByText('Conflict')).toBeVisible()
  await home(page).click()
  expect(state.dialogs).toHaveLength(2)
  state.error = null
  await save.click()
  await expect(page.getByText('Đã lưu điểm danh.')).toBeVisible()
  expect(state.writes[2].entries).toHaveLength(12)
  state.accept = true
  await button(page,'Chốt buổi').click()
  await button(page,'Mở khóa').click()
  await expect(page.getByText('Đã mở khóa buổi điểm danh.')).toBeVisible()
  await home(page).click()
  await expect(page).toHaveURL(/#\/$/)
  expect(state.dialogs).toHaveLength(4)
})

test('FIX-01 · Header, đăng xuất và beforeunload', async ({page}) => {
  const state = await setup(page)
  await mark(page).check()
  await page.evaluate(() => location.reload())
  await expect.poll(() => state.dialogs.length).toBe(1)
  await expect(mark(page)).toBeChecked()
  await button(page,'Hồ sơ cá nhân').click()
  await page.locator('a[href="#/mat-khau"]').click()
  await expect(mark(page)).toBeChecked()
  await button(page,'Đăng xuất').click()
  expect(state.logout).toBe(0)
  state.accept = true
  await button(page,'Đăng xuất').click()
  await expect(page).toHaveURL(/\/login$/)
  expect(state.logout).toBe(1)
  expect(state.dialogs).toEqual(['beforeunload','confirm','confirm','confirm'])
})

test('FIX-01 · đóng tab, tải bảng và rời bằng menu chỉ hỏi một lần', async ({page}) => {
  const state = await setup(page)
  await mark(page).check()
  await page.close({runBeforeUnload:true})
  await expect.poll(() => state.dialogs.length).toBe(1)
  await expect(mark(page)).toBeChecked()
  await button(page,'Tải lại').click()
  await expect(mark(page)).toBeChecked()
  state.accept = true
  await home(page).click()
  await expect(page).toHaveURL(/#\/$/)
  await page.goto('/dashboard#/mat-khau')
  await page.goBack()
  await expect(page).toHaveURL(/#\/$/)
  expect(state.dialogs).toEqual(['beforeunload','confirm','confirm'])
})

test('FIX-01 · lưu thành công bỏ cảnh báo, sửa ghi chú trên bản đã lưu', async ({page}) => {
  const state = await setup(page)
  await mark(page).check()
  await button(page,'Lưu điểm danh').click()
  await expect(page.getByText('Đã lưu điểm danh.')).toBeVisible()
  expect(state.writes[0].entries).toHaveLength(1)
  await page.reload()
  await expect(mark(page)).toBeChecked()
  await note(page).fill('test')
  await home(page).click()
  await expect(note(page)).toHaveValue('test')
  await note(page).fill('')
  await home(page).click()
  await expect(page).toHaveURL(/#\/$/)
  expect(state.dialogs).toEqual(['confirm'])
})

test('FIX-01 · Back khi đang lưu và trình duyệt không có Navigation API', async ({page}) => {
  await page.addInitScript(() => Object.defineProperty(window, 'navigation', {value:undefined}))
  const state = await setup(page)
  await home(page).click()
  await page.goto(url)
  await mark(page).check()
  let release
  state.delay = new Promise(resolve => { release = resolve })
  await button(page,'Lưu điểm danh').click()
  await expect.poll(() => state.writes.length).toBe(1)
  await page.goBack()
  await expect(page).toHaveURL(/#\/diem-danh$/)
  await expect(mark(page)).toBeChecked()
  release()
  await expect(page.getByText('Đã lưu điểm danh.')).toBeVisible()
  await page.goBack()
  await expect(page).toHaveURL(/#\/$/)
  expect(state.dialogs).toHaveLength(0)
})

test('DD-BR-03 · nhập ghi chú trực tiếp, lưu và xem khi đã chốt', async ({page}) => {
  const state = await setup(page,true)
  await expect(page.locator(table+' thead th')).toHaveText(['STT','Họ và tên','Ghi chú','C','K','P'])
  await expect(page.locator(table+' summary')).toHaveCount(0)
  await expect(note(page)).toHaveAttribute('maxlength','500')
  for (const width of [1440,768,390]) {
    await page.setViewportSize({width,height:850})
    await expect(note(page)).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  }
  await note(page).fill('Gia đình đã báo nghỉ')
  await mark(page,2).check()
  await button(page,'Điểm danh tự động').click()
  await button(page,'Lưu điểm danh').click()
  await expect(page.getByText('Đã lưu điểm danh.')).toBeVisible()
  await page.reload()
  await page.locator('.attendance-scope select').last().selectOption('1')
  await expect(note(page)).toHaveValue('Gia đình đã báo nghỉ')
  state.accept = true
  await button(page,'Chốt buổi').click()
  await expect(page.locator(table+' tbody tr').first().locator('td:nth-child(3)')).toHaveText('Gia đình đã báo nghỉ')
  await expect(note(page)).toHaveCount(0)
})

for (const admin of [false,true]) {
  test('BR-01 · qua nửa đêm Việt Nam, ngày tương lai chỉ xem · '+(admin?'Admin':'GVCN'), async ({page}) => {
    await page.clock.setFixedTime(new Date('2026-12-19T16:59:59Z'))
    const state = await setup(page,admin)
    if (admin) state.today = '2026-12-19'
    const date = page.locator('.attendance-scope input[type=date]')
    await mark(page).check()
    await date.fill('2026-12-20')
    await expect(date).toHaveValue('2026-12-19')
    await expect(mark(page)).toBeChecked()
    state.accept = true
    await date.fill('2026-12-20')
    if (admin) await page.locator('.attendance-scope select').last().selectOption('1')
    await expect(page.getByText(/Ngày tương lai theo giờ Việt Nam/)).toBeVisible()
    for (const i of [0,1,2]) await expect(mark(page,i)).toBeDisabled()
    await expect(note(page)).toBeDisabled()
    for (const name of ['Điểm danh tự động','Lưu điểm danh','Chốt buổi']) {
      await expect(button(page,name)).toBeDisabled()
    }
    await button(page,'Trang 2').click()
    await expect(mark(page)).toBeDisabled()
    expect(state.writes).toHaveLength(0)
    expect(state.dialogs).toHaveLength(2)
    await page.clock.setFixedTime(new Date('2026-12-19T17:00:00Z'))
    if (admin) state.today = '2026-12-20'
    await button(page,'Tải lại').click()
    await expect(mark(page)).toBeEnabled()
    await expect(note(page)).toBeEnabled()
    await date.fill('2026-12-19')
    if (admin) await page.locator('.attendance-scope select').last().selectOption('1')
    await expect(mark(page)).toBeEnabled()
  })
}
