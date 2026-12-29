export const stage = {
  progress: 0,
  lift: 0,
  presence: 1,
  pointerX: 0,
  pointerY: 0,
  reduced: false
}

export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value))

export const smooth = (edge0, edge1, value) => {
  const t = clamp((value - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

export const mix = (a, b, t) => a + (b - a) * t
