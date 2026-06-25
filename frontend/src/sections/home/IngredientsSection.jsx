import { ingredients } from '../../data/ingredients'
import SectionHeading from '../../components/ui/SectionHeading'
import GoldBadge from '../../components/ui/GoldBadge'

export default function IngredientsSection() {
  return (
    <section className="sec-pad" style={{ padding: 'var(--section-padding-lg)', background: 'var(--color-bg)' }}>
      <div className="wrap">

        <SectionHeading
          eyebrow="THE FORMULATION"
          title="Four Botanicals, One Premium Bite"
          subtitle="Selected from Ayurvedic tradition, each ingredient brings a centuries-old story of wellness support into your modern daily ritual."
          style={{ marginBottom: 64 }}
        />

        <div className="ing-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {ingredients.map(ing => (
            <div
              key={ing.name}
              style={{
                background: 'var(--color-bg-card)', border: '1px solid rgba(212,175,55,0.12)',
                borderRadius: 'var(--radius-lg)', padding: '36px 28px',
                position: 'relative', overflow: 'hidden', transition: 'border-color .25s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(212,175,55,0.3)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(212,175,55,0.12)'}
            >
              {/* Background roman numeral */}
              <div style={{ position: 'absolute', top: -8, right: 8, fontFamily: 'var(--font-serif)', fontSize: 130, fontWeight: 700, color: 'rgba(212,175,55,0.04)', lineHeight: 1, pointerEvents: 'none', userSelect: 'none' }}>
                {ing.roman}
              </div>

              <div style={{ width: 28, height: 2, background: 'linear-gradient(90deg, #C89B3C, #D4AF37)', marginBottom: 22, position: 'relative' }} />
              <div style={{ fontSize: 22, color: 'rgba(212,175,55,0.55)', marginBottom: 16, position: 'relative' }}>{ing.glyph}</div>

              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 4, position: 'relative', letterSpacing: '.01em' }}>
                {ing.name}
              </h3>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 13, fontStyle: 'italic', color: 'var(--color-text-muted)', marginBottom: 18, position: 'relative' }}>
                {ing.latin}
              </div>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.72, color: 'var(--color-text-warm)', position: 'relative', fontWeight: 300 }}>
                {ing.desc}
              </p>
              <div style={{ marginTop: 22, position: 'relative' }}>
                <GoldBadge>Traditionally Used</GoldBadge>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
