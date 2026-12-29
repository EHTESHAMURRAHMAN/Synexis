import { chatAnswers, goodbyeWords } from '../data/chatAnswers.js'

const emailPattern = /[^\s@<>,;]+@[^\s@<>,;]+\.[a-z]{2,}/i
const phonePattern = /\+?\d[\d\s().-]{5,18}\d/

const normalize = (text) => ` ${text.toLowerCase().replace(/['’]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `

const includes = (text, word) => text.includes(` ${word} `)

export function readContact(text) {
  const email = text.match(emailPattern)?.[0].replace(/\.$/, '')
  if (email) return { contact: email, rest: text.replace(email, ' ').trim() }
  const phone = text.match(phonePattern)?.[0].trim()
  const digits = phone?.replace(/\D/g, '').length ?? 0
  if (digits >= 7 && digits <= 15) return { contact: phone, rest: text.replace(phone, ' ').trim() }
  return { contact: '', rest: text }
}

export const hasQuestion = (text) =>
  normalize(text).trim().split(' ').filter((word) => !['my', 'number', 'email', 'mail', 'phone', 'is', 'mera', 'hai', 'it', 'its', 'this', 'and', 'or', 'here', ''].includes(word)).length > 1

export function isGoodbye(text) {
  const value = normalize(text)
  return goodbyeWords.some((word) => includes(value, word)) && findAnswers(text).length === 0
}

function findAnswers(text) {
  const value = normalize(text)
  const ranked = chatAnswers
    .map((entry) => ({
      ...entry,
      score: entry.words.reduce((sum, word) => sum + (includes(value, word) ? word.split(' ').length ** 2 : 0), 0)
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
  const useful = ranked.length > 1 ? ranked.filter(({ id }) => id !== 'hello') : ranked
  const topic = useful.find(({ service }) => !service)
  const services = useful.filter(({ service }) => service)
  if (services.length > 1) return topic && topic.score >= services[0].score ? [services[0], topic] : services.slice(0, 2)
  if (services.length && topic) return [services[0], topic]
  return useful.slice(0, 1)
}

export const isGreeting = (text) => findAnswers(text)[0]?.id === 'hello'

const followUps = {
  price: 'How much does it cost?',
  time: 'How long will it take?',
  code: 'Do I get the source code?',
  brand: 'Will it carry my brand?',
  support: 'What support do I get after launch?',
  hosting: 'Where will it be hosted?'
}

export function answerQuestion(text, contact) {
  const found = findAnswers(text)
  const covered = found.map(({ id }) => id)
  const suggestions = Object.entries(followUps).filter(([id]) => !covered.includes(id)).slice(0, 3).map(([, question]) => question)
  if (!found.length) {
    return {
      text: `I do not have a confirmed answer to that, so our team should answer it. Send this chat to them on WhatsApp and they can reply to you on ${contact}, or call +91 99846 09999.`,
      suggestions
    }
  }
  return {
    text: found.map(({ answer }) => answer).join('\n\n'),
    service: found.find(({ service }) => service)?.id,
    suggestions
  }
}
