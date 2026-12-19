import {test,expect} from '@playwright/test'

test('F2.3 filters, statistics, numbering, detail and readonly year (API mock)',async ({page}) => {
  page.on('pageerror', error => console.log(error.message))
  await page.clock.setFixedTime(new Date('2026-12-18T04:00:00Z'))
  const rows = Array.from({length:15},(_,i) => ({id:i+1,code:'A'+i,name:'Lớp '+i,grade:10,
    yearCode:'2025-2026',size:5,teacher:i===0?'Thầy A':null,teacherCode:i===0?'GV001':null,effectiveDate:'2026-05-31'}))
  await page.route(/^https?:\/\/[^/]+\/api\//,route => {
    const path = new URL(route.request().url()).pathname
    let data
    if (path==='/api/auth/me') data={id:1,username:'admin',role:'ADMIN',permissions:[]}
    else if (path==='/api/academic-years') data=[{id:1,code:'2025-2026',startDate:'2025-09-01',endDate:'2026-05-31'}]
    else if (path==='/api/academic-years/1/classes') data=rows
    else if (path.startsWith('/api/academic-years/1/classes/')) {
      data={...rows[Number(path.split('/').pop())-1],size:15,students:Array.from({length:15},(_,i)=>({
        id:i+1,code:'HS-'+(i+1),name:i===0?'Minh Anh':'Học sinh '+(i+1)
      }))}
    }
    else data={notices:[]}
    return route.fulfill({json:{data}})
  })
  await page.goto('/dashboard#/tac-vu/2')
  await expect(page.getByRole('heading',{name:'Quản lý lớp học'})).toBeVisible()
  await expect(page.getByRole('button',{name:'+ Thêm lớp học'})).toBeDisabled()
  await page.getByRole('button',{name:'Trang 2',exact:true}).click()
  await expect(page.locator('tbody tr').first().locator('td').first()).toHaveText('11')
  await page.getByRole('combobox',{name:'GVCN',exact:true}).selectOption('code:GV001')
  await expect(page.locator('tbody tr')).toHaveCount(1)
  await expect(page.locator('.classrooms-summary').locator('dd').first()).toHaveText('15')
  await expect(page.getByRole('columnheader',{name:'Năm học'})).toHaveCount(0)
  expect(await page.locator('.classrooms-filters input, .classrooms-filters select')
    .evaluateAll(nodes=>nodes.map(node=>node.getAttribute('aria-label') || node.type)))
    .toEqual(['Tìm theo mã lớp hoặc tên lớp','Năm học','Khối','GVCN','date'])
  for(const width of [1440,768,390]){
    await page.setViewportSize({width,height:650})
    const actions=page.locator('.classrooms-actions')
    const [a,b]=await actions.locator('button').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().toJSON()))
    expect(a.width).toBeCloseTo(b.width,0)
    expect(a.top).toBe(b.top)
    expect(a.height).toBe(b.height)
    expect(b.right).toBeCloseTo(await page.locator('.classrooms-heading').evaluate(n=>n.getBoundingClientRect().right),0)
    expect(await page.locator('.classrooms-filters').evaluate(n=>n.scrollWidth<=n.clientWidth+1)).toBeTruthy()
  }
  await page.getByRole('button',{name:'Chi tiết',exact:true}).click()
  await expect(page.getByText('Minh Anh')).toBeVisible()
  const modal=page.getByRole('dialog',{name:'Chi tiết lớp học'})
  await expect(modal.getByText('Thầy A')).toBeVisible()
  await expect(modal.getByText('31/05/2026')).toBeVisible()
  await modal.getByLabel('Tìm học sinh').fill('zzz')
  await expect(modal.getByText('Không tìm thấy học sinh.')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(modal).toHaveCount(0)
  const teacher=page.getByRole('combobox',{name:'GVCN',exact:true})
  await expect(teacher).toHaveValue('code:GV001')
  await teacher.selectOption('none')
  await page.getByRole('button',{name:'Trang 2',exact:true}).click()
  await page.getByText('Chi tiết',{exact:true}).first().click()
  await expect(modal.getByText('Minh Anh')).toBeVisible()
  expect(await modal.locator('.class-detail-body').evaluate(n=>n.scrollHeight>n.clientHeight)).toBeTruthy()
  await modal.getByRole('button',{name:'Trang 2',exact:true}).click()
  await expect(modal.locator('tbody td').first()).toHaveText('11')
  await modal.getByLabel('Tìm học sinh').fill('minh')
  await expect(modal.locator('tbody tr')).toHaveCount(1)
  await modal.getByText('Đóng').click()
  await expect(modal).toHaveCount(0)
  await expect(teacher).toHaveValue('none')
  await expect(page.locator('tbody td').first()).toHaveText('11')
})

test('F2.3 modal CRUD and dependency locks (API mock)',async ({page})=>{
  let rows=[{id:1,code:'A',name:'Locked',grade:11,gradeLocked:1,deleteReason:'Đã xếp lớp'}]
  await page.route(/^https?:\/\/[^/]+\/api\//,route=>{
    const req=route.request()
    const path=new URL(req.url()).pathname
    let data={notices:[]}
    if(path.endsWith('/auth/me')) data={id:1,username:'admin',role:'ADMIN',permissions:[]}
    if(path.endsWith('/academic-years')) data=[{id:1,code:'2090-2091',startDate:'2090-09-01',endDate:'2091-05-31'}]
    if(path.includes('/classes')){
      if(req.method()==='POST') rows.push({id:2,...req.postDataJSON()})
      if(req.method()==='PUT') Object.assign(rows[0],req.postDataJSON())
      if(req.method()==='DELETE') rows.pop()
      data=rows
    }
    return route.fulfill({json:{data}})
  })
  await page.goto('/dashboard#/tac-vu/2')
  const dialog=page.getByRole('dialog')
  const save=()=>dialog.getByText('Lưu',{exact:true}).click()
  await expect(page.getByText('Xóa',{exact:true})).toBeDisabled()
  await page.getByText('Sửa',{exact:true}).click()
  await expect(dialog.locator('select')).toBeDisabled()
  await dialog.locator('[name=name]').fill('Updated')
  await save()
  await expect(page.getByText('Updated')).toBeVisible()
  expect(rows[0].grade).toBe(11)
  await page.getByText('+ Thêm lớp học').click()
  await dialog.locator('[name=name]').fill('New class')
  await dialog.locator('[name=code]').fill('Free')
  await save()
  await page.getByRole('row').filter({hasText:'New class'}).getByText('Xóa').click()
  await dialog.getByRole('button',{name:'Xóa'}).click()
  await expect(page.getByText('New class')).toHaveCount(0)
})
