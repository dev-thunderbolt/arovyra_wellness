export default function StatCard({ value, label, noBorder }) {
  return (
    <div
      className="stat-item"
      style={{
        flex: 1, padding: '32px 24px', textAlign: 'center',
        borderRight: noBorder ? 'none' : '1px solid rgba(212,175,55,0.07)',
      }}
    >
      <div style={{
        fontFamily: 'var(--font-serif)', fontSize: 48, fontWeight: 600,
        background: 'var(--gradient-gold-text)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        backgroundClip: 'text', lineHeight: 1,
      }}>
        {value}
      </div>
      <div style={{
        fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '.2em',
        color: 'var(--color-text-muted)', textTransform: 'uppercase', marginTop: 6, fontWeight: 500,
      }}>
        {label}
      </div>
    </div>
  )
}
