import { test, expect } from '@playwright/test'

const year = (n, changes={}) => ({ id:n, code:n+'-'+(n+1), startDate:n+'-09-01',
  endDate:(n+1)+'-05-31', note:'', semesterCount:0, classCount:0, designated:0, ...changes })
const active = year(2026,{designated:1})
const overlap = year(2025,{endDate:'2026-12-31'})
const add = page => page.getByRole('button',{name:'+ Thêm năm học'}).click()
const save = page => page.getByRole('button',{name:'Lưu',exact:true}).click()

async function open(page, rows, options={}) {
  await page.clock.setFixedTime(new Date('2026-12-17T04:00:00Z'))
  const writes=[]
  await page.route(/^https?:\/\/[^/]+\/api\//,async route=>{
    const req=route.request()
    const path=new URL(req.url()).pathname
    const respond=(data,status=200)=>route.fulfill({json:{data},status})
    if(req.method()==='OPTIONS') return route.fulfill({status:204})
    if(path==='/api/auth/me') return respond({id:1,username:'admin',role:'ADMIN',permissions:[]})
    if(req.method()==='GET' && path==='/api/academic-years') {
      if(options.failLoad) {
        return respond(null,500)
      }
      return respond(rows)
    }
    if(path==='/api/dashboard/overview') return respond({year:null})
    if(path==='/api/academic-years/2024/classes') return respond([
      {id:17,code:'10A1',name:'10A1',grade:10,size:0,effectiveDate:'2025-05-31'}
    ])
    if(path.startsWith('/api/management/current/')) {
      rows=rows.map(y=>({...y,designated:Number(y.id===Number(path.split('/').pop()))}))
      writes.push(path)
      return respond(true)
    }
    if(path.startsWith('/api/academic-years') && req.method()!=='GET') {
      writes.push(req.method())
      if(options.failSave) return respond(null,500)
      if(req.method()==='DELETE') {
        rows=rows.filter(y=>y.id!==Number(path.split('/').pop()))
        return respond(true)
      }
      const payload=req.postDataJSON()
      const record={...year(Number(payload.code.slice(0,4))),...payload}
      rows=[record,...rows.filter(y=>y.id!==record.id)]
      return respond(record)
    }
    return respond({notices:[]})
  })
  page.on('pageerror',error=>console.error(error.message))
  await page.goto('/dashboard#/tac-vu/1')
  await expect(page.locator('.academic-years h1')).toBeVisible()
  return writes
}

