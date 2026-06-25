import { faqs } from '../../data/faqs'
import FAQAccordion from '../../components/ui/FAQAccordion'

export default function HomeFAQSection() {
  return (
    <section style={{ background: 'var(--color-bg-alt)', position: 'relative' }}>
      <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.1), transparent)' }} />
      <div className="wrap sec-pad" style={{ maxWidth: 860, padding: 'var(--section-padding)' }}>

        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 16, fontWeight: 500 }}>
            FAQ
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 3.8vw, 52px)', fontWeight: 600, lineHeight: 1.12, color: 'var(--color-text-primary)', letterSpacing: '-.01em' }}>
            Common Questions
          </h2>
        </div>

        <FAQAccordion items={faqs} />

      </div>
    </section>
  )
}
