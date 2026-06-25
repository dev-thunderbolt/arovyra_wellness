export default function GoldBadge({ children }) {
  return (
    <span style={{
      fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: '.18em',
      textTransform: 'uppercase', color: 'var(--color-gold-primary)',
      background: 'rgba(212,175,55,0.07)', padding: '5px 11px',
      borderRadius: 1,
    }}>
      {children}
    </span>
  )
}
