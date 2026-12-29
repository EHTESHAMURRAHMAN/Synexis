import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

const KEY = 'synexis-mode'

const apply = (mode) => {
  document.documentElement.dataset.mode = mode
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', mode === 'light' ? '#ffffff' : '#01030a')
}

export function useTheme() {
  const [mode, setMode] = useState(() => (document.documentElement.dataset.mode === 'light' ? 'light' : 'dark'))

  useEffect(() => {
    apply(mode)
  }, [mode])

  const toggle = useCallback((event) => {
    const next = mode === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(KEY, next)
    } catch {
      document.documentElement.dataset.mode = next
    }
    const change = () => {
      apply(next)
      flushSync(() => setMode(next))
    }
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      change()
      return
    }
    const box = event.currentTarget.getBoundingClientRect()
    const x = box.left + box.width / 2
    const y = box.top + box.height / 2
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    document
      .startViewTransition(change)
      .ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 550, easing: 'cubic-bezier(.4, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' }
        )
      })
      .catch(() => {})
  }, [mode])

  return { mode, toggle }
}
