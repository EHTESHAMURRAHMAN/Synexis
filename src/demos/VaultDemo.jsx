import { useState } from 'react'
import { useTimers } from './useTimers.js'

const people = ['Finance lead', 'Security officer', 'Managing director']

export default function VaultDemo() {
  const [approved, setApproved] = useState([])
  const [state, setState] = useState('open')
  const { after, clear } = useTimers()

  const approve = (person) => {
    const next = [...approved, person]
    setApproved(next)
    if (next.length === 2) {
      setState('signing')
      after(1700, () => setState('sent'))
    }
  }

  const reset = () => {
    clear()
    setApproved([])
    setState('open')
  }

  return (
    <div className="window">
      <p className="window-title">Transfer request</p>
      <p className="vault-amount">25,000 USDT</p>
      <dl className="lines">
        <div><dt>From</dt><dd>Main vault</dd></div>
        <div><dt>To</dt><dd>Hot wallet, on allowlist</dd></div>
        <div><dt>Rule</dt><dd>Over 10,000 needs two approvals</dd></div>
      </dl>
      <ul className="approvers">
        {people.map((person) => {
          const done = approved.includes(person)
          return (
            <li key={person} className={done ? 'is-done' : ''}>
              <span>{person}</span>
              <button type="button" disabled={done || state !== 'open'} onClick={() => approve(person)}>{done ? 'Approved' : 'Approve'}</button>
            </li>
          )
        })}
      </ul>
      <div className="vault-state" aria-live="polite">
        {state === 'open' && <p>{2 - approved.length} more {approved.length ? 'approval' : 'approvals'} needed before any key can sign.</p>}
        {state === 'signing' && <><p>Signing with split keys</p><span className="loading-bar" /></>}
        {state === 'sent' && <><p><b className="tag is-done">Sent</b></p><button className="plain" type="button" onClick={reset}>Start again</button></>}
      </div>
    </div>
  )
}
