const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '')

export async function requestSchoolRecords(path, { signal, method = 'GET', body } = {}) {
  const response = await fetch(`${apiUrl}/api${path}`, {
    signal, method, credentials: 'include',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  if (response.status === 401) window.location.replace('/login')
  const payload = await response.json()
  if (!response.ok) throw new Error(payload.message || 'Không xử lý được yêu cầu.')
  return payload.data
}

export function listHomeroomStudents(classroomId, date, signal) {
  const query = new URLSearchParams({ classroomId, date })
  return requestSchoolRecords(`/homeroom/students?${query}`, { signal })
}
