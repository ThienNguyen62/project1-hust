const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '')

async function request(path, options) {
  let response
  try {
    response = await fetch(`${apiUrl}/api/auth${path}`, {
      ...options,
      credentials: 'include',
    })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error('Không kết nối được máy chủ. Vui lòng thử lại.')
  }

  if (response.status === 204) return
  if (response.status >= 500) throw new Error('Máy chủ gặp lỗi. Vui lòng thử lại.')

  const body = await response.json()
  if (!response.ok) throw Object.assign(new Error(body.message), { status: response.status })
  return body.data
}

export function login(username, password) {
  return request('/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })
}

export function getCurrentUser(signal) {
  return request('/me', { signal })
}

export function logout() {
  return request('/logout', { method: 'POST' })
}
