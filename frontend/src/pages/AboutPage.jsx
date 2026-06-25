import { useNavigate } from 'react-router-dom'

const futureProducts = [
  "Women's Wellness Bite",
  'Sleep & Relaxation Bite',
  'B12 Energy Bite',
  'Gut Health Bite',
]

export default function AboutPage() {
  const navigate = useNavigate()

  return (
    <>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(160deg, #0E0C09 0%, #0B0B0D 100%)', padding: '80px 0 60px', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <div className="wrap">
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 16, fontWeight: 500 }}>
            OUR STORY
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(40px, 5vw, 72px)', fontWeight: 600, lineHeight: 1.06, color: 'var(--color-text-primary)', marginBottom: 16, letterSpacing: '-.01em' }}>
            AROVYRA WELLNESS
          </h1>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontStyle: 'italic', color: 'var(--color-text-muted)', maxWidth: 600, lineHeight: 1.5 }}>
            Modern wellness, rooted in ancient wisdom.
          </p>
        </div>
      </div>

      <div className="wrap" style={{ padding: '80px 48px' }}>

        {/* The conviction */}
        <div style={{ maxWidth: 760, margin: '0 auto 80px' }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 20, fontWeight: 500 }}>
            THE CONVICTION
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 3.2vw, 44px)', fontWeight: 600, lineHeight: 1.2, color: 'var(--color-text-primary)', marginBottom: 24, letterSpacing: '-.01em' }}>
            "Wellness supplements should be as premium, pleasurable, and modern as the lifestyle of the people who use them."
          </h2>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.85, color: 'var(--color-text-warm)', fontWeight: 300, marginBottom: 20 }}>
            AROVYRA WELLNESS PVT. LTD. was founded with a clear conviction: that the Indian wellness supplement market deserved a premium, contemporary brand — one that combined the deep herbal heritage of Ayurveda with the design sensibility and lifestyle positioning of the world's finest consumer brands.
          </p>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.85, color: 'var(--color-text-muted)', fontWeight: 300 }}>
            Too many wellness products on the market feel clinical, generic, or intimidating. GOLDVYRA was born to change that — to create a product that people are proud to use, proud to gift, and proud to make part of their daily lives.
          </p>
        </div>

        {/* Mission + Vision cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 80 }}>
          <div style={{ background: 'var(--color-bg-card)', border: '1px solid rgba(212,175,55,0.12)', borderRadius: 'var(--radius-lg)', padding: '40px 32px' }}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.25em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 16, fontWeight: 500 }}>Mission</div>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontStyle: 'italic', color: 'var(--color-text-primary)', lineHeight: 1.5, fontWeight: 300 }}>
              To reimagine how modern Indians experience their daily wellness supplement — through premium format, beautiful design, and authentic herbal heritage.
            </p>
          </div>
          <div style={{ background: 'var(--color-bg-card)', border: '1px solid rgba(212,175,55,0.12)', borderRadius: 'var(--radius-lg)', padding: '40px 32px' }}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.25em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 16, fontWeight: 500 }}>Vision</div>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontStyle: 'italic', color: 'var(--color-text-primary)', lineHeight: 1.5, fontWeight: 300 }}>
              To build India's most trusted premium nutraceutical lifestyle brand — expanding across wellness categories with the same uncompromising quality standard.
            </p>
          </div>
        </div>

        {/* Future products */}
        <div style={{ borderTop: '1px solid rgba(212,175,55,0.1)', paddingTop: 64, marginBottom: 64 }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 20, fontWeight: 500 }}>
            WHAT'S COMING
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 3.2vw, 44px)', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 16, letterSpacing: '-.01em' }}>
            A Growing Family of Wellness Bites
          </h2>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.8, color: 'var(--color-text-muted)', fontWeight: 300, maxWidth: 640, marginBottom: 40 }}>
            GOLDVYRA is just the beginning. AROVYRA WELLNESS is developing a full range of premium wellness bites across lifestyle categories.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
            {futureProducts.map(name => (
              <div key={name} style={{ background: 'rgba(212,175,55,0.04)', border: '1px dashed rgba(212,175,55,0.15)', borderRadius: 'var(--radius-md)', padding: '20px 24px' }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, color: 'var(--color-text-primary)', marginBottom: 4 }}>{name}</div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--color-text-muted)', letterSpacing: '.05em' }}>Coming Soon</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => navigate('/contact')}
            style={{ background: 'linear-gradient(135deg,#C89B3C,#D4AF37)', color: '#0B0B0D', border: 'none', padding: '16px 48px', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 'var(--radius-sm)' }}
          >
            Contact Us
          </button>
        </div>

      </div>
    </>
  )
}
