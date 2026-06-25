import { benefits } from '../../data/benefits'
import SectionHeading from '../../components/ui/SectionHeading'

export default function BenefitsSection() {
  return (
    <section className="sec-pad" style={{ padding: 'var(--section-padding)', background: 'var(--color-bg-alt)', position: 'relative' }}>
      <div className="wrap">

        <SectionHeading
          eyebrow="WHY GOLDVYRA"
          title="Wellness That Works for Your Life"
          subtitle="Six reasons GOLDVYRA has become the daily wellness ritual of choice for modern, discerning adults."
          style={{ marginBottom: 64 }}
        />

        <div className="ben-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {benefits.map(b => (
            <div
              key={b.title}
              style={{ background: 'var(--color-bg-card)', border: '1px solid rgba(212,175,55,0.1)', borderRadius: 'var(--radius-lg)', padding: '32px 28px', transition: 'border-color .25s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(212,175,55,0.28)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(212,175,55,0.1)'}
            >
              <div style={{ fontSize: 20, color: 'rgba(212,175,55,0.5)', marginBottom: 18 }}>{b.icon}</div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 10, letterSpacing: '.01em' }}>
                {b.title}
              </h3>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.72, color: 'var(--color-text-warm)', fontWeight: 300 }}>
                {b.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
