import { useNavigate } from 'react-router-dom'
import { openWhatsApp } from '../../utils/whatsapp'
import ProductMockup from '../../components/ui/ProductMockup'
import WhatsAppIcon from '../../components/ui/WhatsAppIcon'

const features = [
  { label: 'Chocolate Wellness Bite Format', detail: '— approx. 5–6 grams per bite, crafted to delight' },
  { label: '10 Bites per Premium Box',       detail: '— a generous 10-day wellness supply' },
  { label: 'Travel-Friendly Packaging',      detail: '— fits effortlessly into any bag, briefcase or travel kit' },
  { label: 'Four Ayurvedic Extracts',        detail: '— Safed Musli, Gokshura, Ginseng, Shilajit' },
]

export default function ProductShowcaseSection() {
  const navigate = useNavigate()

  return (
    <section className="sec-pad" style={{ padding: 'var(--section-padding)', background: 'var(--color-bg-warm)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.12), transparent)' }} />

      <div className="wrap">
        <div className="prod-flex" style={{ display: 'flex', alignItems: 'center', gap: 80 }}>

          {/* Visual */}
          <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ProductMockup width={300} height={380} />
          </div>

          {/* Text */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 16, fontWeight: 500 }}>
              THE HERO PRODUCT
            </div>

            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 3.8vw, 56px)', fontWeight: 600, lineHeight: 1.1, letterSpacing: '-.01em', marginBottom: 20 }}>
              <span className="gold-text">GOLDVYRA</span>
              <span style={{ color: 'var(--color-text-primary)', display: 'block', fontSize: '0.7em', fontWeight: 400, marginTop: 6, fontStyle: 'italic' }}>Wellness Bite</span>
            </h2>

            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.8, color: 'var(--color-text-warm)', fontWeight: 300, marginBottom: 36 }}>
              A luxury chocolate-based wellness bite infused with four Ayurvedic botanical extracts. Designed as a premium daily supplement for discerning adults who value both efficacy and experience.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 40 }}>
              {features.map(f => (
                <div key={f.label} style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                  <span style={{ color: 'var(--color-gold-primary)', fontSize: 11, fontWeight: 700, marginTop: 2, flexShrink: 0 }}>✦</span>
                  <div>
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--color-text-primary)', fontWeight: 500 }}>{f.label}</span>
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--color-text-muted)' }}> {f.detail}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button
                onClick={() => navigate('/product')}
                style={{ background: 'linear-gradient(135deg,#C89B3C,#D4AF37)', color: '#0B0B0D', border: 'none', padding: '14px 32px', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 'var(--radius-sm)' }}
              >
                View Full Product Details
              </button>
              <button
                onClick={openWhatsApp}
                style={{ background: 'transparent', border: '1px solid rgba(212,175,55,0.3)', color: 'var(--color-gold-primary)', padding: '13px 28px', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 'var(--radius-sm)' }}
              >
                WhatsApp Inquiry
              </button>
            </div>
          </div>

        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.12), transparent)' }} />
    </section>
  )
}