test('001 summary',async({page})=>{
  await open(page,[year(2029),year(2028),year(2027),active,year(2025)])
  await expect(page.locator('.academic-years-summary dd')).toHaveText(['5','2026-2027','1','2','1'])
  await expect(page.locator('tbody .academic-years-status')).toHaveText([
    'Chưa diễn ra','Chưa diễn ra','Sắp diễn ra','Đang diễn ra','Đã kết thúc'
  ])
  await page.getByLabel('Lọc trạng thái').selectOption({label:'Chưa diễn ra'})
  await expect(page.locator('tbody th')).toHaveText(['2029-2030','2028-2029'])
  await page.getByLabel('Lọc trạng thái').selectOption({label:'Sắp diễn ra'})
  await expect(page.locator('tbody th')).toHaveText(['2027-2028'])
  await page.getByLabel('Sửa năm học 2027-2028').click()
  await field(page,'startYear').fill('2031')
  await expect(page.getByText('Trạng thái theo ngày: Chưa diễn ra')).toBeVisible()

})
test('002 search and combined filters',async({page})=>{
  await open(page,[active,overlap])
  await page.getByLabel('Tìm năm học').fill('202')
  await page.getByLabel('Lọc trạng thái').selectOption('active')
  await page.getByLabel('Lọc năm hiện hành').selectOption('yes')
  await expect(page.locator('tbody th')).toHaveText([active.code])
})
test('003 pagination',async({page})=>{
  await open(page,Array.from({length:11},(_,i)=>year(2026-i)))
  await page.getByLabel('Trang 2',{exact:true}).click()
  await expect(page.locator('tbody td').first()).toHaveText('11')
  await page.getByLabel('Tìm năm học').fill('2026-2027')
  await expect(page.locator('tbody td').first()).toHaveText('1')
})
test('004 005 006 014 retry empty form and boundaries',async({page})=>{
  const options={failLoad:true}
  await open(page,[],options)
  await expect(page.getByText('Tải lại danh sách')).toBeVisible()
  options.failLoad=false
  await page.getByText('Tải lại danh sách').click()
  await expect(page.getByText('Chưa có năm học.')).toBeVisible()
  await add(page)
  await expect(page.getByLabel('Tên năm học')).toBeDisabled()
  for(const n of [999,1000,9998,9999,2030]) {
    await page.locator('[name=startYear]').fill(String(n))
    await expect(page.getByLabel('Tên năm học')).toHaveValue(n<1000||n>9998?'':year(n).code)
  }
  await expect(page.locator('[name=startDate]')).toHaveValue('2030-09-01')
  await expect(page.locator('[name=endDate]')).toHaveValue('2031-05-31')
  await expect(page.locator('[name=createSemesters]')).toBeChecked()
  await save(page)
  await expect(page.locator('tbody th')).toHaveText(['2030-2031'])
})
test('017 cancel overlap then confirm',async({page})=>{
  const writes=await open(page,[overlap])
  await add(page)
  await page.locator('[name=startYear]').fill('2026')
  await expect(page.locator('.year-warning')).toContainText(overlap.code)
  page.once('dialog',d=>d.dismiss())
  await save(page)
  await expect(page.locator('[name=startYear]')).toBeVisible()
  expect(writes).toEqual([])
  page.once('dialog',d=>d.accept())
  await save(page)
  await expect(page.locator('tbody th')).toHaveCount(2)
})
test('054 designate',async({page})=>{
  await open(page,[active,overlap])
  page.once('dialog',d=>d.accept())
  await page.getByText('Đặt hiện hành',{exact:true}).click()
  const row=page.locator('tbody tr').filter({hasText:overlap.code})
  await expect(row.locator('strong')).toHaveText('Hiện hành')
  await expect(row.getByText('Đặt hiện hành')).toHaveCount(0)
})
test('055 056 057 063 mobile cancel and locked fields',async({page})=>{
  await page.setViewportSize({width:375,height:812})
  const writes=await open(page,[year(2027),{...active,classCount:2}])
  await page.getByLabel('Xóa năm học 2027-2028').click()
  await page.getByRole('button',{name:'Hủy'}).click()
  expect(writes).toEqual([])
  await page.getByLabel('Sửa năm học 2026-2027').click()
  await expect(page.locator('[name=startYear]')).toBeDisabled()
  for (const name of ['startDate','endDate']) await expect(page.locator('[name='+name+']')).toBeEnabled()
  await expect(page.getByText(/Không thể đổi năm/)).toBeVisible()
  await expect(page.locator('dialog[open]')).toBeInViewport()
  await page.locator('dialog[open] textarea').fill('Mobile')
  await save(page)
  await expect(page.locator('tbody')).toContainText('Mobile')
})
test('058 refresh at midnight',async({page})=>{
  const last=year(2025,{endDate:'2026-12-17',designated:1})
  const rows=[last]
  await open(page,rows)
  await expect(page.locator('tbody strong')).toBeVisible()
  rows[0]={...last,designated:0}
  await page.clock.setFixedTime(new Date('2026-12-17T17:00:00Z'))
  await page.evaluate(()=>window.dispatchEvent(new Event('focus')))
  await expect(page.locator('.academic-years-summary dd')).toHaveText(['1','Chưa có','0','0','1'])
  await expect(page.locator('tbody strong')).toHaveCount(0)
})
test('060 save error keeps draft',async({page})=>{
  await open(page,[],{failSave:true})
  await add(page)
  await page.locator('[name=startYear]').fill('2030')
  await save(page)
  await expect(page.locator('dialog[open] [role=alert]')).toBeVisible()
  await expect(page.locator('[name=startYear]')).toHaveValue('2030')
  await expect(page.getByRole('button',{name:'Lưu',exact:true})).toBeEnabled()
})
test('061 confirm deletion',async({page})=>{
  const writes=await open(page,[year(2030)])
  await page.getByLabel('Xóa năm học 2030-2031').click()
  await page.getByRole('button',{name:'Xóa năm học',exact:true}).click()
  await expect(page.getByText('Chưa có năm học.')).toBeVisible()
  expect(writes).toEqual(['DELETE'])
})
test('062 opt in to class copy',async({page})=>{
  await open(page,[{...active,classCount:2}])
  await add(page)
  await page.locator('[name=startYear]').fill('2027')
  const check=page.locator('[name=copyClasses]')
  await expect(check).not.toBeChecked()
  await check.check()
  const sent=page.waitForRequest(req=>req.method()==='POST' && req.url().endsWith('/academic-years'))
  await save(page)
  expect((await sent).postDataJSON().copyClasses).toBe(true)
})

