import StatCard from '../../components/ui/StatCard'

const stats = [
  { value: '10',  label: 'Bites Per Box' },
  { value: '4',   label: 'Ayurvedic Botanicals' },
  { value: '5g',  label: 'Per Wellness Bite' },
  { value: '0',   label: 'Compromise' },
]

export default function StatsStripSection() {
  return (
    <div style={{ background: 'var(--color-bg-alt)', borderTop: '1px solid rgba(212,175,55,0.07)', borderBottom: '1px solid rgba(212,175,55,0.07)' }}>
      <div className="stats-flex wrap" style={{ display: 'flex', alignItems: 'stretch' }}>
        {stats.map((stat, i) => (
          <StatCard key={stat.label} value={stat.value} label={stat.label} noBorder={i === stats.length - 1} />
        ))}
      </div>
    </div>
  )
}
