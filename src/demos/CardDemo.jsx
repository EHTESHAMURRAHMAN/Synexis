import { useRef, useState } from 'react'
import { markPaths, markPixels } from '../data/logoPaths.js'

const finishes = [
  { id: 'black', label: 'Matte black' },
  { id: 'gold', label: 'Brushed gold' },
  { id: 'steel', label: 'Steel' },
  { id: 'blue', label: 'Electric blue' }
]

export default function CardDemo() {
  const [finish, setFinish] = useState('black')
  const [name, setName] = useState('Your Name')
  const [tapped, setTapped] = useState(0)
  const card = useRef(null)

  const tilt = (event) => {
    const box = event.currentTarget.getBoundingClientRect()
    card.current.style.setProperty('--rx', `${(0.5 - (event.clientY - box.top) / box.height) * 26}deg`)
    card.current.style.setProperty('--ry', `${((event.clientX - box.left) / box.width - 0.5) * 34}deg`)
    card.current.style.setProperty('--shine', `${((event.clientX - box.left) / box.width) * 100}%`)
  }

  const settle = () => ['--rx', '--ry', '--shine'].forEach((key) => card.current.style.removeProperty(key))

  return (
    <div className="card-demo">
      <div className="card-stage" onPointerMove={tilt} onPointerLeave={settle}>
        {tapped > 0 && <span key={tapped} className="tap-waves"><i /><i /><i /></span>}
        <div ref={card} className={`metal is-${finish}`}>
          <svg className="metal-mark" viewBox="50 40 800 860" aria-hidden="true">
            {Object.values(markPaths).map((d) => <path key={d} d={d} />)}
            {markPixels.map(([x, y, w, h]) => <rect key={`${x}${y}`} x={x} y={y} width={w} height={h} />)}
          </svg>
          <svg className="metal-waves" viewBox="0 0 30 30" fill="none" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M8 11c2 3 2 6 0 9M14 8c3.5 5 3.5 10 0 15M20 5c5 7 5 14 0 21" /></svg>
          <span className="metal-chip" />
          <span className="metal-number">•••• •••• •••• 4821</span>
          <span className="metal-name">{name || 'Your Name'}</span>
        </div>
      </div>
      <div className="card-controls">
        <div className="swatches" role="group" aria-label="Card finish">
          {finishes.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={finish === id} onClick={() => setFinish(id)}><i className={`is-${id}`} />{label}</button>
          ))}
        </div>
        <div className="card-row">
          <label htmlFor="card-name">Name on card</label>
          <input id="card-name" value={name} maxLength={22} autoComplete="off" onChange={(event) => setName(event.target.value)} />
          <button className="wide" type="button" onClick={() => setTapped((value) => value + 1)}>Tap card</button>
        </div>
      </div>
    </div>
  )
}
