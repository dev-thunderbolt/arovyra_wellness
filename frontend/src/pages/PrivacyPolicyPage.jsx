import { siteConfig } from '../data/siteConfig'

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 48 }}>
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 16 }}>{title}</h2>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.8, color: 'var(--color-text-warm)', fontWeight: 300 }}>{children}</div>
    </div>
  )
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <div style={{ background: 'linear-gradient(160deg, #0E0C09, #0B0B0D)', padding: '80px 0 60px', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <div className="wrap">
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 16, fontWeight: 500 }}>LEGAL</div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(36px, 4.5vw, 64px)', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 12 }}>Privacy Policy</h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--color-text-muted)' }}>Last updated: June 2024</p>
        </div>
      </div>

      <div className="wrap" style={{ padding: '72px 48px', maxWidth: 860 }}>

        <Section title="1. Information We Collect">
          When you submit an inquiry through our website or WhatsApp, we may collect your name, phone number, email address, and the details of your inquiry. We do not collect any payment information on this website.
        </Section>

        <Section title="2. How We Use Your Information">
          We use the information you provide solely to respond to your inquiry and to communicate with you about GOLDVYRA products and services from AROVYRA WELLNESS PVT. LTD. We do not use your data for automated marketing without your explicit consent.
        </Section>

        <Section title="3. Information Sharing">
          We do not sell, rent, or share your personal information with third parties for their marketing purposes. Your data may be shared only when required by law or to provide services directly related to your inquiry.
        </Section>

        <Section title="4. Data Security">
          We take reasonable precautions to protect your personal information. However, no data transmission over the internet or storage system is completely secure.
        </Section>

        <Section title="5. Your Rights">
          You have the right to request access to, correction of, or deletion of your personal data. To exercise these rights, please contact us at {siteConfig.email}.
        </Section>

        <Section title="6. Contact Us">
          For any privacy-related questions, please contact AROVYRA WELLNESS PVT. LTD. at {siteConfig.email} or {siteConfig.phone}.
        </Section>

      </div>
    </>
  )
}
