import { useEffect, useState } from 'react'
import Dashboard from '../../Dashboard.jsx'
import { getCurrentUser, logout } from '../../api/auth.js'

export default function ProtectedDashboard() {
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')
  const [loggingOut, setLoggingOut] = useState(false)

  useEffect(() => {
    let request
    function checkSession() {
      request?.abort()
      request = new AbortController()
      getCurrentUser(request.signal).then((account) => {
        setError('')
        setUser(account)
      }).catch((error) => {
        if (error.status === 401) window.location.replace('/login')
        else if (error.name !== 'AbortError') {
          setUser(null)
          setError(error.message)
        }
      })
    }
    checkSession()
    window.addEventListener('pageshow', checkSession)
    return () => {
      request?.abort()
      window.removeEventListener('pageshow', checkSession)
    }
  }, [])

  async function handleLogout(onSuccess) {
    setLoggingOut(true)
    setError('')
    try {
      await logout()
      onSuccess()
      window.location.replace('/login')
    } catch (error) {
      setError(error.message)
      setLoggingOut(false)
    }
  }

  if (!user) {
    return (
      <main>
        <p role="status">{error || 'Đang kiểm tra phiên đăng nhập…'}</p>
        {error && <button type="button" onClick={() => window.location.reload()}>Thử lại</button>}
      </main>
    )
  }

  return <Dashboard user={user} onLogout={handleLogout} loggingOut={loggingOut} logoutError={error} />
}
