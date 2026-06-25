import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { auth } from '../utils/auth'
import { adminApi } from '../utils/api'

const NAV = [
  { path: '/admin',          label: 'Dashboard',   icon: '▦' },
  { path: '/admin/inquiries',label: 'Inquiries',   icon: '✉' },
  { path: '/admin/products', label: 'Products',    icon: '◈' },
  { path: '/admin/settings', label: 'Settings',    icon: '⚙' },
  { path: '/admin/legal',    label: 'Legal Pages', icon: '☰' },
]

const G = {
  gold: '#C89B3C',
  goldLight: '#D4AF37',
  bg: '#0B0B0D',
  surface: '#111114',
  border: 'rgba(200,155,60,0.15)',
  text: '#E8E0D0',
  muted: 'rgba(232,224,208,0.5)',
  sidebar: 160,
}

export default function AdminLayout({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  const user = auth.getUser()
  const [loggingOut, setLoggingOut] = useState(false)

  async function handleLogout() {
    setLoggingOut(true)
    try { await adminApi.logout() } catch {}
    auth.clear()
    navigate('/admin/login')
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: G.bg, color: G.text, fontFamily: 'Inter, sans-serif' }}>
      {/* Sidebar */}
      <aside style={{
        width: G.sidebar, flexShrink: 0, background: G.surface,
        borderRight: `1px solid ${G.border}`, display: 'flex', flexDirection: 'column',
        position: 'fixed', top: 0, bottom: 0, left: 0, zIndex: 100,
      }}>
        {/* Logo */}
        <div style={{ padding: '20px 16px 16px', borderBottom: `1px solid ${G.border}` }}>
          <img src="/logo-full.png" alt="AROVYRA" style={{ width: '100%', objectFit: 'contain', maxHeight: 60 }} />
          <div style={{ fontSize: 9, letterSpacing: '.15em', color: G.muted, textTransform: 'uppercase', textAlign: 'center', marginTop: 6 }}>Admin Panel</div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '12px 0' }}>
          {NAV.map(item => {
            const active = location.pathname === item.path
            return (
              <Link key={item.path} to={item.path} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 16px', textDecoration: 'none', fontSize: 12,
                fontWeight: active ? 600 : 400,
                color: active ? G.gold : G.muted,
                background: active ? 'rgba(200,155,60,0.08)' : 'transparent',
                borderLeft: `2px solid ${active ? G.gold : 'transparent'}`,
                transition: 'all .15s',
              }}>
                <span style={{ fontSize: 14 }}>{item.icon}</span>
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* User */}
        <div style={{ padding: '12px 16px', borderTop: `1px solid ${G.border}` }}>
          <div style={{ fontSize: 11, color: G.muted, marginBottom: 6, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {user?.username || 'Admin'}
          </div>
          <button onClick={handleLogout} disabled={loggingOut} style={{
            width: '100%', background: 'transparent', border: `1px solid ${G.border}`,
            color: G.muted, padding: '6px 0', borderRadius: 4, fontSize: 11,
            cursor: 'pointer', letterSpacing: '.08em',
          }}>
            {loggingOut ? '…' : 'Log Out'}
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, marginLeft: G.sidebar, minHeight: '100vh', padding: '32px 32px 60px' }}>
        {children}
      </main>
    </div>
  )
}
