import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import '../styles/header.css'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#demos', label: 'Live demos' },
  { href: '#why', label: 'Why us' },
  { href: '#faq', label: 'FAQ' }
]

export default function Header({ mode, onToggleMode }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header className={`header ${scrolled || open ? 'is-scrolled' : ''}`}>
      <div className="header-row">
        <a className="header-logo" href="#top" onClick={close} aria-label="Synexis Labs, back to top">
          <Logo light={mode === 'dark'} />
        </a>
        <nav id="main-menu" className={`header-nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {links.map(({ href, label }) => (
            <a key={href} href={href} onClick={close}>{label}</a>
          ))}
          <a className="header-quote" href="#contact" onClick={close}>Get a quote</a>
        </nav>
        <ThemeToggle mode={mode} onToggle={onToggleMode} />
        <button className="header-toggle" type="button" aria-expanded={open} aria-controls="main-menu" onClick={() => setOpen(!open)}>
          <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
          <i /><i />
        </button>
      </div>
    </header>
  )
}
