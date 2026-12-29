import { useEffect, useRef } from 'react'
import Icon from './Icons.jsx'
import { phases, principles } from '../data/process.js'
import '../styles/process.css'

export default function Process() {
  const track = useRef(null)

  useEffect(() => {
    const update = () => {
      const box = track.current.getBoundingClientRect()
      const start = window.innerHeight * 0.85
      const distance = box.height + window.innerHeight * 0.4
      const value = Math.min(1, Math.max(0, (start - box.top) / distance))
      track.current.style.setProperty('--progress', value.toFixed(3))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <section className="process" id="process">
      <div className="wrap">
        <ul className="principles">
          {principles.map(({ icon, title, text }) => (
            <li key={title}>
              <Icon name={icon} />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <h2>From first call to live product</h2>
        <ol className="phases" ref={track}>
          {phases.map(({ title, text }, index) => (
            <li key={title} style={{ '--index': index }}>
              <i aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
