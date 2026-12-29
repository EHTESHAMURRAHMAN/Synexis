import { site } from './config.js'

export const whatsappLink = (text = '') =>
  `https://wa.me/${site.phoneDigits}${text ? `?text=${encodeURIComponent(text.length > 1500 ? `${text.slice(0, 1497)}...` : text)}` : ''}`
