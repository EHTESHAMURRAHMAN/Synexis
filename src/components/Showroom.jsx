import { useRef } from 'react'
import Icon from './Icons.jsx'
import BlockchainDemo from '../demos/BlockchainDemo.jsx'
import CardDemo from '../demos/CardDemo.jsx'
import CommerceDemo from '../demos/CommerceDemo.jsx'
import ExchangeDemo from '../demos/ExchangeDemo.jsx'
import KycDemo from '../demos/KycDemo.jsx'
import VaultDemo from '../demos/VaultDemo.jsx'
import WalletDemo from '../demos/WalletDemo.jsx'
import { offers } from '../data/offers.js'
import { panelNames, services } from '../data/services.js'
import '../styles/showroom.css'
import '../styles/demos.css'

const demos = {
  wallet: WalletDemo,
  exchange: ExchangeDemo,
  blockchain: BlockchainDemo,
  commerce: CommerceDemo,
  kyc: KycDemo,
  vault: VaultDemo,
  cards: CardDemo
}

export default function Showroom({ current, onSelect, onDiscuss }) {
  const tabs = useRef(null)
  const { pitch, fit, receive } = offers[current]
  const Demo = demos[current]

  const onKeyDown = (event) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!move) return
    event.preventDefault()
    const index = services.findIndex(({ id }) => id === current)
    const next = (index + move + services.length) % services.length
    onSelect(services[next].id)
    tabs.current.children[next].focus()
  }

  return (
    <section className="showroom" id="demos">
      <div className="wrap">
        <div className="section-head">
          <h2>Try the product before you talk to us</h2>
          <p>Seven separate services, each with an interactive demo. Use them the way your customers would, then buy only the one you need.</p>
        </div>
        <div className="showroom-tabs" role="tablist" aria-label="Product demos" ref={tabs} onKeyDown={onKeyDown}>
          {services.map(({ id }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={id === current}
              aria-controls="showroom-panel"
              tabIndex={id === current ? 0 : -1}
              onClick={() => onSelect(id)}
            >
              <Icon name={id} />
              <span>{panelNames[id]}</span>
            </button>
          ))}
        </div>
        <div className="showroom-panel" role="tabpanel" id="showroom-panel" aria-labelledby={`tab-${current}`}>
          <div className="showroom-demo" key={current}>
            <Demo />
            <p>Interactive demo with sample data</p>
          </div>
          <div className="showroom-copy" key={`${current}-copy`}>
            <h3>{pitch}</h3>
            <p>{fit}</p>
            <h4>What you receive</h4>
            <ul>
              {receive.map((item, index) => <li key={item} style={{ '--order': index }}>{item}</li>)}
            </ul>
            <a className="button button-light" href="#contact" onClick={() => onDiscuss(current)}>Get a quote</a>
          </div>
        </div>
      </div>
    </section>
  )
}
