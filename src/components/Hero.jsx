import Icon from './Icons.jsx'
import { panelNames, services } from '../data/services.js'
import '../styles/hero.css'

export default function Hero() {
  return (
    <section className="hero" id="top" data-stage="0">
      <div className="hero-copy">
        <h1>Blockchain and crypto technology for global businesses</h1>
        <p>We build wallets, exchanges, KYC, custody, payments and cards under your own brand. Buy exactly the service you need.</p>
        <div className="hero-actions">
          <a className="button button-solid" href="#contact">Get a quote</a>
          <a className="button button-line" href="#demos">Try the live demos</a>
        </div>
      </div>
      <nav className="hero-services" aria-label="Services">
        {services.map(({ id }) => (
          <a key={id} href={`#${id}`}>
            <Icon name={id} />
            <span>{panelNames[id]}</span>
          </a>
        ))}
      </nav>
    </section>
  )
}
