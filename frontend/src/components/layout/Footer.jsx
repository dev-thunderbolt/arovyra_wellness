import { useNavigate } from 'react-router-dom'
import { openWhatsApp } from '../../utils/whatsapp'
import { siteConfig, navLinks } from '../../data/siteConfig'
import WhatsAppIcon from '../ui/WhatsAppIcon'

export default function Footer() {
  const navigate = useNavigate()

  return (
    <footer style={{ background: 'var(--color-bg-deep)', borderTop: '1px solid rgba(212,175,55,0.1)', padding: '72px 0 40px' }}>
      <div className="wrap">

        <div className="footer-flex" style={{ display: 'flex', gap: 80, marginBottom: 56, flexWrap: 'wrap' }}>

          {/* Brand column */}
          <div style={{ flexShrink: 0, maxWidth: 280 }}>
            <img
              src="/logo-full.png"
              onClick={() => navigate('/')}
              style={{ height: 90, width: 'auto', cursor: 'pointer', objectFit: 'contain', marginBottom: 20 }}
              alt="AROVYRA WELLNESS"
              onError={e => { e.target.style.display = 'none' }}
            />
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.75, color: 'var(--color-text-muted)', fontWeight: 300, marginBottom: 20 }}>
              Premium wellness supplements, rooted in Ayurvedic tradition. Crafted for the modern, discerning adult.
            </p>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontStyle: 'italic', color: 'rgba(212,175,55,0.6)' }}>
              {siteConfig.tagline}
            </div>
          </div>

          {/* Nav + contact + inquiry */}
          <div style={{ display: 'flex', gap: 80, flex: 1, flexWrap: 'wrap' }}>

            {/* Navigate */}
            <div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 20, fontWeight: 600 }}>Navigate</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {navLinks.map(link => (
                  <span
                    key={link.path}
                    onClick={() => navigate(link.path)}
                    style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--color-text-muted)', cursor: 'pointer', transition: 'color .2s' }}
                    onMouseEnter={e => e.target.style.color = 'var(--color-text-warm)'}
                    onMouseLeave={e => e.target.style.color = 'var(--color-text-muted)'}
                  >
                    {link.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 20, fontWeight: 600 }}>Contact</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--color-text-muted)' }}>{siteConfig.phone}</div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--color-text-muted)', wordBreak: 'break-all' }}>{siteConfig.email}</div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--color-text-muted)' }}>{siteConfig.website}</div>
              </div>
            </div>

            {/* Quick inquiry */}
            <div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 20, fontWeight: 600 }}>Quick Inquiry</div>
              <button
                onClick={openWhatsApp}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8, background: 'var(--color-wa-green)',
                  color: '#fff', border: 'none', padding: '12px 20px', fontFamily: 'var(--font-sans)',
                  fontSize: 12, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase',
                  cursor: 'pointer', borderRadius: 'var(--radius-sm)', marginBottom: 10,
                }}
              >
                <WhatsAppIcon size={14} /><span>WhatsApp Us</span>
              </button>
              <button
                onClick={() => navigate('/contact')}
                style={{
                  background: 'transparent', border: '1px solid rgba(212,175,55,0.25)', color: 'var(--color-gold-primary)',
                  padding: '11px 20px', fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 600,
                  letterSpacing: '.08em', textTransform: 'uppercase', cursor: 'pointer',
                  borderRadius: 'var(--radius-sm)', width: '100%',
                }}
              >
                Inquiry Form
              </button>
            </div>

          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'linear-gradient(90deg,transparent,rgba(212,175,55,0.12),transparent)', marginBottom: 28 }} />

        {/* Bottom row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 20, flexWrap: 'wrap' }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
            {siteConfig.copyright}
          </div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--color-text-faint)', lineHeight: 1.6, maxWidth: 600, textAlign: 'right' }}>
            {siteConfig.disclaimer}
          </div>
        </div>

        {/* Legal links */}
        <div style={{ marginTop: 20, display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          {[
            { label: 'Privacy Policy', path: '/privacy' },
            { label: 'Terms of Use',   path: '/terms' },
            { label: 'Disclaimer',     path: '/disclaimer' },
          ].map(link => (
            <span
              key={link.path}
              onClick={() => navigate(link.path)}
              style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--color-text-faint)', cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: 3 }}
            >
              {link.label}
            </span>
          ))}
        </div>

      </div>
    </footer>
  )
}
