import { useState } from 'react'
import { whatsappLink } from '../whatsapp.js'
import { panelNames, services } from '../data/services.js'
import '../styles/contact.css'

const empty = { name: '', email: '', company: '', message: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Enter your name.'
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = 'Enter an email address like name@company.com.'
  if (values.message.trim().length < 10) errors.message = 'Tell us a little about the project, at least 10 characters.'
  return errors
}

function toBrief(values, names) {
  return [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    values.company ? `Company: ${values.company}` : null,
    names.length ? `Services: ${names.join(', ')}` : null,
    '',
    values.message
  ].filter((line) => typeof line === 'string').join('\n')
}

export default function Contact({ selected, onChange }) {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [brief, setBrief] = useState('')

  const update = ({ target }) => {
    setValues((current) => ({ ...current, [target.name]: target.value }))
    setErrors((current) => ({ ...current, [target.name]: undefined }))
  }

  const toggle = (id) => onChange((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]))

  const submit = (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(`contact-${first}`).focus()
      return
    }
    setBrief(toBrief(values, selected.map((id) => panelNames[id])))
    setStatus('ready')
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(brief)
      setStatus('copied')
    } catch {
      setStatus('ready')
    }
  }

  const field = (name, label, props = {}) => {
    const Tag = props.rows ? 'textarea' : 'input'
    const error = errors[name]
    return (
      <div className={`field ${error ? 'has-error' : ''}`}>
        <label htmlFor={`contact-${name}`}>{label}</label>
        <Tag
          id={`contact-${name}`}
          name={name}
          value={values[name]}
          onChange={update}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `contact-${name}-error` : undefined}
          {...props}
        />
        {error && <p id={`contact-${name}-error`}>{error}</p>}
      </div>
    )
  }

  const messages = {
    ready: 'Your brief is ready. Send it to us on WhatsApp, and we will reply with a quote.',
    copied: 'Copied. You can paste the brief into any message.'
  }

  return (
    <section className="contact" id="contact" data-stage="8">
      <form className="contact-form" onSubmit={submit} noValidate>
        <h2>Tell us what you want to build</h2>
        <fieldset>
          <legend>Services you need</legend>
          <div className="chips">
            {services.map(({ id }) => (
              <label key={id}>
                <input type="checkbox" checked={selected.includes(id)} onChange={() => toggle(id)} />
                <span>{panelNames[id]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="field-row">
          {field('name', 'Name', { autoComplete: 'name' })}
          {field('email', 'Work email', { type: 'email', autoComplete: 'email' })}
        </div>
        {field('company', 'Company (optional)', { autoComplete: 'organization' })}
        {field('message', 'Project details', { rows: 4 })}
        <button className="button button-solid" type="submit">Prepare project brief</button>
        <div aria-live="polite">
          {messages[status] && <p className="contact-status">{messages[status]}</p>}
        </div>
        {status !== 'idle' && (
          <div className="contact-brief">
            <pre>{brief}</pre>
            <button className="button button-ghost" type="button" onClick={copy}>Copy brief</button>
            <a className="button button-solid" href={whatsappLink(brief)} target="_blank" rel="noreferrer">Send on WhatsApp</a>
          </div>
        )}
      </form>
    </section>
  )
}
