import { comparison } from '../data/audiences.js'
import '../styles/comparison.css'

export default function Comparison() {
  return (
    <section className="comparison" id="why">
      <div className="wrap">
        <div className="section-head">
          <h2>Skip the hardest part of building in crypto</h2>
          <p>You know your market. We bring the technology, so your first year goes into customers instead of infrastructure.</p>
        </div>
        <div className="versus" role="table" aria-label="Building alone compared with buying from Synexis Labs">
          <div className="versus-row versus-top" role="row">
            <span role="columnheader" className="visually-hidden">Topic</span>
            <b role="columnheader">Building it alone</b>
            <b role="columnheader">With Synexis Labs</b>
          </div>
          {comparison.map(([topic, alone, together]) => (
            <div className="versus-row" role="row" key={topic}>
              <h3 role="rowheader">{topic}</h3>
              <p role="cell" data-label="Building it alone">{alone}</p>
              <p role="cell" data-label="With Synexis Labs">{together}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
