import { useNavigate } from 'react-router-dom'
import { openWhatsApp } from '../utils/whatsapp'
import { ingredients } from '../data/ingredients'
import { faqs } from '../data/faqs'
import ProductMockup from '../components/ui/ProductMockup'
import WhatsAppIcon from '../components/ui/WhatsAppIcon'
import FAQAccordion from '../components/ui/FAQAccordion'

const specs = [
  { label: 'Format',          value: 'Chocolate Wellness Bite' },
  { label: 'Pack Size',       value: '10 Bites per Box' },
  { label: 'Weight per Bite', value: 'Approx. 5–6 grams' },
  { label: 'Usage',           value: 'One bite daily' },
]

export default function ProductPage() {
  const navigate = useNavigate()

  return (
    <>
      {/* Hero banner */}
      <div style={{ background: 'linear-gradient(160deg, #0F0D0A 0%, #0B0B0D 100%)', padding: '80px 0 60px', borderBottom: '1px solid rgba(212,175,55,0.1)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', right: '10%', transform: 'translateY(-50%)', width: 500, height: 500, background: 'radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 65%)', pointerEvents: 'none' }} />
        <div className="wrap">
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 16, fontWeight: 500 }}>
            AROVYRA WELLNESS
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(44px, 5.5vw, 80px)', fontWeight: 600, lineHeight: 1.04, letterSpacing: '-.01em', marginBottom: 12 }}>
            <span className="gold-text">GOLDVYRA</span>
          </h1>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontStyle: 'italic', color: 'var(--color-text-muted)', marginBottom: 24 }}>
            Premium Chocolate Wellness Bites
          </div>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.8, color: 'var(--color-text-warm)', maxWidth: 600, fontWeight: 300 }}>
            When Confidence Matters — a daily wellness ritual reimagined as an indulgent chocolate bite, infused with four Ayurvedic botanical extracts.
          </p>
        </div>
      </div>

      <div className="wrap" style={{ padding: '0 48px' }}>

        {/* Overview + Visual */}
        <div className="prod-flex" style={{ display: 'flex', gap: 80, alignItems: 'center', padding: '80px 0', borderBottom: '1px solid rgba(212,175,55,0.08)' }}>
          <div style={{ flexShrink: 0 }}>
            <ProductMockup width={280} height={350} showPhotoNote />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 16, fontWeight: 500 }}>
              PRODUCT OVERVIEW
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 3.2vw, 44px)', fontWeight: 600, lineHeight: 1.12, color: 'var(--color-text-primary)', marginBottom: 20 }}>
              The Wellness Bite That Redefines Your Daily Ritual
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.8, color: 'var(--color-text-warm)', fontWeight: 300, marginBottom: 28 }}>
              GOLDVYRA is not a medicine. It is not a pharmaceutical. It is a <em>premium lifestyle supplement</em> — conceived at the intersection of Ayurvedic botanical tradition and modern convenience — for the discerning adult who refuses to settle.
            </p>

            {/* Specs grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 32 }}>
              {specs.map(s => (
                <div key={s.label} style={{ background: 'var(--color-bg-card)', border: 'var(--border-gold-faint)', borderRadius: 'var(--radius-md)', padding: 20 }}>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 6 }}>{s.label}</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, color: 'var(--color-text-primary)' }}>{s.value}</div>
                </div>
              ))}
            </div>

            {/* Ecommerce placeholder */}
            <div style={{ background: 'rgba(212,175,55,0.04)', border: '1px dashed rgba(212,175,55,0.2)', borderRadius: 'var(--radius-md)', padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 600, color: 'var(--color-gold-primary)', letterSpacing: '.05em' }}>Online Purchasing — Coming Soon</div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--color-text-muted)', marginTop: 3 }}>Currently available by direct inquiry only</div>
              </div>
              <button
                onClick={openWhatsApp}
                style={{ display: 'flex', alignItems: 'center', gap: 7, background: '#25D366', color: '#fff', border: 'none', padding: '11px 22px', fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 'var(--radius-sm)', whiteSpace: 'nowrap' }}
              >
                <WhatsAppIcon size={13} />Inquire via WhatsApp
              </button>
            </div>
          </div>
        </div>

        {/* Ingredients detail */}
        <div style={{ padding: '72px 0', borderBottom: '1px solid rgba(212,175,55,0.08)' }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 16, fontWeight: 500 }}>
            THE FORMULATION
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 3.2vw, 44px)', fontWeight: 600, lineHeight: 1.12, color: 'var(--color-text-primary)', marginBottom: 40 }}>
            Key Ingredients
          </h2>
          <div className="ing-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
            {ingredients.map(ing => (
              <div
                key={ing.name}
                style={{ background: 'var(--color-bg-card)', border: '1px solid rgba(212,175,55,0.12)', borderRadius: 'var(--radius-lg)', padding: '32px 24px', position: 'relative', overflow: 'hidden' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(212,175,55,0.3)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(212,175,55,0.12)'}
              >
                <div style={{ position: 'absolute', top: -8, right: 6, fontFamily: 'var(--font-serif)', fontSize: 110, fontWeight: 700, color: 'rgba(212,175,55,0.04)', lineHeight: 1, pointerEvents: 'none', userSelect: 'none' }}>
                  {ing.roman}
                </div>
                <div style={{ fontSize: 20, color: 'rgba(212,175,55,0.5)', marginBottom: 16, position: 'relative' }}>{ing.glyph}</div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 4, position: 'relative' }}>{ing.name}</h3>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 12, fontStyle: 'italic', color: 'var(--color-text-muted)', marginBottom: 16, position: 'relative' }}>{ing.latin}</div>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 13, lineHeight: 1.7, color: 'var(--color-text-warm)', position: 'relative', fontWeight: 300 }}>{ing.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div style={{ padding: '72px 0', borderBottom: '1px solid rgba(212,175,55,0.08)', maxWidth: 760 }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 3.2vw, 40px)', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 32 }}>
            Product FAQ
          </h2>
          <FAQAccordion items={faqs} />
        </div>

        {/* Inquiry CTA */}
        <div style={{ padding: '72px 0', textAlign: 'center' }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 36, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 12 }}>
            Interested in GOLDVYRA?
          </h3>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, color: 'var(--color-text-muted)', marginBottom: 32 }}>
            Reach our team directly for personal, retail, or distributor inquiries.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={openWhatsApp}
              style={{ display: 'flex', alignItems: 'center', gap: 9, background: '#25D366', color: '#fff', border: 'none', padding: '16px 36px', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 'var(--radius-sm)' }}
            >
              <WhatsAppIcon size={15} /><span>WhatsApp Us</span>
            </button>
            <button
              onClick={() => navigate('/contact')}
              style={{ background: 'linear-gradient(135deg,#C89B3C,#D4AF37)', color: '#0B0B0D', border: 'none', padding: '16px 36px', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 'var(--radius-sm)' }}
            >
              Send an Inquiry
            </button>
          </div>
        </div>

      </div>
    </>
  )
}
