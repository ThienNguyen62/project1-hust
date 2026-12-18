const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '')

export async function requestSchoolRecords(path, { signal, method = 'GET', body, filename } = {}) {
  const response = await fetch(`${apiUrl}/api${path}`, {
    signal, method, credentials: 'include',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  if (response.status === 401) window.location.replace('/login')
  if (filename && response.ok) {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(await response.blob())
    link.download = filename
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 10000)
    return
  }
  const payload = await response.json()
  if (!response.ok) throw new Error(payload.message || 'Không xử lý được yêu cầu.')
  return payload.data
}

export function listHomeroomStudents(classroomId, date, signal) {
  const query = new URLSearchParams({ classroomId, date })
  return requestSchoolRecords(`/homeroom/students?${query}`, { signal })
}

export function getAttendanceScope(classroomId, date, period, signal) {
  const query = new URLSearchParams({ classroomId, date, period })
  return requestSchoolRecords(`/attendance/scope?${query}`, { signal })
}

export function getAttendanceHistory(scope, signal) {
  return requestSchoolRecords(`/attendance/history?${new URLSearchParams(scope)}`, { signal })
}

export function updateAttendance(action, scope, entries) {
  return requestSchoolRecords(`/attendance/${action}`, {
    method: action === 'results' ? 'PUT' : 'POST',
    body: { ...scope, entries },
  })
}
