import { useEffect, useState } from 'react'
import { panelNames, services } from '../data/services.js'
import '../styles/services.css'

export default function Services({ onDiscuss, onSelect }) {
  const [current, setCurrent] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setCurrent(entry.target.id)
        else setCurrent((id) => (id === entry.target.id ? '' : id))
      }),
      { rootMargin: '-50% 0px -50% 0px' }
    )
    services.forEach(({ id }) => observer.observe(document.getElementById(id)))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="services" id="services" aria-label="Services">
      {services.map(({ id, name, summary, points }, index) => (
        <article key={id} id={id} className={`chapter ${current === id ? 'is-current' : ''}`} data-stage={index + 1}>
          <div className="chapter-copy">
            <h2>{name}</h2>
            <p className="chapter-summary">{summary}</p>
            <dl>
              {points.map(([term, detail]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
            <div className="chapter-actions">
              <a className="button button-light" href="#demos" onClick={() => onSelect(id)}>Try the demo</a>
              <a className="button button-line" href="#contact" onClick={() => onDiscuss(id)}>Get a quote</a>
            </div>
          </div>
        </article>
      ))}
      <nav className={`rail ${current ? 'is-visible' : ''}`} aria-label="Jump to a service">
        {services.map(({ id }) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined}>
            <span>{panelNames[id]}</span>
          </a>
        ))}
      </nav>
    </section>
  )
}
