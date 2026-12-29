import { useState } from 'react'
import { useTimers } from './useTimers.js'

const start = [
  { code: 'BTC', name: 'Bitcoin', amount: 0.0842, rate: 60000, color: '#ff9f0a' },
  { code: 'ETH', name: 'Ethereum', amount: 1.25, rate: 3000, color: '#5a78ff' },
  { code: 'USDT', name: 'Tether', amount: 1480, rate: 1, color: '#12b886' }
]

const money = (value) => value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })

export default function WalletDemo() {
  const [assets, setAssets] = useState(start)
  const [view, setView] = useState('home')
  const [amount, setAmount] = useState(100)
  const { after } = useTimers()
  const total = assets.reduce((sum, asset) => sum + asset.amount * asset.rate, 0)
  const available = assets[2].amount

  const send = () => {
    setView('sending')
    after(1500, () => {
      setAssets((list) => list.map((asset) => (asset.code === 'USDT' ? { ...asset, amount: asset.amount - amount } : asset)))
      setView('sent')
    })
  }

  return (
    <div className="phone">
      <div className="phone-screen">
        {view === 'home' && (
          <div className="phone-view">
            <p className="phone-brand">Your Wallet</p>
            <p className="phone-label">Total balance</p>
            <p className="phone-total">{money(total)}</p>
            <div className="phone-actions">
              <button type="button" onClick={() => setView('send')}>Send</button>
              <button type="button" onClick={() => setView('receive')}>Receive</button>
            </div>
            <ul className="assets">
              {assets.map(({ code, name, amount: held, rate, color }) => (
                <li key={code}>
                  <i style={{ background: color }}>{code[0]}</i>
                  <span><b>{name}</b><small>{held.toLocaleString('en-US')} {code}</small></span>
                  <b>{money(held * rate)}</b>
                </li>
              ))}
            </ul>
          </div>
        )}
        {view === 'send' && (
          <div className="phone-view">
            <p className="phone-brand">Send USDT</p>
            <p className="phone-label">Amount</p>
            <p className="phone-total">{amount} USDT</p>
            <div className="phone-chips">
              {[50, 100, 250].map((value) => (
                <button key={value} type="button" aria-pressed={amount === value} onClick={() => setAmount(value)}>{value}</button>
              ))}
            </div>
            <dl className="lines">
              <div><dt>To</dt><dd>0x71C7…976F</dd></div>
              <div><dt>Network</dt><dd>BNB Chain</dd></div>
              <div><dt>Network fee</dt><dd>$0.12</dd></div>
            </dl>
            <button className="wide" type="button" disabled={available < amount} onClick={send}>
              {available < amount ? 'Balance too low' : 'Confirm and send'}
            </button>
            <button className="plain" type="button" onClick={() => setView('home')}>Back</button>
          </div>
        )}
        {view === 'receive' && (
          <div className="phone-view is-centered">
            <p className="phone-brand">Receive</p>
            <Pattern seed={7} />
            <p className="phone-label">0x3A9f…B21c</p>
            <button className="plain" type="button" onClick={() => setView('home')}>Back</button>
          </div>
        )}
        {(view === 'sending' || view === 'sent') && (
          <div className="phone-view is-centered">
            <span className={`status-ring ${view === 'sent' ? 'is-done' : ''}`} />
            <p className="phone-total">{amount} USDT</p>
            <p className="phone-label">{view === 'sent' ? 'Sent and confirmed' : 'Signing on this device'}</p>
            {view === 'sent' && <button className="wide" type="button" onClick={() => setView('home')}>Done</button>}
          </div>
        )}
      </div>
    </div>
  )
}

export function Pattern({ seed }) {
  const size = 21
  const finder = (x, y) => [[0, 0], [14, 0], [0, 14]].some(([a, b]) => x >= a && x < a + 7 && y >= b && y < b + 7)
  const cells = []
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++)
      if (!finder(x, y) && (x * 7 + y * 13 + x * y * seed) % 5 < 2) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />)
  return (
    <svg className="pattern" viewBox="-1 -1 23 23" aria-hidden="true">
      {cells}
      {[[0, 0], [14, 0], [0, 14]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <path fillRule="evenodd" d={`M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5z`} />
          <rect x={x + 2} y={y + 2} width="3" height="3" />
        </g>
      ))}
    </svg>
  )
}
