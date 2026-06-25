import { useNavigate } from 'react-router-dom'
import { openWhatsApp } from '../../utils/whatsapp'
import { navLinks, siteConfig } from '../../data/siteConfig'
import WhatsAppIcon from '../ui/WhatsAppIcon'

export default function MobileMenu({ open, onClose }) {
  const navigate = useNavigate()

  if (!open) return null

  const go = (path) => {
    navigate(path)
    onClose()
  }

  return (
    <div style={{
      position: 'fixed', top: 72, left: 0, right: 0, bottom: 0,
      background: 'rgba(11,11,13,0.98)', zIndex: 999,
      display: 'flex', flexDirection: 'column',
      padding: '40px 32px', animation: 'fadeIn .2s ease', overflowY: 'auto',
    }}>
      {navLinks.map(link => (
        <span
          key={link.path}
          onClick={() => go(link.path)}
          style={{
            fontFamily: 'var(--font-serif)', fontSize: 38, fontWeight: 400,
            color: 'var(--color-text-primary)', padding: '18px 0',
            borderBottom: '1px solid rgba(212,175,55,0.08)', cursor: 'pointer',
            letterSpacing: '.02em',
          }}
        >
          {link.label}
        </span>
      ))}

      <button
        onClick={() => { openWhatsApp(); onClose() }}
        style={{
          marginTop: 36, background: 'var(--color-wa-green)', color: '#fff',
          border: 'none', padding: '18px 24px', fontFamily: 'var(--font-sans)',
          fontSize: 14, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase',
          cursor: 'pointer', borderRadius: 'var(--radius-sm)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <WhatsAppIcon size={18} style={{ marginRight: 10 }} />WhatsApp — {siteConfig.phone}
      </button>

      <button
        onClick={() => go('/contact')}
        style={{
          marginTop: 12, background: 'linear-gradient(135deg,#C89B3C,#D4AF37)', color: '#0B0B0D',
          border: 'none', padding: '18px 24px', fontFamily: 'var(--font-sans)',
          fontSize: 14, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase',
          cursor: 'pointer', borderRadius: 'var(--radius-sm)',
        }}
      >
        Send an Inquiry
      </button>
    </div>
  )
}
