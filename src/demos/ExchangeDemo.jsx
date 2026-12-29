import { useEffect, useState } from 'react'

const COUNT = 26

function seedCandles() {
  const list = []
  let price = 60000
  for (let i = 0; i < COUNT; i++) {
    const open = price
    const close = open + Math.sin(i * 0.9) * 130 + Math.cos(i * 2.3) * 95 + 24
    list.push({ open, close, high: Math.max(open, close) + 60 + (i % 4) * 22, low: Math.min(open, close) - 55 - (i % 3) * 26 })
    price = close
  }
  return list
}

const depth = (tick, row) => 0.12 + ((tick * 37 + row * 53) % 90) / 100

const format = (value) => value.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

export default function ExchangeDemo() {
  const [candles, setCandles] = useState(seedCandles)
  const [tick, setTick] = useState(1)
  const [trades, setTrades] = useState([])
  const last = candles.at(-1)
  const price = last.close
  const rising = last.close >= last.open

  useEffect(() => {
    let step = 1
    const timer = setInterval(() => {
      step += 1
      setTick(step)
      setCandles((list) => {
        const current = list.at(-1)
        const close = current.close + (Math.random() - 0.48) * 70
        if (step % 9 === 0) return [...list.slice(1), { open: close, close, high: close + 12, low: close - 12 }]
        return [...list.slice(0, -1), { ...current, close, high: Math.max(current.high, close), low: Math.min(current.low, close) }]
      })
    }, 700)
    return () => clearInterval(timer)
  }, [])

  const high = Math.max(...candles.map((candle) => candle.high))
  const low = Math.min(...candles.map((candle) => candle.low))
  const y = (value) => 8 + ((high - value) / (high - low)) * 204
  const trade = (side) => setTrades((list) => [{ id: Date.now(), side, price }, ...list].slice(0, 2))

  return (
    <div className="terminal">
      <div className="terminal-top">
        <b>BTC / USDT</b>
        <strong className={rising ? 'up' : 'down'}>{format(price)}</strong>
      </div>
      <div className="terminal-main">
        <svg viewBox="0 0 416 220" preserveAspectRatio="none" aria-hidden="true">
          {[44, 98, 152, 206].map((line) => <path key={line} d={`M0 ${line}H416`} stroke="#17338c" />)}
          {candles.map((candle, index) => {
            const x = index * 16 + 3
            const color = candle.close >= candle.open ? '#1fdb98' : '#ff5a72'
            return (
              <g key={index} fill={color} stroke={color}>
                <path d={`M${x + 5} ${y(candle.high)}V${y(candle.low)}`} />
                <rect x={x} y={Math.min(y(candle.open), y(candle.close))} width="10" height={Math.max(2, Math.abs(y(candle.open) - y(candle.close)))} />
              </g>
            )
          })}
          <path d={`M0 ${y(price)}H416`} stroke="#8fe9ff" strokeDasharray="4 5" />
        </svg>
        <div className="book" aria-label="Order book">
          {[4, 3, 2, 1].map((row) => (
            <p key={row} className="down"><i style={{ width: `${depth(tick, row) * 100}%` }} />{format(price + row * 4.5)}</p>
          ))}
          <p className="book-price">{format(price)}</p>
          {[1, 2, 3, 4].map((row) => (
            <p key={row} className="up"><i style={{ width: `${depth(tick + 5, row) * 100}%` }} />{format(price - row * 4.5)}</p>
          ))}
        </div>
      </div>
      <div className="terminal-actions">
        <button type="button" className="buy" onClick={() => trade('Bought')}>Buy 0.01 BTC</button>
        <button type="button" className="sell" onClick={() => trade('Sold')}>Sell 0.01 BTC</button>
      </div>
      <div className="fills" aria-live="polite">
        {trades.length === 0 && <p>Place an order to see it fill.</p>}
        {trades.map(({ id, side, price: filled }) => (
          <p key={id}><b className={side === 'Bought' ? 'up' : 'down'}>{side}</b> 0.01 BTC at {format(filled)}</p>
        ))}
      </div>
    </div>
  )
}
