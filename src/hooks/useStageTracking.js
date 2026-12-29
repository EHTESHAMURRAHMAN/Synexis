import { useEffect } from 'react'
import { clamp, smooth, stage } from '../scene/stage.js'

export function useStageTracking() {
  useEffect(() => {
    let stops = []
    stage.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const update = () => {
      if (!stops.length) return
      const top = window.scrollY
      const bottom = top + window.innerHeight
      const middle = (top + bottom) / 2
      let next = stops.findIndex((stop) => stop.center > middle)
      if (next === -1) next = stops.length
      const from = stops[Math.max(0, next - 1)]
      const to = stops[Math.min(stops.length - 1, next)]
      const span = to.center - from.center
      const t = span > 0 ? smooth(0.26, 0.74, (middle - from.center) / span) : 0
      stage.progress = from.index + (to.index - from.index) * (stage.reduced ? Math.round(t) : t)
      const above = stops.at(-2)
      const below = stops.at(-1)
      const up = Math.max(0, bottom - above.bottom) / window.innerHeight
      const down = Math.max(0, below.top - top) / window.innerHeight
      stage.lift = up < down ? up : -down
      stage.presence = 1 - clamp(Math.abs(stage.lift))
    }

    const measure = () => {
      stops = [...document.querySelectorAll('[data-stage]')].map((node) => {
        const box = node.getBoundingClientRect()
        const top = box.top + window.scrollY
        return { index: Number(node.dataset.stage), top, bottom: top + box.height, center: top + box.height / 2 }
      })
      update()
    }

    const onPointer = (event) => {
      stage.pointerX = (event.clientX / window.innerWidth) * 2 - 1
      stage.pointerY = (event.clientY / window.innerHeight) * 2 - 1
    }

    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', measure)
    window.addEventListener('pointermove', onPointer, { passive: true })
    measure()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', measure)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [])
}
