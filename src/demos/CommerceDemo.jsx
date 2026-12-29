import { useState } from 'react'
import { Pattern } from './WalletDemo.jsx'
import { useTimers } from './useTimers.js'

const coins = [
  { code: 'USDT', rate: 1, digits: 2 },
  { code: 'BTC', rate: 60000, digits: 6 },
  { code: 'ETH', rate: 3000, digits: 5 }
]
const PRICE = 129

export default function CommerceDemo() {
  const [coin, setCoin] = useState(coins[0])
  const [state, setState] = useState('open')
  const { after, clear } = useTimers()

  const pay = () => {
    setState('seen')
    after(1600, () => setState('paid'))
  }

  const reset = () => {
    clear()
    setState('open')
  }

  return (
    <div className="window checkout">
      <div className="checkout-item">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="58" fill="#d6efff" />
          <path d="M28 70V60a32 32 0 0 1 64 0v10" fill="none" stroke="#050f6e" strokeWidth="8" strokeLinecap="round" />
          <rect x="20" y="62" width="20" height="34" rx="9" fill="#0a55f5" />
          <rect x="80" y="62" width="20" height="34" rx="9" fill="#0a55f5" />
        </svg>
        <div>
          <b>Studio headphones</b>
          <span>Your Store</span>
        </div>
        <strong>${PRICE}.00</strong>
      </div>
      <div className="phone-chips">
        {coins.map((item) => (
          <button key={item.code} type="button" aria-pressed={coin.code === item.code} disabled={state !== 'open'} onClick={() => setCoin(item)}>{item.code}</button>
        ))}
      </div>
      <div className="checkout-pay">
        {state === 'paid' ? <span className="status-ring is-done" /> : <Pattern seed={coin.code.charCodeAt(0)} />}
        <div aria-live="polite">
          <p className="phone-label">{{ open: 'Amount to pay', seen: 'Payment found, confirming', paid: 'Payment confirmed' }[state]}</p>
          <p className="checkout-amount">{(PRICE / coin.rate).toFixed(coin.digits)} {coin.code}</p>
          {state === 'open' && <button className="wide" type="button" onClick={pay}>Pay from wallet</button>}
          {state === 'seen' && <span className="loading-bar" />}
          {state === 'paid' && <button className="wide" type="button" onClick={reset}>Start again</button>}
        </div>
      </div>
    </div>
  )
}
