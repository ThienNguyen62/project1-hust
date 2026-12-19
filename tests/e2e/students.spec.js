import { test, expect } from '@playwright/test'

test('HS-TC-03 student table scroll and download (mock)', async ({page}) => {
  const rows=Array.from({length:12},(_,i)=>({id:i+1,code:'HS-'+i,name:'Minh '+i,
    address:'Địa chỉ dài '.repeat(18),gender:'Nam',birthDate:'2010-01-01',enrollmentStatus:i===11?'Chưa xếp lớp':'Đang học'}))
  await page.route(/^https?:\/\/[^/]+\/api\//,route=>{
    const url=new URL(route.request().url())
    if(url.pathname==='/api/students/excel'){
      expect(url.searchParams.get('status')).toBe('Chưa xếp lớp')
      expect(url.searchParams.get('search')).toBe('minh')
      return route.fulfill({body:'mock',contentType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})
    }
    const data={'/api/auth/me':{id:1,username:'admin',role:'ADMIN',permissions:[]},
      '/api/academic-years':[], '/api/students':rows}
    return route.fulfill({json:{data:data[url.pathname]??{notices:[]}}})
  })
  await page.goto('/dashboard#/tac-vu/3')
  await page.getByRole('searchbox').fill('Minh')
  const table=page.locator('.student-list .academic-years-table')
  await expect(table.locator('th').nth(6)).toHaveText('Trạng thái')
  await page.getByRole('button',{name:'Trang 2',exact:true}).click()
  await expect(table.locator('td').first()).toHaveText('11')
  for(const width of [1440,390]){
    await page.setViewportSize({width,height:800})
    expect(await table.evaluate(el=>{
      el.scrollLeft=el.scrollWidth
      return el.scrollLeft>0 && document.documentElement.scrollWidth<=innerWidth &&
        [...el.querySelectorAll('td')].every(cell=>getComputedStyle(cell).whiteSpace==='nowrap')
    })).toBeTruthy()
  }
  const status=page.getByLabel('Lọc theo trạng thái')
  await status.selectOption('Đang học')
  await expect(table.locator('td').first()).toHaveText('1')
  await status.selectOption('Chưa xếp lớp')
  await expect(table.locator('tbody tr')).toHaveCount(1)
  await expect(table.locator('tbody td').nth(1)).toHaveText('HS-11')
  const download=page.waitForEvent('download')
  await page.getByRole('button',{name:'Xuất Excel'}).click()
  expect((await download).suggestedFilename()).toBe('hoc-sinh.xlsx')
})
