const glyphs = {
  wallet: (
    <>
      <circle cx="26" cy="13" r="8" fill="#ffb21f" stroke="none" />
      <path d="M23.5 9h4a2 2 0 0 1 0 4h-4zm0 4h4.6a2 2 0 0 1 0 4h-4.6z" stroke="#fff" strokeWidth="1.6" fill="none" />
      <rect x="5" y="18" width="36" height="23" rx="5" fill="#1767ff" />
      <path d="M5 24h36" />
      <rect x="31" y="26" width="13" height="8" rx="4" fill="#0a3fd0" />
      <circle cx="36" cy="30" r="1.4" fill="#fff" stroke="none" />
    </>
  ),
  exchange: (
    <>
      <rect x="4" y="7" width="40" height="28" rx="3" fill="#0a2fae" />
      <path d="M18 42h12M24 35v7" />
      <g strokeWidth="2">
        <path d="M12 20v11M20 16v11" stroke="#ff5a70" />
        <path d="M28 14v12M36 11v11" stroke="#27e0a0" />
      </g>
      <g stroke="none">
        <path d="M10 23h4v6h-4zM18 18h4v6h-4z" fill="#ff5a70" />
        <path d="M26 16h4v7h-4zM34 13h4v6h-4z" fill="#27e0a0" />
      </g>
    </>
  ),
  blockchain: (
    <>
      <path d="M24 20v6M18 30l-4 2M30 30l4 2" />
      <path d="M24 4l8 4.5v8L24 21l-8-4.5v-8z" fill="#1c86ff" />
      <path d="M16 8.5l8 4.5 8-4.5M24 13v8" />
      <path d="M12 26l8 4.5v8L12 43l-8-4.5v-8z" fill="#1767ff" />
      <path d="M4 30.5l8 4.5 8-4.5M12 35v8" />
      <path d="M36 26l8 4.5v8L36 43l-8-4.5v-8z" fill="#1767ff" />
      <path d="M28 30.5l8 4.5 8-4.5M36 35v8" />
    </>
  ),
  commerce: (
    <>
      <circle cx="29" cy="13" r="8" fill="#ffb21f" stroke="none" />
      <path d="M26.5 9h4a2 2 0 0 1 0 4h-4zm0 4h4.6a2 2 0 0 1 0 4h-4.6z" stroke="#fff" strokeWidth="1.6" fill="none" />
      <path d="M3 10h6l6 24h24" fill="none" />
      <path d="M11 19h33l-4 11H14z" fill="#1767ff" fillOpacity=".85" />
      <path d="M22 19l1.5 11M33 19l-1 11M12.5 24.5h29.5" />
      <circle cx="18" cy="40" r="3" fill="#0a3fd0" />
      <circle cx="35" cy="40" r="3" fill="#0a3fd0" />
    </>
  ),
  kyc: (
    <>
      <rect x="4" y="8" width="38" height="28" rx="4" fill="#1257ec" />
      <circle cx="15" cy="18" r="4" fill="#dff5ff" stroke="none" />
      <path d="M8 30c0-9 14-9 14 0z" fill="#dff5ff" stroke="none" />
      <path d="M27 16h10M27 22h10" />
      <circle cx="37" cy="34" r="8" fill="#18c987" stroke="none" />
      <path d="M33.5 34l2.5 2.6 4.7-5" strokeWidth="2.4" fill="none" />
    </>
  ),
  vault: (
    <>
      <path d="M10 41v3M38 41v3" />
      <rect x="4" y="6" width="40" height="35" rx="4" fill="#1257ec" />
      <rect x="9" y="11" width="30" height="25" rx="2" fill="#0a2fae" />
      <circle cx="24" cy="23.5" r="9" fill="#ffb21f" stroke="none" />
      <path d="M21 18.5h4.5a2.5 2.5 0 0 1 0 5H21zm0 5h5a2.5 2.5 0 0 1 0 5h-5z" stroke="#fff" strokeWidth="1.8" fill="none" />
    </>
  ),
  cards: (
    <>
      <rect x="3" y="8" width="33" height="21" rx="3" fill="#ffb21f" stroke="none" transform="rotate(-9 20 18)" />
      <rect x="10" y="17" width="35" height="22" rx="3" fill="#0a1140" />
      <rect x="15" y="24" width="7" height="6" rx="1" fill="#ffc95c" stroke="none" />
      <path stroke="#dff5ff" d="M34 24.5c1.3 1.8 1.3 3.8 0 5.5M37 23c2 2.8 2 6 0 8.5M15 35h12" fill="none" />
    </>
  ),
  shield: (
    <>
      <path d="M24 4l16 6v12c0 11-7 18-16 22C15 40 8 33 8 22V10z" fill="none" />
      <path d="M17 24l5 5 10-11" fill="none" />
    </>
  ),
  layers: (
    <>
      <path d="M24 5l18 9-18 9L6 14z" fill="#8fe9ff" />
      <path d="M6 24l18 9 18-9M6 33l18 9 18-9" fill="none" />
    </>
  ),
  badge: (
    <>
      <path d="M24 4l5 4 6-1 2 6 6 3-2 6 2 6-6 3-2 6-6-1-5 4-5-4-6 1-2-6-6-3 2-6-2-6 6-3 2-6 6 1z" fill="none" />
      <path d="M17 22l5 5 9-10" fill="none" />
    </>
  ),
  rocket: (
    <>
      <path d="M18 30c0-14 9-24 25-25 1 16-9 25-23 25z" fill="none" />
      <circle cx="31" cy="17" r="3.5" fill="#8fe9ff" />
      <path d="M20 19l-9 1-5 7 9 1M29 28l-1 9-7 5-1-9M13 34l-7 8M10 31l-5 4M17 38l-5 5" fill="none" />
    </>
  )
}

export default function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {glyphs[name]}
    </svg>
  )
}
