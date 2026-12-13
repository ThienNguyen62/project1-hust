const root = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '') + '/api/management/'

export async function request(path, method = 'GET', data, filename, signal) {
  const binary = data instanceof File
  let response
  try {
    response = await fetch(root + path, {
      credentials:'include', method, signal,
      headers:data ? { 'Content-Type':binary ? 'application/octet-stream' : 'application/json' } : {},
      body:binary ? data : JSON.stringify(data),
    })
  } catch {
    throw new Error('Không kết nối được máy chủ.')
  }
  if (response.status === 401) window.location.replace('/login')
  if (!response.ok) throw new Error(response.status >= 500 ? 'Máy chủ gặp lỗi.' : (await response.json()).message)
  if (!filename) return (await response.json()).data
  const link = document.createElement('a')
  link.href = URL.createObjectURL(await response.blob())
  link.download = filename + '.xlsx'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 10000)
}
