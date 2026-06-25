import { openWhatsApp } from '../../utils/whatsapp'

export default function WhatsAppFAB() {
  return (
    <div
      onClick={openWhatsApp}
      title="WhatsApp Inquiry"
      style={{
        position: 'fixed', bottom: 28, right: 28, zIndex: 900,
        width: 58, height: 58, background: '#25D366', borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: '0 8px 32px rgba(37,211,102,0.35), 0 2px 8px rgba(0,0,0,0.4)',
        animation: 'waFloat 3.5s ease-in-out infinite',
      }}
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="M20.52 3.48A11.96 11.96 0 0 0 12 0C5.38 0 0 5.38 0 12c0 2.12.55 4.19 1.6 6.02L0 24l6.14-1.61A11.94 11.94 0 0 0 12 24c6.62 0 12-5.38 12-12 0-3.2-1.25-6.22-3.48-8.52zM12 22a9.95 9.95 0 0 1-5.07-1.38l-.36-.22-3.76.99 1-3.65-.24-.38A9.96 9.96 0 0 1 2 12C2 6.48 6.48 2 12 2s10 4.48 10 10-4.48 10-10 10zm5.44-7.52c-.3-.15-1.77-.87-2.04-.97-.28-.1-.47-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.89-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.68-1.64-.93-2.24-.24-.58-.5-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" fill="white" />
      </svg>
    </div>
  )
}
