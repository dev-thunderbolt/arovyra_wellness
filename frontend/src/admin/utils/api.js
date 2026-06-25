const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001'

function token() {
  return localStorage.getItem('admin_token')
}

async function request(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) }
  if (token()) headers['Authorization'] = `Token ${token()}`
  const res = await fetch(`${BASE}/api/admin${path}`, { ...options, headers })
  if (res.status === 204) return null
  const data = await res.json()
  if (!res.ok) throw data
  return data
}

export const adminApi = {
  login:    (u, p)    => request('/auth/login/',  { method: 'POST', body: JSON.stringify({ username: u, password: p }) }),
  logout:   ()        => request('/auth/logout/', { method: 'POST' }),
  me:       ()        => request('/auth/me/'),

  dashboard: ()       => request('/dashboard/'),

  leads:     (params = {}) => {
    const q = new URLSearchParams(params).toString()
    return request(`/leads/${q ? '?' + q : ''}`)
  },
  leadGet:   (id)     => request(`/leads/${id}/`),
  leadPatch: (id, d)  => request(`/leads/${id}/`, { method: 'PATCH', body: JSON.stringify(d) }),
  leadDelete:(id)     => request(`/leads/${id}/`, { method: 'DELETE' }),

  products:       ()       => request('/products/'),
  productGet:     (id)     => request(`/products/${id}/`),
  productCreate:  (d)      => request('/products/',     { method: 'POST',  body: JSON.stringify(d) }),
  productUpdate:  (id, d)  => request(`/products/${id}/`, { method: 'PATCH', body: JSON.stringify(d) }),
  productDelete:  (id)     => request(`/products/${id}/`, { method: 'DELETE' }),

  settingsGet:    ()       => request('/settings/'),
  settingsSave:   (d)      => request('/settings/', { method: 'PATCH', body: JSON.stringify(d) }),

  legalList:      ()       => request('/legal/'),
  legalGet:       (slug)   => request(`/legal/${slug}/`),
  legalSave:      (slug, d)=> request(`/legal/${slug}/`, { method: 'PATCH', body: JSON.stringify(d) }),
}
