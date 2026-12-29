import { useEffect, useRef, useState } from 'react'

const makeBlock = (height, own = 0) => ({ height, count: 40 + ((height * 31) % 170) + own, own })

export default function BlockchainDemo() {
  const [blocks, setBlocks] = useState(() => [4, 3, 2, 1, 0].map((offset) => makeBlock(1048210 - offset)))
  const [transfers, setTransfers] = useState([])
  const pending = useRef(0)

  useEffect(() => {
    const timer = setInterval(() => {
      const own = pending.current
      pending.current = 0
      setBlocks((list) => [...list.slice(-4), makeBlock(list.at(-1).height + 1, own)])
      if (own) setTransfers((list) => list.map((item) => ({ ...item, done: true })))
    }, 2600)
    return () => clearInterval(timer)
  }, [])

  const send = () => {
    pending.current += 1
    setTransfers((list) => [{ id: Date.now(), done: false }, ...list].slice(0, 3))
  }

  return (
    <div className="window">
      <p className="window-title">Your Chain explorer</p>
      <div className="blocks">
        {blocks.map(({ height, count, own }) => (
          <div key={height} className={own ? 'block is-own' : 'block'}>
            <b>#{height.toLocaleString('en-US')}</b>
            <span>{count} transactions</span>
          </div>
        ))}
      </div>
      <button className="wide" type="button" onClick={send}>Send a test transaction</button>
      <ul className="transfers" aria-live="polite">
        {transfers.length === 0 && <li>Your transaction will appear here and join the next block.</li>}
        {transfers.map(({ id, done }) => (
          <li key={id}>
            <code>0x{id.toString(16).slice(-8)}</code>
            <b className={done ? 'tag is-done' : 'tag'}>{done ? 'Confirmed' : 'Waiting for block'}</b>
          </li>
        ))}
      </ul>
    </div>
  )
}
