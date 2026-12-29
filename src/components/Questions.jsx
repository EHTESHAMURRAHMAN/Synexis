import { questions } from '../data/audiences.js'
import '../styles/questions.css'

export default function Questions() {
  return (
    <section className="questions" id="faq">
      <div className="wrap questions-grid">
        <div>
          <h2>Questions buyers ask first</h2>
          <p>Something else on your mind? Add it to your brief and we will answer it with the quote.</p>
          <a className="button button-solid" href="#contact">Ask us directly</a>
        </div>
        <div>
          {questions.map(([question, answer], index) => (
            <details key={question} name="faq" open={index === 0}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
