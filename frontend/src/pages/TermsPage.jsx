import { siteConfig } from '../data/siteConfig'

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 48 }}>
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 16 }}>{title}</h2>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.8, color: 'var(--color-text-warm)', fontWeight: 300 }}>{children}</div>
    </div>
  )
}

export default function TermsPage() {
  return (
    <>
      <div style={{ background: 'linear-gradient(160deg, #0E0C09, #0B0B0D)', padding: '80px 0 60px', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <div className="wrap">
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 16, fontWeight: 500 }}>LEGAL</div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(36px, 4.5vw, 64px)', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 12 }}>Terms of Use</h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--color-text-muted)' }}>Last updated: June 2024</p>
        </div>
      </div>

      <div className="wrap" style={{ padding: '72px 48px', maxWidth: 860 }}>

        <Section title="1. Acceptance of Terms">
          By accessing and using the AROVYRA WELLNESS website, you accept and agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use this website.
        </Section>

        <Section title="2. Product Information">
          GOLDVYRA is a premium wellness supplement — not a medicine, treatment, or pharmaceutical product. Information on this website is provided for general informational purposes only and should not be construed as medical advice.
        </Section>

        <Section title="3. Intellectual Property">
          All content on this website, including text, graphics, logos, and design, is the property of AROVYRA WELLNESS PVT. LTD. and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.
        </Section>

        <Section title="4. Limitation of Liability">
          AROVYRA WELLNESS PVT. LTD. shall not be liable for any indirect, incidental, or consequential damages arising from your use of this website or reliance on information provided herein.
        </Section>

        <Section title="5. Inquiry Process">
          Submitting an inquiry through our website or WhatsApp does not constitute a binding purchase order. All orders are subject to availability and confirmation by our team.
        </Section>

        <Section title="6. Governing Law">
          These terms shall be governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in India.
        </Section>

        <Section title="7. Contact">
          Questions about these terms may be directed to {siteConfig.email}.
        </Section>

      </div>
    </>
  )
}
