import { navLeft, navRight, site } from '../config.js'
import { panelNames, services } from '../data/services.js'
import { whatsappLink } from '../whatsapp.js'
import Logo from './Logo.jsx'
import '../styles/footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo tagline />
          <div className="footer-phone">
            <h2>Call or WhatsApp</h2>
            <a href={`tel:+${site.phoneDigits}`}>{site.phone}</a>
            <a className="button button-solid" href={whatsappLink()} target="_blank" rel="noreferrer">Message us on WhatsApp</a>
          </div>
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          <ul>
            {services.map(({ id }) => <li key={id}><a href={`#${id}`}>{panelNames[id]}</a></li>)}
          </ul>
        </nav>
        <nav aria-label="Site">
          <h2>Site</h2>
          <ul>
            {[...navLeft, ...navRight, { href: '#contact', label: 'Contact' }].map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}
          </ul>
        </nav>
      </div>
      <div className="wrap footer-end">
        <a href={`https://${site.domain}`}>{site.domain}</a>
        <span>© {new Date().getFullYear()} {site.name}</span>
      </div>
    </footer>
  )
}
