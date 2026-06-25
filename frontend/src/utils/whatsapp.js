import { siteConfig } from '../data/siteConfig'

export function openWhatsApp(customMessage) {
  const msg = encodeURIComponent(customMessage || siteConfig.whatsappMessage)
  window.open(`https://wa.me/${siteConfig.phoneRaw}?text=${msg}`, '_blank')
}
