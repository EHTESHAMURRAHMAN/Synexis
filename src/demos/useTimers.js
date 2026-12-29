import { useCallback, useEffect, useRef } from 'react'

export function useTimers() {
  const timers = useRef([])

  const clear = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }, [])

  const after = useCallback((delay, callback) => {
    timers.current.push(setTimeout(callback, delay))
  }, [])

  useEffect(() => clear, [clear])

  return { after, clear }
}
