import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminLayout from '../components/AdminLayout'
import { G, Card, PageTitle, StatusBadge, Spinner } from '../components/Shared'
import { adminApi } from '../utils/api'

function StatCard({ label, value, sub, color }) {
  return (
    <Card style={{ flex: 1, minWidth: 160 }}>
      <div style={{ fontSize: 11, letterSpacing: '.15em', textTransform: 'uppercase', color: G.muted, marginBottom: 10 }}>{label}</div>
      <div style={{ fontSize: 36, fontFamily: 'Cormorant Garamond, serif', fontWeight: 600, color: color || G.gold, lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: G.muted, marginTop: 6 }}>{sub}</div>}
    </Card>
  )
}

export default function DashboardPage() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    adminApi.dashboard().then(setData).catch(console.error).finally(() => setLoading(false))
  }, [])

  if (loading) return <AdminLayout><Spinner /></AdminLayout>

  const { leads, products, recent_leads } = data || {}

  return (
    <AdminLayout>
      <PageTitle>Dashboard</PageTitle>

      {/* Stats row */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 28, flexWrap: 'wrap' }}>
        <StatCard label="Total Inquiries" value={leads?.total ?? 0} />
        <StatCard label="New" value={leads?.new ?? 0} color="#C89B3C" />
        <StatCard label="This Week" value={leads?.this_week ?? 0} color="#5082FF" />
        <StatCard label="This Month" value={leads?.this_month ?? 0} color="#25D366" />
        <StatCard label="Products" value={products?.total ?? 0} sub={`${products?.active ?? 0} active`} color={G.muted} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
        {/* Status breakdown */}
        <Card>
          <div style={{ fontSize: 13, fontWeight: 600, color: G.text, marginBottom: 16 }}>Leads by Status</div>
          {Object.entries(leads?.by_status || {}).map(([s, count]) => (
            <div key={s} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: `1px solid ${G.border}` }}>
              <StatusBadge status={s} />
              <span style={{ fontSize: 18, fontFamily: 'Cormorant Garamond, serif', fontWeight: 600, color: G.text }}>{count}</span>
            </div>
          ))}
        </Card>

        {/* Source breakdown */}
        <Card>
          <div style={{ fontSize: 13, fontWeight: 600, color: G.text, marginBottom: 16 }}>Top Sources</div>
          {(leads?.by_source || []).length === 0
            ? <div style={{ color: G.muted, fontSize: 13 }}>No data yet</div>
            : leads.by_source.map(({ source, count }) => (
              <div key={source} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: `1px solid ${G.border}` }}>
                <span style={{ fontSize: 13, color: G.text }}>{source || '—'}</span>
                <span style={{ fontSize: 13, color: G.gold, fontWeight: 600 }}>{count}</span>
              </div>
            ))
          }
        </Card>
      </div>

      {/* Recent leads */}
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: G.text }}>Recent Inquiries</div>
          <button onClick={() => navigate('/admin/inquiries')} style={{ background: 'transparent', border: 'none', color: G.gold, fontSize: 12, cursor: 'pointer', letterSpacing: '.06em' }}>View All →</button>
        </div>
        {(recent_leads || []).length === 0
          ? <div style={{ color: G.muted, fontSize: 13 }}>No inquiries yet</div>
          : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${G.border}` }}>
                  {['Name','Email','Phone','Source','Status','Date'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '0 0 10px', fontSize: 10, letterSpacing: '.12em', textTransform: 'uppercase', color: G.muted, fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recent_leads.map(l => (
                  <tr key={l.id} style={{ borderBottom: `1px solid ${G.border}`, cursor: 'pointer' }} onClick={() => navigate('/admin/inquiries')}>
                    <td style={{ padding: '12px 0', color: G.text, fontWeight: 500 }}>{l.name}</td>
                    <td style={{ color: G.muted }}>{l.email}</td>
                    <td style={{ color: G.muted }}>{l.phone || '—'}</td>
                    <td style={{ color: G.muted }}>{l.source || '—'}</td>
                    <td><StatusBadge status={l.status} /></td>
                    <td style={{ color: G.muted }}>{new Date(l.created_at).toLocaleDateString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        }
      </Card>
    </AdminLayout>
  )
}
