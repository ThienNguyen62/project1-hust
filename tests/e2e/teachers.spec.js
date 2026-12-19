import {test,expect} from '@playwright/test'

test('GV-TC-01 · mã giáo viên và CROSS-17 · lọc lớp', async ({page})=>{
  await page.route(/^https?:\/\/[^/]+\/api\//, route=>{
    const path=new URL(route.request().url()).pathname
    let data={notices:[]}
    if(path.endsWith('/me')) data={id:1,username:'demo',role:'ADMIN',permissions:[]}
    if(path.endsWith('/teachers')) data=[]
    if(path.endsWith('/academic-years')) data=[{id:1,code:'2026-2027',startDate:'2026-09-01',endDate:'2027-05-31'}]
    if(path.endsWith('/classes')) data=[{id:1,code:'10A',teacherCode:'none',teacher:'Test'},{id:2,code:'10B'}]
      .map(r=>({...r,grade:10,size:0,name:r.code}))
    return route.fulfill({json:{data}})
  })
  await page.goto('/dashboard#/tac-vu/4')
  await page.locator('.records-add').click()
  const code=page.getByPlaceholder('GV000 – GV999 (ví dụ: GV019)')
  for(const value of ['GV000','GV999','GV0000','gv001','GV01','none']){
    await code.fill(value)
    expect(await code.evaluate(el=>el.checkValidity())).toBe(['GV000','GV999'].includes(value))
  }
  await page.keyboard.press('Escape')
  await page.goto('/dashboard#/tac-vu/2')
  const teacher=page.getByRole('combobox',{name:'GVCN',exact:true})
  for(const [value,expected] of [['code:none','10A'],['none','10B']]){
    await teacher.selectOption(value)
    await expect(page.locator('tbody tr')).toHaveCount(1)
    await expect(page.locator('tbody tr')).toContainText(expected)
  }
})