test('059 no current year keeps historical classes accessible',async({page})=>{
  await open(page,[year(2024)])
  await page.goto('/dashboard#/')
  await expect(page.getByText('Chưa xác định được năm học hiện tại')).toBeVisible()
  await page.goto('/dashboard#/tac-vu/2')
  await expect(page.getByLabel('Năm học',{exact:true})).toHaveValue('2024')
  await expect(page.locator('tbody')).toContainText('10A1')
})

const field = (page, name) => page.locator('[name='+name+']')
const submit = page => page.getByRole('button',{name:'Lưu',exact:true})

test('069 070 automatic disabled name and change detection',async({page})=>{
  await open(page,[year(2027),year(2029)])
  await page.getByLabel('Sửa năm học 2027-2028').click()
  await expect(page.getByLabel('Tên năm học')).toBeDisabled()
  await expect(field(page,'startYear')).toBeEnabled()
  await expect(submit(page)).toBeDisabled()
  await field(page,'note').fill('  ')
  await expect(submit(page)).toBeDisabled()
  await field(page,'startYear').fill('2029')
  await expect(submit(page)).toBeDisabled()
  await expect(page.locator('dialog[open] [role=alert]')).toContainText('đã tồn tại')
  await field(page,'startYear').fill('2031')
  await expect(page.getByLabel('Tên năm học')).toHaveValue('2031-2032')
  await field(page,'endDate').fill('2033-01-01')
  await expect(submit(page)).toBeDisabled()
  await field(page,'endDate').fill('2032-05-31')
  await expect(submit(page)).toBeEnabled()
  await field(page,'startYear').fill('2027')
  await expect(submit(page)).toBeDisabled()
})

test('081 ended year accepts notes only',async({page})=>{
  await open(page,[year(2024)])
  await page.getByLabel('Sửa năm học 2024-2025').click()
  for(const name of ['startYear','startDate','endDate']) await expect(field(page,name)).toBeDisabled()
  await expect(page.getByLabel('Tên năm học')).toBeDisabled()
  await expect(page.locator('#year-date-help')).toContainText('đã kết thúc')
  await field(page,'note').fill('Ghi chú cũ')
  await save(page)
  await expect(page.locator('tbody')).toContainText('Ghi chú cũ')
})

test('082 show dependency boundaries and allow safe expansion',async({page})=>{
  const term=year(2027,{semesterCount:2,limits:[
    {label:'học kỳ',firstDay:'2027-09-01',lastDay:'2028-05-31'}
  ]})
  await open(page,[term])
  await page.getByLabel('Sửa năm học 2027-2028').click()
  await expect(field(page,'startYear')).toBeDisabled()
  await field(page,'startDate').fill('2027-09-02')
  await expect(submit(page)).toBeDisabled()
  await expect(page.locator('dialog[open] [role=alert]')).toContainText('01/09/2027')
  await field(page,'startDate').fill('2027-08-20')
  await field(page,'endDate').fill('2028-05-30')
  await expect(submit(page)).toBeDisabled()
  await expect(page.locator('dialog[open] [role=alert]')).toContainText('31/05/2028')
  await field(page,'endDate').fill('2028-06-01')
  await save(page)
  await expect(page.locator('tbody')).toContainText('01/06/2028')
})
