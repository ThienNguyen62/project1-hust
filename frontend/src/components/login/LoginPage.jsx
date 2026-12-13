import { useState } from 'react'
import { login } from '../../api/auth.js'
import logo from '../../assets/logo.png'
import './LoginPage.css'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [feedback, setFeedback] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting) return

    if (!username.trim()) {
      setFeedback('Vui lòng nhập tên đăng nhập.')
      return
    }

    setFeedback('')
    setSubmitting(true)
    try {
      await login(username.trim(), password)
      window.location.replace('/dashboard')
    } catch (error) {
      setFeedback(error.message)
      setSubmitting(false)
    }
  }

  return (
    <main className="login-page">
      <div className="login-page__visual" aria-hidden="true" />
      <a className="login-page__back" href="/" aria-label="Về trang chủ" title="Về trang chủ">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 12H4m7-7-7 7 7 7" />
        </svg>
      </a>

      <section className="login-page__panel" aria-labelledby="login-title">
        <form className="login-page__form" onSubmit={handleSubmit}>
          <div className="login-page__heading">
            <img className="login-page__logo" src={logo} alt="Logo trường" />
            <h1 id="login-title">Chào mừng quay trở lại!</h1>
          </div>

          <div className="login-page__field">
            <label htmlFor="login-username">Tên đăng nhập</label>
            <input
              id="login-username"
              name="username"
              placeholder="Full name"
              autoComplete="username"
              maxLength={100}
              value={username}
              onChange={(event) => {
                setUsername(event.target.value)
                setFeedback('')
              }}
              required
            />
          </div>

          <div className="login-page__field">
            <label htmlFor="login-password">Mật khẩu</label>
            <input
              id="login-password"
              name="password"
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              maxLength={1024}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                setFeedback('')
              }}
              required
            />
          </div>

          <button type="submit" disabled={submitting}>
            {submitting ? 'Đang đăng nhập…' : 'Đăng nhập'}
          </button>
          <p role="status">{feedback}</p>
        </form>
      </section>
    </main>
  )
}
