import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useScrollHeader } from '../../hooks/useScrollHeader'
import { openWhatsApp } from '../../utils/whatsapp'
import { navLinks } from '../../data/siteConfig'
import MobileMenu from './MobileMenu'
import WhatsAppIcon from '../ui/WhatsAppIcon'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useScrollHeader()
  const navigate = useNavigate()

  return (
    <>
      <header
        ref={headerRef}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          transition: 'background .35s, border-bottom .35s, backdrop-filter .35s',
          background: 'transparent',
          borderBottom: '1px solid transparent',
        }}
      >
        <div className="wrap" style={{ height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>

          {/* Logo */}
          <img
            src="/logo-full.png"
            onClick={() => { navigate('/'); setMenuOpen(false) }}
            style={{ height: 60, width: 'auto', cursor: 'pointer', objectFit: 'contain', flexShrink: 0 }}
            alt="AROVYRA WELLNESS"
            onError={e => { e.target.style.display = 'none' }}
          />

          {/* Desktop nav */}
          <nav className="hide-mobile" style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  fontFamily: 'var(--font-sans)', fontSize: 12, letterSpacing: '.15em',
                  textTransform: 'uppercase', color: 'var(--color-text-warm)',
                  fontWeight: 500, transition: 'color .2s', textDecoration: 'none',
                }}
                onMouseEnter={e => e.target.style.color = 'var(--color-gold-primary)'}
                onMouseLeave={e => e.target.style.color = 'var(--color-text-warm)'}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexShrink: 0 }}>
            <button
              onClick={openWhatsApp}
              className="hide-mobile"
              style={{
                display: 'flex', alignItems: 'center', gap: 7,
                background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.28)',
                color: 'var(--color-wa-green)', padding: '9px 18px', borderRadius: 'var(--radius-sm)',
                fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 600,
                letterSpacing: '.08em', textTransform: 'uppercase', whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(37,211,102,0.18)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(37,211,102,0.1)'}
            >
              <WhatsAppIcon size={14} /><span>WhatsApp</span>
            </button>

            <Link
              to="/contact"
              style={{
                background: 'linear-gradient(135deg,#C89B3C,#D4AF37)', color: '#0B0B0D',
                border: 'none', padding: '10px 22px', borderRadius: 'var(--radius-sm)',
                fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 700,
                letterSpacing: '.1em', textTransform: 'uppercase', whiteSpace: 'nowrap',
                textDecoration: 'none', display: 'inline-block',
              }}
            >
              Inquire Now
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(o => !o)}
              className="show-mobile"
              style={{
                display: 'none', background: 'transparent',
                border: '1px solid rgba(212,175,55,0.3)', color: 'var(--color-gold-primary)',
                width: 38, height: 38, borderRadius: 'var(--radius-sm)',
                fontSize: 18, alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>

        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
