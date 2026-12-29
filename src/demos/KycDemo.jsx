import { useCallback, useEffect, useState } from 'react'
import { useTimers } from './useTimers.js'

const checks = [
  ['Document', 'Photo, text and security features read'],
  ['Face', 'Live person matched to the document'],
  ['Screening', 'Name checked against watchlists']
]

export default function KycDemo() {
  const [step, setStep] = useState(0)
  const { after, clear } = useTimers()

  const run = useCallback(() => {
    clear()
    setStep(0)
    ;[1, 2, 3].forEach((value) => after(value * 1700, () => setStep(value)))
  }, [after, clear])

  useEffect(() => {
    run()
  }, [run])

  return (
    <div className="window kyc">
      <div className={`kyc-view ${step === 1 ? 'is-face' : ''} ${step === 3 ? 'is-done' : ''}`}>
        <svg viewBox="0 0 260 180" aria-hidden="true">
          {step === 1 ? (
            <g fill="none" stroke="#8ff0ff" strokeWidth="2">
              <ellipse cx="130" cy="88" rx="50" ry="66" stroke="#fff" strokeWidth="3" strokeDasharray="8 6" />
              <path d="M92 70l24-8 14 12 14-12 24 8M116 62l14-40 14 40M100 108l30-34 30 34M100 108l14 20h32l14-20M92 70l8 38M168 70l-8 38M114 128l16-54 16 54" />
              <g fill="#fff" stroke="none">
                {[[92, 70], [116, 62], [130, 74], [144, 62], [168, 70], [100, 108], [160, 108], [114, 128], [146, 128], [130, 22]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="4" />)}
              </g>
            </g>
          ) : (
            <g>
              <rect x="14" y="18" width="232" height="144" rx="14" fill="#fff" />
              <rect x="30" y="38" width="72" height="90" rx="8" fill="#bfe4ff" />
              <circle cx="66" cy="72" r="16" fill="#0a55f5" />
              <path d="M38 128c0-40 56-40 56 0z" fill="#0a55f5" />
              <g fill="#050f6e"><rect x="118" y="42" width="106" height="12" rx="6" /><rect x="118" y="68" width="80" height="8" rx="4" opacity=".5" /><rect x="118" y="88" width="96" height="8" rx="4" opacity=".5" /><rect x="118" y="108" width="62" height="8" rx="4" opacity=".5" /></g>
              <rect x="30" y="140" width="196" height="7" rx="3" fill="#8fc9ff" />
            </g>
          )}
        </svg>
        {step < 3 ? <i className="kyc-scan" /> : <span className="status-ring is-done" />}
      </div>
      <ol className="checks" aria-live="polite">
        {checks.map(([title, text], index) => (
          <li key={title} className={step > index ? 'is-done' : step === index ? 'is-active' : ''}>
            <i />
            <span><b>{title}</b><small>{text}</small></span>
          </li>
        ))}
      </ol>
      <button className="wide" type="button" onClick={run} disabled={step < 3}>{step < 3 ? 'Checking sample customer' : 'Approved. Run again'}</button>
    </div>
  )
}
