// Shared micro-components used across admin pages

export const G = {
  gold: '#C89B3C',
  goldLight: '#D4AF37',
  bg: '#0B0B0D',
  surface: '#111114',
  surface2: '#16161A',
  border: 'rgba(200,155,60,0.15)',
  borderMid: 'rgba(200,155,60,0.25)',
  text: '#E8E0D0',
  muted: 'rgba(232,224,208,0.5)',
  faint: 'rgba(232,224,208,0.25)',
  green: '#25D366',
  red: '#E05252',
}

export function PageTitle({ children, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
      <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 28, fontWeight: 600, color: G.text, margin: 0 }}>{children}</h1>
      {action}
    </div>
  )
}

export function Card({ children, style }) {
  return (
    <div style={{ background: G.surface, border: `1px solid ${G.border}`, borderRadius: 8, padding: 24, ...style }}>
      {children}
    </div>
  )
}

export function Btn({ children, onClick, variant = 'primary', disabled, style, type = 'button', size = 'md' }) {
  const pad = size === 'sm' ? '6px 14px' : '10px 22px'
  const fs = size === 'sm' ? 11 : 12
  const base = {
    border: 'none', borderRadius: 5, cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: 'Inter, sans-serif', fontWeight: 600, letterSpacing: '.08em',
    textTransform: 'uppercase', fontSize: fs, padding: pad, transition: 'opacity .15s',
    opacity: disabled ? .5 : 1, ...style,
  }
  const variants = {
    primary:  { background: `linear-gradient(135deg,${G.gold},${G.goldLight})`, color: '#0B0B0D' },
    danger:   { background: 'rgba(224,82,82,0.15)', color: G.red, border: '1px solid rgba(224,82,82,0.3)' },
    ghost:    { background: 'transparent', color: G.muted, border: `1px solid ${G.border}` },
    success:  { background: 'rgba(37,211,102,0.12)', color: G.green, border: '1px solid rgba(37,211,102,0.25)' },
  }
  return <button type={type} onClick={onClick} disabled={disabled} style={{ ...base, ...variants[variant] }}>{children}</button>
}

export function StatusBadge({ status }) {
  const map = {
    new:       { bg: 'rgba(200,155,60,0.15)', color: '#C89B3C',  label: 'New' },
    contacted: { bg: 'rgba(37,211,102,0.12)', color: '#25D366',  label: 'Contacted' },
    qualified: { bg: 'rgba(80,130,255,0.12)', color: '#5082FF',  label: 'Qualified' },
    closed:    { bg: 'rgba(150,150,150,0.12)',color: '#888',      label: 'Closed' },
  }
  const s = map[status] || map.new
  return (
    <span style={{ background: s.bg, color: s.color, padding: '3px 10px', borderRadius: 20, fontSize: 10, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase' }}>
      {s.label}
    </span>
  )
}

export function Input({ label, value, onChange, type = 'text', placeholder, rows, disabled, style }) {
  const inputStyle = {
    width: '100%', background: '#0B0B0D', border: `1px solid ${G.border}`, borderRadius: 5,
    color: G.text, padding: '10px 14px', fontSize: 13, fontFamily: 'Inter, sans-serif',
    outline: 'none', boxSizing: 'border-box', ...style,
  }
  return (
    <div style={{ marginBottom: 16 }}>
      {label && <label style={{ display: 'block', fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase', color: G.muted, marginBottom: 6 }}>{label}</label>}
      {rows
        ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows} disabled={disabled} style={{ ...inputStyle, resize: 'vertical' }} />
        : <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} disabled={disabled} style={inputStyle} />
      }
    </div>
  )
}

export function Select({ label, value, onChange, options, style }) {
  return (
    <div style={{ marginBottom: 16 }}>
      {label && <label style={{ display: 'block', fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase', color: G.muted, marginBottom: 6 }}>{label}</label>}
      <select value={value} onChange={e => onChange(e.target.value)} style={{
        width: '100%', background: '#0B0B0D', border: `1px solid ${G.border}`, borderRadius: 5,
        color: G.text, padding: '10px 14px', fontSize: 13, fontFamily: 'Inter, sans-serif', ...style,
      }}>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  )
}

export function Spinner() {
  return <div style={{ textAlign: 'center', padding: 60, color: G.muted, fontSize: 13 }}>Loading…</div>
}

export function EmptyState({ message }) {
  return <div style={{ textAlign: 'center', padding: 60, color: G.muted, fontSize: 13 }}>{message}</div>
}

export function Toast({ message, type = 'success', onClose }) {
  if (!message) return null
  const color = type === 'success' ? G.green : G.red
  const bg    = type === 'success' ? 'rgba(37,211,102,0.1)' : 'rgba(224,82,82,0.1)'
  return (
    <div style={{
      position: 'fixed', bottom: 28, right: 28, zIndex: 9999,
      background: bg, border: `1px solid ${color}30`, color,
      padding: '12px 20px', borderRadius: 8, fontSize: 13,
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      {message}
      <span onClick={onClose} style={{ cursor: 'pointer', opacity: .6, fontSize: 16 }}>✕</span>
    </div>
  )
}
