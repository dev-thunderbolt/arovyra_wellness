import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { adminApi } from '../utils/api'
import { auth } from '../utils/auth'
import { G, Btn, Input } from '../components/Shared'

export default function LoginPage() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = await adminApi.login(username, password)
      auth.setToken(data.token)
      auth.setUser({ username: data.username, email: data.email, first_name: data.first_name })
      navigate('/admin')
    } catch (err) {
      setError(err?.detail || 'Login failed. Check credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh', background: G.bg, display: 'flex',
      alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter, sans-serif',
    }}>
      <div style={{ width: 360 }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <img src="/logo-full.png" alt="AROVYRA" style={{ height: 80, objectFit: 'contain', marginBottom: 12 }} />
          <div style={{ fontSize: 11, letterSpacing: '.2em', color: G.muted, textTransform: 'uppercase' }}>Admin Panel</div>
        </div>

        <div style={{ background: G.surface, border: `1px solid ${G.border}`, borderRadius: 10, padding: 32 }}>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, color: G.text, margin: '0 0 24px', fontWeight: 600 }}>Sign In</h2>

          {error && (
            <div style={{ background: 'rgba(224,82,82,0.1)', border: '1px solid rgba(224,82,82,0.25)', color: '#E05252', padding: '10px 14px', borderRadius: 5, fontSize: 13, marginBottom: 18 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <Input label="Username" value={username} onChange={setUsername} placeholder="admin" />
            <Input label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" />
            <Btn type="submit" disabled={loading} style={{ width: '100%', marginTop: 8 }}>
              {loading ? 'Signing in…' : 'Sign In'}
            </Btn>
          </form>
        </div>
      </div>
    </div>
  )
}
