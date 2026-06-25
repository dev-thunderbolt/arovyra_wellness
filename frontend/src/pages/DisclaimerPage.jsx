import { siteConfig } from '../data/siteConfig'

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 48 }}>
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 16 }}>{title}</h2>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.8, color: 'var(--color-text-warm)', fontWeight: 300 }}>{children}</div>
    </div>
  )
}

export default function DisclaimerPage() {
  return (
    <>
      <div style={{ background: 'linear-gradient(160deg, #0E0C09, #0B0B0D)', padding: '80px 0 60px', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <div className="wrap">
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 16, fontWeight: 500 }}>LEGAL</div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(36px, 4.5vw, 64px)', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 12 }}>Disclaimer</h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--color-text-muted)' }}>Last updated: June 2024</p>
        </div>
      </div>

      <div className="wrap" style={{ padding: '72px 48px', maxWidth: 860 }}>

        <div style={{ background: 'rgba(212,175,55,0.04)', border: '1px solid rgba(212,175,55,0.15)', borderRadius: 'var(--radius-lg)', padding: '32px 36px', marginBottom: 56 }}>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontStyle: 'italic', color: 'var(--color-text-primary)', lineHeight: 1.6, fontWeight: 400 }}>
            {siteConfig.disclaimer}
          </p>
        </div>

        <Section title="Not a Medical Product">
          GOLDVYRA by AROVYRA WELLNESS is a food-format wellness supplement. It is not a drug, medicine, or medical device. It has not been evaluated by the Food Safety and Standards Authority of India (FSSAI) or any other regulatory body for the purpose of treating, curing, or preventing disease.
        </Section>

        <Section title="Individual Results">
          Results may vary. The benefits associated with the Ayurvedic ingredients in GOLDVYRA are based on traditional use and historical references. No specific health claims are made or implied.
        </Section>

        <Section title="Consult a Professional">
          If you are pregnant, nursing, have a known medical condition, or are taking prescription medication, consult your healthcare provider before using any dietary supplement including GOLDVYRA.
        </Section>

        <Section title="For Adults Only">
          GOLDVYRA is intended for adults only. Keep out of reach of children.
        </Section>

        <Section title="Contact">
          For any questions about this disclaimer, contact {siteConfig.email}.
        </Section>

      </div>
    </>
  )
}
