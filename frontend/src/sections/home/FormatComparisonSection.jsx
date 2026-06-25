import SectionHeading from '../../components/ui/SectionHeading'

const oldWay = [
  'Difficult to swallow, chalky textures',
  'Mixing powders is messy and inconvenient',
  'Bulky bottles, not travel-friendly',
  'Medicinal feel — not aspirational',
  'Easy to forget, routine rarely sticks',
]

const goldvyraWay = [
  'Rich chocolate flavour — genuinely enjoyable',
  'No mixing, no measuring — one bite does it',
  'Compact premium box — travels anywhere',
  'Premium lifestyle product — aspirational',
  "A ritual you'll actually maintain, every day",
]

export default function FormatComparisonSection() {
  return (
    <section style={{ background: 'var(--color-bg-darkgold)', position: 'relative' }}>
      <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.1), transparent)' }} />
      <div className="wrap sec-pad" style={{ padding: 'var(--section-padding)' }}>

        <SectionHeading
          eyebrow="THE FORMAT"
          title="Why a Chocolate Bite?"
          subtitle="Wellness supplements come in many forms. Only one of them you'll actually look forward to."
          style={{ marginBottom: 64 }}
        />

        <div className="cmp-flex" style={{ display: 'flex', gap: 24, alignItems: 'stretch' }}>

          {/* Old way */}
          <div style={{ flex: 1, background: 'var(--color-bg-alt)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 'var(--radius-lg)', padding: '40px 32px' }}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.25em', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: 24, fontWeight: 500 }}>
              The Old Way
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 24, color: 'var(--color-text-primary)', fontWeight: 400, marginBottom: 28, fontStyle: 'italic' }}>
              Pills, Capsules &amp; Powders
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {oldWay.map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ color: 'rgba(255,80,80,0.6)', fontSize: 14, flexShrink: 0 }}>✕</span>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--color-text-muted)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* VS divider */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, padding: '0 8px' }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, color: 'rgba(212,175,55,0.3)' }}>vs</div>
          </div>

          {/* GOLDVYRA way */}
          <div style={{ flex: 1, background: 'linear-gradient(145deg, #1A1510, #0F0C09)', border: '1px solid rgba(212,175,55,0.22)', borderRadius: 'var(--radius-lg)', padding: '40px 32px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, #C89B3C 40%, #D4AF37 60%, transparent)' }} />
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.25em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 24, fontWeight: 500 }}>
              The GOLDVYRA Way
            </div>
            <div className="gold-text" style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 600, marginBottom: 28 }}>
              Premium Chocolate Wellness Bite
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {goldvyraWay.map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ color: 'var(--color-gold-primary)', fontSize: 13, flexShrink: 0, fontWeight: 700 }}>✓</span>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--color-text-warm)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
