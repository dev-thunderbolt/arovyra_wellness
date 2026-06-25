import { useState } from 'react'

function FAQItem({ q, a, isOpen, onToggle }) {
  return (
    <div style={{ borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
      <div
        onClick={onToggle}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 0', cursor: 'pointer', gap: 20 }}
      >
        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 500, color: 'var(--color-text-primary)', lineHeight: 1.3, letterSpacing: '.01em' }}>
          {q}
        </h3>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: 22, color: 'var(--color-gold-primary)', flexShrink: 0, lineHeight: 1, width: 24, textAlign: 'center', fontWeight: 300 }}>
          {isOpen ? '−' : '+'}
        </span>
      </div>
      {isOpen && (
        <div style={{ paddingBottom: 24 }}>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.8, color: 'var(--color-text-warm)', fontWeight: 300, maxWidth: 700 }}>
            {a}
          </p>
        </div>
      )}
    </div>
  )
}

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(-1)

  const toggle = (i) => setOpenIndex(prev => prev === i ? -1 : i)

  return (
    <div>
      {items.map((item, i) => (
        <FAQItem
          key={i}
          q={item.q}
          a={item.a}
          isOpen={openIndex === i}
          onToggle={() => toggle(i)}
        />
      ))}
    </div>
  )
}
