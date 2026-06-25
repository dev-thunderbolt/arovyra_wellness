import { useState } from 'react'
import { openWhatsApp } from '../utils/whatsapp'
import { siteConfig, inquiryTypes } from '../data/siteConfig'
import { submitLead } from '../utils/api'
import WhatsAppIcon from '../components/ui/WhatsAppIcon'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [apiError, setApiError] = useState(null)
  const [form, setForm] = useState({ name: '', phone: '', email: '', type: 'personal', message: '' })

  const set = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setApiError(null)
    try {
      await submitLead({
        name:    form.name,
        phone:   form.phone,
        email:   form.email || undefined,
        source:  form.type,
        message: form.message,
      })
      setSubmitted(true)
    } catch (err) {
      const msg = err?.phone?.[0] || err?.name?.[0] || err?.detail || 'Something went wrong. Please try WhatsApp instead.'
      setApiError(msg)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(160deg, #100E0B 0%, #0B0B0D 100%)', padding: '80px 0 60px', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <div className="wrap">
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 16, fontWeight: 500 }}>
            REACH US
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(40px, 5vw, 72px)', fontWeight: 600, lineHeight: 1.06, color: 'var(--color-text-primary)', marginBottom: 16, letterSpacing: '-.01em' }}>
            Get in Touch
          </h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.8, color: 'var(--color-text-warm)', maxWidth: 560, fontWeight: 300 }}>
            Personal inquiries, retail partnerships, distributor opportunities — we're here for all of them. Our team typically responds within 24 hours.
          </p>
        </div>
      </div>

      <div className="wrap" style={{ padding: '72px 48px' }}>
        <div className="contact-flex" style={{ display: 'flex', gap: 80, alignItems: 'flex-start' }}>

          {/* Left: contact info */}
          <div style={{ flexShrink: 0, width: 320 }}>

            <div style={{ marginBottom: 40 }}>
              <button
                onClick={openWhatsApp}
                style={{ display: 'flex', alignItems: 'center', gap: 12, background: '#25D366', color: '#fff', border: 'none', padding: '18px 28px', fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 'var(--radius-sm)', width: '100%', justifyContent: 'center', boxShadow: '0 8px 32px rgba(37,211,102,0.2)', animation: 'waFloat 3s ease-in-out infinite' }}
              >
                <WhatsAppIcon size={20} /><span>WhatsApp Inquiry</span>
              </button>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--color-text-muted)', textAlign: 'center', marginTop: 10 }}>
                Fastest response via WhatsApp
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 24, marginBottom: 40 }}>
              {[
                { label: 'Mobile',  value: siteConfig.phone },
                { label: 'Email',   value: siteConfig.email },
                { label: 'Website', value: siteConfig.website },
              ].map(item => (
                <div key={item.label}>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 8, fontWeight: 600 }}>{item.label}</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, color: 'var(--color-text-primary)', wordBreak: 'break-all' }}>{item.value}</div>
                </div>
              ))}
            </div>

            <div style={{ background: 'var(--color-bg-card)', border: 'var(--border-gold-faint)', borderRadius: 'var(--radius-md)', padding: '20px 24px' }}>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--color-gold-primary)', marginBottom: 10, fontWeight: 600 }}>
                We accept inquiries for
              </div>
              {['Personal wellness purchases', 'Retail partnerships', 'Distributor inquiries', 'Brand collaborations'].map(item => (
                <div key={item} style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--color-text-warm)', marginBottom: 8 }}>◆ {item}</div>
              ))}
            </div>
          </div>

          {/* Right: form or success */}
          <div style={{ flex: 1, minWidth: 0 }}>
            {submitted ? (
              <div style={{ background: 'var(--color-bg-card)', border: '1px solid rgba(212,175,55,0.2)', borderRadius: 'var(--radius-lg)', padding: '60px 48px', textAlign: 'center' }}>
                <div style={{ fontSize: 32, color: 'var(--color-gold-primary)', marginBottom: 20 }}>◆</div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 36, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 12 }}>Thank You</h3>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.8, color: 'var(--color-text-warm)', fontWeight: 300, maxWidth: 400, margin: '0 auto 28px' }}>
                  Your inquiry has been received. Our team will be in touch with you within 24 hours.
                </p>
                <button
                  onClick={openWhatsApp}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#25D366', color: '#fff', border: 'none', padding: '14px 28px', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 'var(--radius-sm)' }}
                >
                  <WhatsAppIcon size={15} /><span>Or reach us on WhatsApp</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 500, color: 'var(--color-text-primary)', marginBottom: 32, letterSpacing: '.01em' }}>
                  Send an Inquiry
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: 8, fontWeight: 500 }}>Full Name *</label>
                    <input type="text" placeholder="Your full name" value={form.name} onChange={set('name')} required />
                  </div>
                  <div>
                    <label style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: 8, fontWeight: 500 }}>Phone Number *</label>
                    <input type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={set('phone')} required />
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: 8, fontWeight: 500 }}>Email Address</label>
                  <input type="email" placeholder="your@email.com" value={form.email} onChange={set('email')} />
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: 8, fontWeight: 500 }}>Inquiry Type</label>
                  <select value={form.type} onChange={set('type')}>
                    {inquiryTypes.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                </div>

                <div style={{ marginBottom: 28 }}>
                  <label style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: 8, fontWeight: 500 }}>Message</label>
                  <textarea rows={5} placeholder="Tell us about your inquiry…" value={form.message} onChange={set('message')} style={{ resize: 'vertical' }} />
                </div>

                {apiError && (
                  <div style={{ marginBottom: 16, padding: '12px 16px', background: 'rgba(255,80,80,0.08)', border: '1px solid rgba(255,80,80,0.25)', borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-sans)', fontSize: 13, color: '#FF6B6B' }}>
                    {apiError}
                  </div>
                )}

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <button
                    type="submit"
                    disabled={submitting}
                    style={{ background: 'linear-gradient(135deg,#C89B3C,#D4AF37)', color: '#0B0B0D', border: 'none', padding: '16px 40px', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', cursor: submitting ? 'not-allowed' : 'pointer', borderRadius: 'var(--radius-sm)', boxShadow: '0 8px 24px rgba(212,175,55,0.2)', opacity: submitting ? 0.7 : 1 }}
                  >
                    {submitting ? 'Sending…' : 'Submit Inquiry'}
                  </button>
                  <button
                    type="button"
                    onClick={openWhatsApp}
                    style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.3)', color: '#25D366', padding: '15px 28px', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 'var(--radius-sm)' }}
                  >
                    <WhatsAppIcon size={14} /><span>WhatsApp Instead</span>
                  </button>
                </div>

                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--color-text-muted)', marginTop: 16, lineHeight: 1.6 }}>
                  By submitting, you consent to AROVYRA WELLNESS contacting you regarding your inquiry. We do not share your details with third parties.
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </>
  )
}
