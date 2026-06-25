export default function SectionHeading({ eyebrow, title, subtitle, center = true, style }) {
  return (
    <div style={{ textAlign: center ? 'center' : 'left', maxWidth: center ? 640 : 'none', margin: center ? '0 auto' : 0, ...style }}>
      {eyebrow && (
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.28em',
          textTransform: 'uppercase', color: 'var(--color-gold-primary)',
          marginBottom: 16, fontWeight: 500,
        }}>
          {eyebrow}
        </div>
      )}
      <h2 style={{
        fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 3.8vw, 52px)',
        fontWeight: 600, lineHeight: 1.12, color: 'var(--color-text-primary)',
        marginBottom: subtitle ? 18 : 0, letterSpacing: '-.01em',
      }}>
        {title}
      </h2>
      {subtitle && (
        <p style={{
          fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.75,
          color: 'var(--color-text-muted)', fontWeight: 300,
        }}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
