import { test, expect } from '@playwright/test'

test('Trang chủ khởi động được mà không cần backend', async ({ page, baseURL }) => {
  const origin = new URL(baseURL).origin
  await page.route('**/*', route => {
    const request = route.request()
    const url = new URL(request.url())
    if (url.origin !== origin || request.method() !== 'GET' || url.pathname.startsWith('/api/')) {
      return route.abort()
    }
    return route.continue()
  })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})
