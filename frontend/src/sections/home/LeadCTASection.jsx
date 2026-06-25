import { useNavigate } from 'react-router-dom'
import { openWhatsApp } from '../../utils/whatsapp'
import { siteConfig } from '../../data/siteConfig'
import WhatsAppIcon from '../../components/ui/WhatsAppIcon'

export default function LeadCTASection() {
  const navigate = useNavigate()

  return (
    <section style={{ padding: '110px 0', background: 'var(--color-bg-darkgold)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.15), transparent)' }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 800, height: 400, background: 'radial-gradient(ellipse, rgba(212,175,55,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div className="wrap" style={{ textAlign: 'center', position: 'relative' }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 20, fontWeight: 500 }}>
          GET IN TOUCH
        </div>

        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(36px, 4.5vw, 66px)', fontWeight: 600, lineHeight: 1.08, color: 'var(--color-text-primary)', marginBottom: 20, letterSpacing: '-.01em' }}>
          Ready to Experience GOLDVYRA?
        </h2>

        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.8, color: 'var(--color-text-warm)', maxWidth: 560, margin: '0 auto 48px', fontWeight: 300 }}>
          Whether you're inquiring for personal use, retail partnership, or distribution — our team is ready to assist you.
        </p>

        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
          <button
            onClick={openWhatsApp}
            style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--color-wa-green)', color: '#fff', border: 'none', padding: '18px 44px', fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 'var(--radius-sm)', boxShadow: '0 8px 32px rgba(37,211,102,0.2)' }}
          >
            <WhatsAppIcon size={20} /><span>WhatsApp Inquiry</span>
          </button>
          <button
            onClick={() => navigate('/contact')}
            style={{ background: 'linear-gradient(135deg,#C89B3C,#D4AF37)', color: '#0B0B0D', border: 'none', padding: '18px 44px', fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 'var(--radius-sm)' }}
          >
            Send an Inquiry
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 36, flexWrap: 'wrap' }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--color-text-muted)' }}>📞 {siteConfig.phone}</div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--color-text-muted)' }}>✉ {siteConfig.email}</div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--color-text-muted)' }}>🌐 {siteConfig.website}</div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.15), transparent)' }} />
    </section>
  )
}
