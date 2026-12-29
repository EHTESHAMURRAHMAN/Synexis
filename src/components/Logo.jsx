import { useId } from 'react'
import { markPaths, markPixels, wordPaths } from '../data/logoPaths.js'

const themes = {
  dark: { ink: '#050f6e', top: ['#020f6b', '#021c8c'], main: ['#0a78ff', '#03209a', '#020f6b'], side: ['#0560dc', '#0a80ff'], x: ['#0a78ff', '#0650d0', '#0a80ff'], pixel: '#0a4fd8', accent: '#0a78ff' },
  light: { ink: '#ffffff', top: ['#d7e7ff', '#ffffff'], main: ['#2f8bff', '#cfe2ff', '#ffffff'], side: ['#1f7dff', '#4ea0ff'], x: ['#4ea0ff', '#2583ff', '#4ea0ff'], pixel: '#4ea0ff', accent: '#5aa7ff' }
}

function Stops({ colors }) {
  return colors.map((color, index) => <stop key={index} offset={index / (colors.length - 1)} stopColor={color} />)
}

export function Mark({ light = false }) {
  const id = useId()
  const theme = light ? themes.light : themes.dark
  return (
    <>
      <defs>
        <linearGradient id={`${id}main`} x1="162" y1="400" x2="560" y2="600" gradientUnits="userSpaceOnUse"><Stops colors={theme.main} /></linearGradient>
        <linearGradient id={`${id}top`} x1="320" y1="340" x2="560" y2="240" gradientUnits="userSpaceOnUse"><Stops colors={theme.top} /></linearGradient>
        <linearGradient id={`${id}side`} x1="390" y1="400" x2="740" y2="640" gradientUnits="userSpaceOnUse"><Stops colors={theme.side} /></linearGradient>
      </defs>
      <path fill={`url(#${id}top)`} d={markPaths.top} />
      <path fill={`url(#${id}main)`} d={markPaths.main} />
      <path fill={`url(#${id}side)`} d={markPaths.side} />
      {markPixels.map(([x, y, width, height]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={width} height={height} fill={theme.pixel} />
      ))}
    </>
  )
}

export default function Logo({ tagline = false, light = false }) {
  const id = useId()
  const theme = light ? themes.light : themes.dark
  return (
    <svg className="logo" viewBox={tagline ? '0 0 1840 560' : '0 0 1840 540'} role="img" aria-label="Synexis Labs">
      <g transform="translate(-20 -20) scale(.64)">
        <Mark light={light} />
      </g>
      <g transform={tagline ? 'translate(610 120)' : 'translate(610 126) scale(1.01)'}>
        <defs>
          <linearGradient id={id} x1="733" x2="927" gradientUnits="userSpaceOnUse"><Stops colors={theme.x} /></linearGradient>
        </defs>
        <g fill="none" stroke={theme.ink} strokeLinejoin="round">
          <path strokeWidth="40" d={wordPaths.strokes} />
          <path strokeWidth="30" d={wordPaths.bar} />
        </g>
        <path fill={theme.ink} d={wordPaths.y} />
        <path fill={`url(#${id})`} d={wordPaths.x} />
        <g fill="none" stroke={theme.accent} strokeLinejoin="round">
          <path strokeWidth="14" d={wordPaths.labs} />
          <path strokeWidth="10" strokeLinecap="round" d={wordPaths.rules} />
        </g>
        {tagline && <path fill={theme.ink} d={wordPaths.tag} />}
      </g>
    </svg>
  )
}
