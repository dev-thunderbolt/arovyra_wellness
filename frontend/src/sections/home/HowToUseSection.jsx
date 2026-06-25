import SectionHeading from '../../components/ui/SectionHeading'

const steps = [
  {
    numeral: 'I',
    title: 'Open Your Box',
    desc: 'Your premium GOLDVYRA box contains 10 individually portioned wellness bites, ready whenever you are.',
  },
  {
    numeral: 'II',
    title: 'Take One Daily',
    desc: 'Enjoy one GOLDVYRA bite each day, at your preferred time — morning, evening, or whenever suits you best.',
  },
  {
    numeral: 'III',
    title: 'Make It Your Ritual',
    desc: 'Let GOLDVYRA become your daily wellness signature — a moment of premium indulgence with purpose, every single day.',
  },
]

export default function HowToUseSection() {
  return (
    <section className="sec-pad" style={{ padding: 'var(--section-padding)', background: 'var(--color-bg)' }}>
      <div className="wrap">

        <SectionHeading
          eyebrow="DAILY RITUAL"
          title="How to Use GOLDVYRA"
          style={{ marginBottom: 64 }}
        />

        <div className="howto-flex" style={{ display: 'flex', gap: 0, alignItems: 'flex-start', justifyContent: 'center', maxWidth: 900, margin: '0 auto' }}>
          {steps.map((step, i) => (
            <span key={step.numeral} style={{ display: 'flex', alignItems: 'flex-start', flex: 1 }}>
              <div style={{ flex: 1, textAlign: 'center', padding: '0 32px' }}>
                <div style={{ width: 60, height: 60, borderRadius: '50%', border: '1px solid rgba(212,175,55,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', background: 'rgba(212,175,55,0.05)' }}>
                  <span className="gold-text" style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 600 }}>{step.numeral}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 10, letterSpacing: '.01em' }}>
                  {step.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.7, color: 'var(--color-text-muted)', fontWeight: 300 }}>
                  {step.desc}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', paddingTop: 30, flexShrink: 0 }}>
                  <div style={{ width: 60, height: 1, background: 'linear-gradient(90deg, rgba(212,175,55,0.15), rgba(212,175,55,0.4), rgba(212,175,55,0.15))' }} />
                </div>
              )}
            </span>
          ))}
        </div>

      </div>
    </section>
  )
}
