import { useEffect, useRef, useState } from 'react'
import Icon from '../components/Icons.jsx'
import { Mark } from '../components/Logo.jsx'
import { site } from '../config.js'
import { quickQuestions } from '../data/chatAnswers.js'
import { panelNames, services } from '../data/services.js'
import { whatsappLink } from '../whatsapp.js'
import { useChat } from './useChat.js'
import '../styles/chat.css'

const TEASER_KEY = 'synexis-chat-teaser'

function wasTeased() {
  try {
    return sessionStorage.getItem(TEASER_KEY) === 'seen'
  } catch {
    return false
  }
}

function rememberTeaser() {
  try {
    sessionStorage.setItem(TEASER_KEY, 'seen')
  } catch {
    return
  }
}

function Avatar() {
  return <span className="chat-avatar"><svg viewBox="50 40 800 860" aria-hidden="true"><Mark /></svg></span>
}

function Menu({ onAsk }) {
  return (
    <div className="chat-menu">
      {services.map(({ id }) => (
        <button key={id} type="button" onClick={() => onAsk(`Tell me about ${panelNames[id]}`)}>
          <Icon name={id} />
          <span>{panelNames[id]}</span>
        </button>
      ))}
    </div>
  )
}

export default function QuickChat({ onSelect }) {
  const [open, setOpen] = useState(false)
  const [teaser, setTeaser] = useState(false)
  const [draft, setDraft] = useState('')
  const { chat, typing, send, end, restart } = useChat()
  const log = useRef(null)
  const input = useRef(null)
  const launcher = useRef(null)
  const active = chat.status === 'open'
  const waiting = !chat.contact && Boolean(chat.pending)
  const last = chat.messages.length - 1
  const transcript = [`Website chat. Contact: ${chat.contact}`, ...chat.messages.map(({ from, text }) => `${from === 'visitor' ? 'Me' : 'Assistant'}: ${text}`)].join('\n')

  useEffect(() => {
    if (open && chat.messages.length > 1) log.current.scrollTo({ top: log.current.scrollHeight, behavior: 'smooth' })
  }, [open, chat, typing])

  useEffect(() => {
    if (open && window.matchMedia('(hover: hover)').matches) input.current?.focus()
  }, [open])

  useEffect(() => {
    if (open || wasTeased()) return undefined
    const timer = setTimeout(() => setTeaser(true), 9000)
    return () => clearTimeout(timer)
  }, [open])

  useEffect(() => {
    if (!teaser) return undefined
    const timer = setTimeout(() => {
      setTeaser(false)
      rememberTeaser()
    }, 8000)
    return () => clearTimeout(timer)
  }, [teaser])

  const hideTeaser = () => {
    setTeaser(false)
    rememberTeaser()
  }

  const show = () => {
    hideTeaser()
    setOpen(true)
  }

  const close = () => {
    setOpen(false)
    launcher.current.focus()
  }

  const submit = (event) => {
    event.preventDefault()
    if (typing || !draft.trim()) return
    send(draft)
    setDraft('')
  }

  const openDemo = (service) => {
    onSelect(service)
    setOpen(false)
  }

  return (
    <div className={`chat ${open ? 'is-open' : ''}`} onKeyDown={(event) => event.key === 'Escape' && open && close()}>
      {open && (
        <section className="chat-panel" id="quick-chat" role="dialog" aria-label="Quick chat">
          <header className="chat-head">
            <Avatar />
            <div>
              <h2>Synexis Labs</h2>
              <p>Automated assistant</p>
            </div>
            <a href={`tel:+${site.phoneDigits}`} aria-label={`Call ${site.phone}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg>
            </a>
            <button type="button" onClick={close} aria-label="Close chat">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </header>

          <div className="chat-log" ref={log} data-lenis-prevent role="log" aria-live="polite" tabIndex={0} aria-label="Conversation">
            {chat.messages.map(({ from, text, service, suggestions, menu }, index) => (
              <div key={index} className={`turn is-${from}`}>
                {from === 'assistant' && <Avatar />}
                <div className="turn-body">
                  <p className="bubble">{text}</p>
                  {service && (
                    <a className="chat-demo" href="#demos" onClick={() => openDemo(service)}>
                      <Icon name={service} />
                      <span><b>Try the demo</b>{panelNames[service]}</span>
                    </a>
                  )}
                  {index === last && active && !typing && menu && <Menu onAsk={send} />}
                  {index === last && active && !typing && (suggestions || menu) && (
                    <div className="chat-chips">
                      {(suggestions || quickQuestions.slice(1)).map((question) => (
                        <button key={question} type="button" onClick={() => send(question)}>{question}</button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="turn is-assistant">
                <Avatar />
                <p className="bubble is-typing" aria-label="Assistant is typing"><i /><i /><i /></p>
              </div>
            )}
            {!active && (
              <div className="chat-finish">
                <h3>Send this chat to our team</h3>
                <p>WhatsApp opens with your chat already written. Press send there and we will reply to you.</p>
                <a className="button button-solid" href={whatsappLink(transcript)} target="_blank" rel="noreferrer">Send on WhatsApp</a>
                <button type="button" onClick={restart}>Start a new chat</button>
              </div>
            )}
          </div>

          {active && (
            <div className="chat-foot">
              <form onSubmit={submit}>
                <label className="visually-hidden" htmlFor="chat-input">{waiting ? 'Your phone number or email' : 'Your question'}</label>
                <input
                  id="chat-input"
                  ref={input}
                  value={draft}
                  maxLength={600}
                  autoComplete="off"
                  placeholder={waiting ? 'Phone number or email' : 'Ask a question'}
                  onChange={(event) => setDraft(event.target.value)}
                />
                <button type="submit" aria-label="Send message" disabled={!draft.trim() || typing}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20V5M5.5 11.5L12 5l6.5 6.5" /></svg>
                </button>
              </form>
              <div className="chat-end">
                <p>This chat stays on your device until you send it.</p>
                {chat.contact && <button type="button" onClick={end} disabled={typing}>End chat</button>}
              </div>
            </div>
          )}
        </section>
      )}

      {teaser && !open && (
        <div className="chat-teaser">
          <button type="button" onClick={show}>Have a question about price or timeline? Ask here.</button>
          <button type="button" className="chat-teaser-close" onClick={hideTeaser} aria-label="Dismiss">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" /></svg>
          </button>
        </div>
      )}

      <button ref={launcher} className="chat-launcher" type="button" aria-expanded={open} aria-controls="quick-chat" aria-label={open ? 'Close quick chat' : 'Open quick chat'} onClick={() => (open ? close() : show())}>
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M7 11l7 7 7-7" /> : <path d="M4 5h20v14H13l-6 5v-5H4zM10 12h.01M14 12h.01M18 12h.01" />}
        </svg>
      </button>
    </div>
  )
}
