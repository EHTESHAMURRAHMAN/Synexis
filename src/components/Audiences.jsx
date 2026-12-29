import Icon from './Icons.jsx'
import { audiences } from '../data/audiences.js'
import { panelNames } from '../data/services.js'
import '../styles/audiences.css'

export default function Audiences({ onSelect }) {
  return (
    <section className="audiences" id="who">
      <div className="wrap">
        <h2>Start with the problem you want to solve</h2>
        <ul>
          {audiences.map(({ service, title, text }) => (
            <li key={service}>
              <a href="#demos" onClick={() => onSelect(service)}>
                <span className="audience-orb"><Icon name={service} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="audience-service">{panelNames[service]}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
