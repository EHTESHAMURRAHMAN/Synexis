import { useEffect, useRef, useState } from 'react'
import { answerQuestion, hasQuestion, isGoodbye, isGreeting, readContact } from './assistant.js'

const KEY = 'synexis-chat-3'

const greeting = { from: 'assistant', text: 'Hello! I can answer questions about our services, pricing and delivery. What are you looking for?', menu: true }

const fresh = () => ({ contact: '', pending: '', messages: [greeting], status: 'open' })

function restore() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY))
    if (['open', 'ended'].includes(saved?.status) && Array.isArray(saved.messages)) return saved
  } catch {
    return fresh()
  }
  return fresh()
}

function respond(chat, text) {
  if (chat.contact) return { reply: answerQuestion(text, chat.contact) }
  const { contact, rest } = readContact(text)
  if (contact) {
    const question = hasQuestion(rest) ? rest : chat.pending
    if (!question || isGreeting(question)) return { contact, pending: '', reply: { text: 'Thank you. What would you like to know?', menu: true } }
    const answer = answerQuestion(question, contact)
    return { contact, pending: '', reply: { ...answer, text: `Thank you.\n\n${answer.text}` } }
  }
  if (isGreeting(text)) return { reply: { text: 'Hello! Please share your phone number or email, then ask me anything about our services.' } }
  if (chat.pending && !hasQuestion(text)) return { reply: { text: 'That does not look complete. Please enter a phone number with country code, or an email address.' } }
  return { pending: text, reply: { text: 'I can help with that. First, please share your phone number or email so our team can follow up with you.' } }
}

export function useChat() {
  const [chat, setChat] = useState(restore)
  const [typing, setTyping] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify(chat))
    } catch {
      return
    }
  }, [chat])

  const send = (value) => {
    const text = value.trim().slice(0, 600)
    if (!text || typing || chat.status !== 'open') return
    const asked = { ...chat, messages: [...chat.messages, { from: 'visitor', text }] }
    setChat(asked)
    setTyping(true)
    timer.current = setTimeout(() => {
      setTyping(false)
      if (chat.contact && isGoodbye(text)) {
        setChat({ ...asked, status: 'ended', messages: [...asked.messages, { from: 'assistant', text: 'Thank you for your time.' }] })
        return
      }
      const { reply, ...changes } = respond(chat, text)
      setChat({ ...asked, ...changes, messages: [...asked.messages, { from: 'assistant', ...reply }] })
    }, 650)
  }

  return { chat, typing, send, end: () => setChat({ ...chat, status: 'ended' }), restart: () => setChat(fresh()) }
}
