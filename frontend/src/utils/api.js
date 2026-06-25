const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export async function submitLead(payload) {
  const res = await fetch(`${API_BASE}/api/leads/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw err
  }

  return res.json()
}
