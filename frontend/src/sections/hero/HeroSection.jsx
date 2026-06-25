import { useNavigate } from 'react-router-dom'
import { openWhatsApp } from '../../utils/whatsapp'
import { trustItems } from '../../data/siteConfig'
import ProductMockup from '../../components/ui/ProductMockup'
import WhatsAppIcon from '../../components/ui/WhatsAppIcon'

export default function HeroSection() {
  const navigate = useNavigate()

  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', background: 'var(--color-bg)', overflow: 'hidden' }}>

      {/* Background glow */}
      <div style={{ position: 'absolute', top: '50%', right: '8%', transform: 'translateY(-50%)', width: 700, height: 700, background: 'radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 65%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.3) 50%, transparent 100%)' }} />

      <div className="wrap" style={{ padding: '100px 48px 80px', width: '100%', position: 'relative' }}>
        <div className="hero-flex" style={{ display: 'flex', alignItems: 'center', gap: 80 }}>

          {/* Left: copy */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.3em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 20, fontWeight: 500, animation: 'fadeUp .8s .1s both' }}>
              AROVYRA WELLNESS PRESENTS
            </div>

            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(44px, 5.5vw, 84px)', fontWeight: 600, lineHeight: 1.04, letterSpacing: '-.01em', marginBottom: 22, animation: 'fadeUp .8s .2s both' }}>
              <span style={{ display: 'block', color: 'var(--color-text-primary)' }}>Premium Daily</span>
              <span className="shimmer-text" style={{ display: 'block' }}>Wellness,</span>
              <span style={{ display: 'block', color: 'var(--color-text-primary)' }}>Reimagined.</span>
            </h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28, animation: 'fadeUp .8s .3s both' }}>
              <span className="gold-text" style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 600, letterSpacing: '.1em' }}>
                GOLDVYRA
              </span>
              <span style={{ width: 1, height: 20, background: 'rgba(212,175,55,0.3)', display: 'block', flexShrink: 0 }} />
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontStyle: 'italic', color: 'var(--color-text-muted)', letterSpacing: '.04em' }}>
                When Confidence Matters
              </span>
            </div>

            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.8, color: 'var(--color-text-warm)', maxWidth: 520, marginBottom: 44, fontWeight: 300, animation: 'fadeUp .8s .4s both' }}>
              A premium chocolate-based wellness bite, crafted with four traditionally valued Ayurvedic botanicals. Designed for the modern adult who demands more from their daily wellness ritual.
            </p>

            <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap', marginBottom: 52, animation: 'fadeUp .8s .5s both' }}>
              <button
                onClick={() => navigate('/contact')}
                style={{ background: 'linear-gradient(135deg,#C89B3C,#D4AF37)', color: '#0B0B0D', border: 'none', padding: '16px 40px', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 'var(--radius-sm)', boxShadow: '0 8px 32px rgba(212,175,55,0.2)' }}
              >
                Inquire Now
              </button>
              <button
                onClick={openWhatsApp}
                style={{ display: 'flex', alignItems: 'center', gap: 9, background: 'transparent', border: '1px solid rgba(37,211,102,0.38)', color: 'var(--color-wa-green)', padding: '15px 28px', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 'var(--radius-sm)' }}
              >
                <WhatsAppIcon size={15} /><span>WhatsApp Us</span>
              </button>
              <button
                onClick={() => navigate('/product')}
                style={{ background: 'transparent', border: 'none', color: 'var(--color-text-muted)', padding: '15px 4px', fontFamily: 'var(--font-sans)', fontSize: 13, cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: 4, textDecorationColor: 'rgba(154,148,138,0.35)' }}
              >
                Explore Product ›
              </button>
            </div>

            {/* Trust strip */}
            <div className="trust-flex" style={{ display: 'flex', gap: 18, alignItems: 'center', animation: 'fadeUp .8s .65s both' }}>
              {trustItems.map((item, i) => (
                <span key={item} style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <span style={{ color: 'var(--color-gold-primary)', fontSize: 11, fontWeight: 700 }}>✓</span>
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>{item}</span>
                  </span>
                  {i < trustItems.length - 1 && (
                    <span style={{ color: 'rgba(255,255,255,0.08)', fontSize: 18 }}>|</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Right: product visual */}
          <div className="hide-mobile" style={{ display: 'flex', flexShrink: 0, alignItems: 'center', justifyContent: 'center', animation: 'fadeUp .8s .35s both' }}>
            <ProductMockup width={268} height={330} animate />
          </div>

        </div>
      </div>

      {/* Bottom fade */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 120, background: 'linear-gradient(transparent, rgba(11,11,13,.6))', pointerEvents: 'none' }} />
    </section>
  )
}
