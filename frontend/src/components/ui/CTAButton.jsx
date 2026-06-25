export function PrimaryButton({ children, onClick, style, type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        background: 'linear-gradient(135deg, #C89B3C, #D4AF37)',
        color: '#0B0B0D', border: 'none',
        padding: '16px 40px', borderRadius: 'var(--radius-sm)',
        fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 700,
        letterSpacing: '.12em', textTransform: 'uppercase', cursor: 'pointer',
        boxShadow: '0 8px 32px rgba(212,175,55,0.2)',
        ...style,
      }}
    >
      {children}
    </button>
  )
}

import WhatsAppIcon from './WhatsAppIcon'

export function WhatsAppButton({ children, onClick, style }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 9,
        background: 'transparent', border: '1px solid rgba(37,211,102,0.38)',
        color: 'var(--color-wa-green)', padding: '15px 28px',
        borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-sans)',
        fontSize: 13, fontWeight: 600, letterSpacing: '.08em',
        textTransform: 'uppercase', cursor: 'pointer',
        ...style,
      }}
    >
      <WhatsAppIcon size={15} /><span>{children || 'WhatsApp Us'}</span>
    </button>
  )
}

export function GhostButton({ children, onClick, style }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: 'transparent', border: '1px solid rgba(212,175,55,0.3)',
        color: 'var(--color-gold-primary)', padding: '13px 32px',
        borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-sans)',
        fontSize: 12, fontWeight: 600, letterSpacing: '.12em',
        textTransform: 'uppercase', cursor: 'pointer',
        ...style,
      }}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--color-gold-primary)'}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(212,175,55,0.3)'}
    >
      {children}
    </button>
  )
}
