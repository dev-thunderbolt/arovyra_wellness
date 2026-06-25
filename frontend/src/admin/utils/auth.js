export const auth = {
  setToken: (t) => localStorage.setItem('admin_token', t),
  getToken: ()  => localStorage.getItem('admin_token'),
  clear:    ()  => { localStorage.removeItem('admin_token'); localStorage.removeItem('admin_user') },
  setUser:  (u) => localStorage.setItem('admin_user', JSON.stringify(u)),
  getUser:  ()  => { try { return JSON.parse(localStorage.getItem('admin_user')) } catch { return null } },
  isLoggedIn: () => !!localStorage.getItem('admin_token'),
}
