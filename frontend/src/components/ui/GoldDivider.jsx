export default function GoldDivider({ style }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 20,
      ...style,
    }}>
      <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.25))' }} />
      <span style={{ color: 'rgba(212,175,55,0.5)', fontSize: 14 }}>◆</span>
      <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, rgba(212,175,55,0.25), transparent)' }} />
    </div>
  )
}
