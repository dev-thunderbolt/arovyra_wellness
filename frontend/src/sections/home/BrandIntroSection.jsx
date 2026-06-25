import { useNavigate } from 'react-router-dom'
import GoldDivider from '../../components/ui/GoldDivider'
import { GhostButton } from '../../components/ui/CTAButton'

export default function BrandIntroSection() {
  const navigate = useNavigate()

  return (
    <section className="sec-pad" style={{ padding: 'var(--section-padding-lg)', background: 'var(--color-bg)' }}>
      <div className="wrap">
        <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>

          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 20, fontWeight: 500 }}>
            THE COMPANY
          </div>

          <GoldDivider style={{ marginBottom: 44 }} />

          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 300, lineHeight: 1.35, color: 'var(--color-text-primary)', marginBottom: 28, letterSpacing: '.01em', fontStyle: 'italic' }}>
            "India's most discerning wellness supplement — reimagined as a chocolate bite you'll genuinely look forward to."
          </h2>

          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.8, color: 'var(--color-text-warm)', fontWeight: 300, marginBottom: 24 }}>
            AROVYRA WELLNESS PVT. LTD. was founded with a single conviction: that wellness supplements should be as premium, pleasurable, and modern as the lifestyle of the people who use them.
          </p>

          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.8, color: 'var(--color-text-muted)', fontWeight: 300 }}>
            By fusing centuries of Ayurvedic botanical wisdom with a truly modern, indulgent delivery format — the premium chocolate bite — we created GOLDVYRA. A product for those who refuse to compromise.
          </p>

          <div style={{ marginTop: 44 }}>
            <GhostButton onClick={() => navigate('/about')}>Our Story ›</GhostButton>
          </div>

        </div>
      </div>
    </section>
  )
}
