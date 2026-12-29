import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { materials as m } from './materials.js'
import { Block, Coin, Emblem, Outline, Plate, Rod } from './parts.jsx'
import { clamp, mix, smooth, stage } from './stage.js'

function useLoop(index, callback) {
  useFrame(({ clock }) => {
    if (Math.abs(stage.progress - index) < 0.55) callback(stage.reduced ? 2 : clock.elapsedTime)
  })
}

const wave = (time, speed, offset = 0) => Math.sin(time * speed + offset)

function Wallet() {
  const gold = useRef(null)
  const blue = useRef(null)

  useLoop(1, (time) => {
    gold.current.position.y = 0.83 + wave(time, 1.1) * 0.2
    gold.current.rotation.y = wave(time, 0.8) * 0.55
    blue.current.position.y = 0.72 + wave(time, 1.1, 2.2) * 0.2
    blue.current.rotation.y = wave(time, 0.8, 2) * 0.55
  })

  return (
    <group position={[0, -0.12, 0]}>
      <Block size={[2.9, 1.95, 0.22]} radius={0.1} material={m.deep} position={[0, -0.2, -0.36]} />
      <group ref={gold} position={[-0.55, 0.8, -0.05]}><Coin radius={0.68} /></group>
      <group ref={blue} position={[0.62, 0.7, -0.08]}><Coin radius={0.55} variant="blue" /></group>
      <Block size={[3, 1.72, 0.4]} radius={0.17} material={m.blue} position={[0, -0.36, 0.28]} />
      <Block size={[3.03, 0.34, 0.46]} radius={0.15} material={m.azure} position={[0, 0.36, 0.27]} />
      <Outline size={[2.72, 1.06]} radius={0.14} position={[0, -0.56, 0.485]} thickness={0.011} />
      <Block size={[1.05, 0.6, 0.26]} radius={0.12} material={m.azure} position={[1.12, -0.36, 0.5]} />
      <Outline size={[0.92, 0.47]} radius={0.12} position={[1.12, -0.36, 0.632]} thickness={0.01} />
      <mesh position={[0.88, -0.36, 0.64]} rotation={[Math.PI / 2, 0, 0]} material={m.gold}>
        <cylinderGeometry args={[0.11, 0.11, 0.08, 32]} />
      </mesh>
    </group>
  )
}

const candles = [
  [-1.2, -0.42, 0.4, 1],
  [-0.86, -0.22, 0.46, 1],
  [-0.52, -0.3, 0.34, 0],
  [-0.18, -0.02, 0.6, 1],
  [0.16, 0.2, 0.42, 1],
  [0.5, 0.06, 0.38, 0],
  [0.84, 0.34, 0.52, 1],
  [1.18, 0.56, 0.4, 1]
]

function Exchange() {
  const bars = useRef([])
  const wicks = useRef([])
  const marker = useRef(null)

  useLoop(2, (time) => {
    const cycle = (time * 0.45) % 6
    candles.forEach(([, base, height], index) => {
      const grow = smooth(index * 0.11, index * 0.11 + 0.35, cycle) * (1 - smooth(5.75, 6, cycle))
      const live = height * (1 + wave(time, 2.2, index * 1.7) * 0.16)
      bars.current[index].visible = wicks.current[index].visible = grow > 0.03
      bars.current[index].scale.y = Math.max(0.02, live * grow)
      wicks.current[index].scale.y = Math.max(0.02, (live + 0.3) * grow)
      bars.current[index].position.y = base + wave(time, 1.4, index) * 0.03
      wicks.current[index].position.y = base
    })
    const head = clamp((cycle - 0.2) / 0.9) * (candles.length - 1)
    const at = Math.min(candles.length - 2, Math.floor(head))
    marker.current.position.set(mix(candles[at][0], candles[at + 1][0], head - at), mix(candles[at][1], candles[at + 1][1], head - at) + 0.46, 0.3)
    marker.current.scale.setScalar(1 - smooth(5.6, 5.75, cycle))
  })

  return (
    <group position={[0, 0.14, 0]}>
      <Plate size={[3.4, 2.2, 0.16]} radius={0.16} material={m.blue} />
      <Plate size={[3.14, 1.94, 0.03]} radius={0.1} material={m.navy} position={[0, 0, 0.09]} />
      <Outline size={[3.2, 2]} radius={0.12} position={[0, 0, 0.1]} />
      {[-0.6, -0.2, 0.2, 0.6].map((y) => (
        <mesh key={y} position={[0, y, 0.11]} material={m.grid}>
          <boxGeometry args={[2.9, 0.008, 0.004]} />
        </mesh>
      ))}
      {candles.map(([x, , , rising], index) => (
        <group key={x} position={[x, 0, 0.2]}>
          <mesh ref={(node) => { bars.current[index] = node }} material={rising ? m.green : m.red}>
            <boxGeometry args={[0.2, 1, 0.16]} />
          </mesh>
          <mesh ref={(node) => { wicks.current[index] = node }} material={rising ? m.green : m.red}>
            <cylinderGeometry args={[0.018, 0.018, 1, 10]} />
          </mesh>
        </group>
      ))}
      <mesh ref={marker} material={m.white}><sphereGeometry args={[0.06, 20, 20]} /></mesh>
      <mesh position={[0, -1.26, -0.04]} material={m.steel}><cylinderGeometry args={[0.12, 0.2, 0.4, 32]} /></mesh>
      <mesh position={[0, -1.47, 0]} material={m.azure}><cylinderGeometry args={[0.72, 0.8, 0.09, 64]} /></mesh>
    </group>
  )
}

const cubes = [[0, 0.92, 0], [1.12, -0.72, 0.1], [-1.12, -0.72, 0.1]]

function Chain() {
  const nodes = useRef([])
  const cores = useRef([])
  const pulses = useRef([])

  useLoop(3, (time) => {
    const phase = (time * 0.55) % 3
    nodes.current.forEach((node, index) => {
      node.rotation.y = time * 0.35 + index
      const distance = Math.min(Math.abs(phase - index), 3 - Math.abs(phase - index))
      cores.current[index].scale.setScalar(1 + smooth(0.45, 0, distance) * 0.5)
      cores.current[index].rotation.set(time * 0.7, time * 0.9, 0)
    })
    const edge = Math.floor(phase)
    pulses.current.forEach((pulse, index) => {
      const t = clamp(phase - edge - index * 0.07)
      const from = cubes[edge]
      const to = cubes[(edge + 1) % 3]
      pulse.position.set(mix(from[0], to[0], t), mix(from[1], to[1], t), mix(from[2], to[2], t))
    })
  })

  return (
    <group>
      {cubes.map((from, index) => (
        <Rod key={index} from={from} to={cubes[(index + 1) % 3]} radius={0.035} material={m.cyan} />
      ))}
      {[0.1, 0.075, 0.05].map((radius, index) => (
        <mesh key={radius} ref={(node) => { pulses.current[index] = node }} material={m.white}>
          <sphereGeometry args={[radius, 20, 20]} />
        </mesh>
      ))}
      {cubes.map((position, index) => (
        <group key={index} position={position}>
          <group ref={(node) => { nodes.current[index] = node }}>
            <Block size={[0.98, 0.98, 0.98]} radius={0.1} material={m.glass} renderOrder={2} />
            {[-1, 1].map((side) => (
              <group key={side}>
                <Outline size={[0.96, 0.96]} radius={0.1} position={[0, 0, side * 0.47]} thickness={0.013} material={m.wire} />
                <Outline size={[0.96, 0.96]} radius={0.1} position={[side * 0.47, 0, 0]} rotation={[0, Math.PI / 2, 0]} thickness={0.013} material={m.wire} />
              </group>
            ))}
            <group ref={(node) => { cores.current[index] = node }}>
              <Block size={[0.4, 0.4, 0.4]} radius={0.06} material={index ? m.blue : m.gold} />
            </group>
          </group>
        </group>
      ))}
    </group>
  )
}

const basket = { top: 0.36, bottom: -0.5, left: [-0.98, -0.66], right: [1.42, 1.02], back: -0.52, front: 0.52 }

function CartFrame() {
  const wires = useMemo(() => {
    const list = []
    const { top, bottom, left, right, back, front } = basket
    for (let i = 0; i <= 7; i++) {
      const t = i / 7
      const x1 = mix(left[0], right[0], t)
      const x2 = mix(left[1], right[1], t)
      for (const z of [back, front]) list.push([[x1, top, z], [x2, bottom, z * 0.86], i % 7 ? 0.018 : 0.034])
      if (i % 7) list.push([[x2, bottom, back * 0.86], [x2, bottom, front * 0.86], 0.016])
    }
    for (const t of [0.34, 0.67]) {
      const y = mix(top, bottom, t)
      const a = mix(left[0], left[1], t)
      const b = mix(right[0], right[1], t)
      const z = mix(front, front * 0.86, t)
      list.push([[a, y, z], [b, y, z], 0.018], [[a, y, -z], [b, y, -z], 0.018], [[b, y, z], [b, y, -z], 0.018], [[a, y, z], [a, y, -z], 0.018])
    }
    return list
  }, [])
  const rims = useMemo(() => {
    const { top, bottom, left, right, front } = basket
    const ring = (y, a, b, z) => [[[a, y, z], [b, y, z]], [[b, y, z], [b, y, -z]], [[b, y, -z], [a, y, -z]], [[a, y, -z], [a, y, z]]]
    return [...ring(top, left[0], right[0], front), ...ring(bottom, left[1], right[1], front * 0.86)]
  }, [])
  const legs = useMemo(
    () => [0.45, -0.45].flatMap((z) => [
      [[-1.42, 0.78, z], [-0.98, 0.36, z]],
      [[-0.66, -0.5, z], [-0.82, -0.86, z]],
      [[-0.82, -0.86, z], [1.08, -0.86, z]],
      [[-0.72, -0.86, z], [-0.72, -1.06, z]],
      [[0.98, -0.86, z], [0.98, -1.06, z]]
    ]),
    []
  )
  const handle = useMemo(() => [[-1.42, 0.78, 0.55], [-1.42, 0.78, -0.55]], [])

  return (
    <>
      {wires.map(([from, to, radius], index) => <Rod key={index} from={from} to={to} radius={radius} material={m.cyan} />)}
      {rims.map(([from, to], index) => <Rod key={index} from={from} to={to} radius={0.045} material={m.frame} />)}
      {legs.map(([from, to], index) => <Rod key={index} from={from} to={to} radius={0.04} material={m.frame} />)}
      <Rod from={handle[0]} to={handle[1]} radius={0.075} material={m.blue} />
    </>
  )
}

function Cart() {
  const coins = useRef([])
  const wheels = useRef([])

  useLoop(4, (time) => {
    coins.current.forEach((coin, index) => {
      const phase = (time * 0.28 + index / 3) % 1
      const fall = smooth(0, 0.42, phase)
      coin.position.y = mix(1.5, -0.12, fall * fall) + Math.abs(wave(phase, 28)) * smooth(0.62, 0.42, phase) * smooth(0.36, 0.44, phase) * 0.14
      coin.rotation.y = (1 - fall) * 7 + index * 0.5
      coin.scale.setScalar(smooth(0, 0.1, phase) * (1 - smooth(0.88, 1, phase)))
    })
    wheels.current.forEach((wheel) => { wheel.rotation.z = -time * 1.6 })
  })

  return (
    <group position={[-0.02, -0.18, 0]}>
      <CartFrame />
      {[-0.35, 0.3, 0.88].map((x, index) => (
        <group key={x} ref={(node) => { coins.current[index] = node }} position={[x, 0, index % 2 ? 0.12 : -0.1]}>
          <Coin radius={0.42} variant={index === 1 ? 'blue' : 'gold'} />
        </group>
      ))}
      {[[-0.72, 0.45], [-0.72, -0.45], [0.98, 0.45], [0.98, -0.45]].map(([x, z], index) => (
        <group key={index} ref={(node) => { wheels.current[index] = node }} position={[x, -1.12, z]}>
          <mesh material={m.blue}><torusGeometry args={[0.14, 0.055, 14, 32]} /></mesh>
          <mesh material={m.frame}><boxGeometry args={[0.24, 0.04, 0.04]} /></mesh>
          <mesh material={m.frame}><boxGeometry args={[0.04, 0.24, 0.04]} /></mesh>
        </group>
      ))}
    </group>
  )
}

function Identity() {
  const scan = useRef(null)
  const badge = useRef(null)
  const halo = useRef(null)

  useLoop(5, (time) => {
    const phase = (time * 0.24) % 1
    const sweep = clamp(phase / 0.55)
    scan.current.position.y = mix(1.05, -1.05, sweep)
    scan.current.visible = phase < 0.55
    const pop = smooth(0.55, 0.64, phase)
    badge.current.scale.setScalar(mix(0.72, 1, pop) + wave(clamp((phase - 0.55) / 0.12), Math.PI) * 0.16)
    badge.current.rotation.y = (1 - pop) * -2.4
    const ring = clamp((phase - 0.58) / 0.3)
    halo.current.scale.setScalar(1 + ring * 0.9)
    halo.current.visible = ring > 0 && ring < 1
  })

  return (
    <group position={[0, 0.06, 0]}>
      <Plate size={[3.3, 2.1, 0.12]} radius={0.18} material={m.blue} />
      <Outline size={[3.18, 1.98]} radius={0.16} position={[0, 0, 0.066]} />
      <Plate size={[1.05, 1.3, 0.05]} radius={0.12} material={m.navy} position={[-0.92, 0.1, 0.08]} />
      <mesh position={[-0.92, 0.33, 0.15]} scale={[1, 1.1, 0.55]} material={m.ice}><sphereGeometry args={[0.24, 32, 24]} /></mesh>
      <mesh position={[-0.92, -0.53, 0.12]} scale={[1, 1.15, 0.45]} material={m.ice}>
        <sphereGeometry args={[0.42, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      <Plate size={[1.55, 0.17, 0.06]} radius={0.07} material={m.ice} position={[0.62, 0.62, 0.09]} />
      <Plate size={[1.2, 0.12, 0.05]} radius={0.05} material={m.cyan} position={[0.445, 0.3, 0.09]} />
      <Plate size={[1.4, 0.12, 0.05]} radius={0.05} material={m.cyan} position={[0.545, 0.05, 0.09]} />
      <Plate size={[0.85, 0.12, 0.05]} radius={0.05} material={m.cyan} position={[0.27, -0.2, 0.09]} />
      <Plate size={[1.6, 0.09, 0.04]} radius={0.035} material={m.azure} position={[-0.64, -0.8, 0.08]} />
      <group ref={scan} position={[0, 0, 0.3]}>
        <mesh material={m.white}><boxGeometry args={[3.6, 0.02, 0.02]} /></mesh>
        <mesh material={m.beam} position={[0, 0.17, 0]}><planeGeometry args={[3.5, 0.32]} /></mesh>
      </group>
      <group position={[1.25, -0.72, 0.28]}>
        <group ref={badge}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={m.green}><cylinderGeometry args={[0.5, 0.5, 0.16, 56]} /></mesh>
          <mesh position={[0, 0, 0.08]} material={m.ice}><torusGeometry args={[0.44, 0.022, 10, 56]} /></mesh>
          <Rod from={[-0.21, 0, 0.12]} to={[-0.06, -0.16, 0.12]} radius={0.05} material={m.ice} />
          <Rod from={[-0.06, -0.16, 0.12]} to={[0.22, 0.17, 0.12]} radius={0.05} material={m.ice} />
        </group>
        <mesh ref={halo} material={m.glow}><torusGeometry args={[0.55, 0.018, 10, 64]} /></mesh>
      </group>
    </group>
  )
}

function Vault() {
  const door = useRef(null)
  const wheel = useRef(null)

  useLoop(6, (time) => {
    const phase = (time * 0.13) % 1
    const turn = smooth(0.04, 0.2, phase) - smooth(0.84, 0.98, phase)
    const open = smooth(0.18, 0.4, phase) - smooth(0.68, 0.88, phase)
    wheel.current.rotation.z = -turn * Math.PI * 1.5
    door.current.rotation.y = -open * 1.9
  })

  return (
    <group position={[0.1, 0, -0.1]}>
      <Block size={[2.6, 0.16, 1.4]} radius={0.06} material={m.blue} position={[0, 1.18, 0]} />
      <Block size={[2.6, 0.16, 1.4]} radius={0.06} material={m.blue} position={[0, -1.18, 0]} />
      <Block size={[0.16, 2.4, 1.4]} radius={0.06} material={m.blue} position={[-1.22, 0, 0]} />
      <Block size={[0.16, 2.4, 1.4]} radius={0.06} material={m.blue} position={[1.22, 0, 0]} />
      <Block size={[2.5, 2.4, 0.12]} radius={0.05} material={m.deep} position={[0, 0, -0.64]} />
      <mesh position={[0, 0, -0.56]} material={m.glow}><planeGeometry args={[2.2, 2.1]} /></mesh>
      <Outline size={[2.5, 2.42]} radius={0.08} position={[0, 0, 0.7]} />
      {[-0.8, 0.8].map((x) => <Block key={x} size={[0.4, 0.18, 0.9]} radius={0.05} material={m.navy} position={[x, -1.33, 0]} />)}
      {[[-0.55, -0.98], [0, -0.98], [0.55, -0.98], [-0.28, -0.76], [0.28, -0.76], [0, -0.54]].map(([x, y]) => (
        <Block key={`${x}${y}`} size={[0.5, 0.2, 0.7]} radius={0.05} material={m.gold} position={[x, y, 0]} />
      ))}
      <Coin radius={0.42} position={[0, 0.1, 0]} />
      <group ref={door} position={[-1.12, 0, 0.72]}>
        <group position={[1.12, 0, 0]}>
          <Block size={[2.24, 2.16, 0.2]} radius={0.08} material={m.azure} />
          <Outline size={[1.98, 1.9]} radius={0.1} position={[0, 0, 0.105]} />
          <mesh position={[0, 0, 0.12]} rotation={[Math.PI / 2, 0, 0]} material={m.navy}><cylinderGeometry args={[0.74, 0.78, 0.1, 64]} /></mesh>
          <group ref={wheel} position={[0, 0, 0.24]}>
            <mesh material={m.steel}><torusGeometry args={[0.58, 0.05, 16, 64]} /></mesh>
            {[0, 1, 2].map((index) => (
              <group key={index} rotation={[0, 0, (index * Math.PI) / 3]}>
                <mesh material={m.steel}><capsuleGeometry args={[0.035, 1.36, 6, 14]} /></mesh>
              </group>
            ))}
            <Coin radius={0.3} position={[0, 0, 0.06]} />
          </group>
          {[0.62, -0.62].map((y) => (
            <mesh key={y} position={[-1.12, y, 0.02]} material={m.gold}><cylinderGeometry args={[0.08, 0.08, 0.42, 24]} /></mesh>
          ))}
        </group>
      </group>
    </group>
  )
}

const cardTones = { top: m.ice, main: m.ice, side: m.cyan, pixel: m.cyan }
const goldTones = { top: m.ice, main: m.ice, side: m.amber, pixel: m.amber }

function CardFace({ material, tones }) {
  return (
    <>
      <Plate size={[2.7, 1.7, 0.07]} radius={0.16} material={material} />
      <Outline size={[2.62, 1.62]} radius={0.14} position={[0, 0, 0.036]} thickness={0.008} />
      <Emblem size={0.42} thickness={0.35} tones={tones} position={[-0.98, 0.5, 0.05]} />
      <Plate size={[0.42, 0.32, 0.03]} radius={0.06} material={m.gold} position={[-0.92, -0.05, 0.045]} />
      {[-0.05, 0.05].map((y) => (
        <mesh key={y} position={[-0.92, -0.05 + y, 0.064]} material={m.amber}><boxGeometry args={[0.4, 0.012, 0.006]} /></mesh>
      ))}
      <mesh position={[-0.92, -0.05, 0.064]} material={m.amber}><boxGeometry args={[0.012, 0.3, 0.006]} /></mesh>
      {[0, 1, 2, 3].map((group) => (
        <Plate key={group} size={[0.4, 0.075, 0.02]} radius={0.03} material={m.steel} position={[-0.93 + group * 0.52, -0.46, 0.042]} />
      ))}
    </>
  )
}

function Cards() {
  const front = useRef(null)
  const back = useRef(null)
  const arcs = useRef([])

  useLoop(7, (time) => {
    const tap = Math.max(0, wave(time, 1.3)) ** 3
    front.current.position.set(0.24, -0.28 + wave(time, 0.9) * 0.05, 0.42 + tap * 0.35)
    front.current.rotation.set(-0.1 - tap * 0.12, 0.12 + wave(time, 0.6) * 0.16, -0.1)
    back.current.position.set(-0.2, 0.4 + wave(time, 0.9, 1.5) * 0.05, -0.28)
    back.current.rotation.set(-0.06, wave(time, 0.6, 0.8) * 0.16, 0.16)
    arcs.current.forEach((arc, index) => {
      const phase = (time * 0.7 + index / 4) % 1
      arc.scale.setScalar(0.4 + phase * 2.6)
      arc.position.z = 0.1 + phase * 0.5
      arc.visible = phase < 0.92
    })
  })

  return (
    <group position={[0, 0.02, 0]}>
      <group ref={back}><CardFace material={m.gold} tones={goldTones} /></group>
      <group ref={front}>
        <CardFace material={m.black} tones={cardTones} />
        {[0.12, 0.2, 0.28].map((radius) => (
          <mesh key={radius} position={[0.72, 0.42, 0.05]} rotation={[0, 0, -0.75]} material={m.ice}>
            <torusGeometry args={[radius, 0.02, 8, 28, 1.5]} />
          </mesh>
        ))}
        {[0, 1, 2, 3].map((index) => (
          <mesh key={index} ref={(node) => { arcs.current[index] = node }} position={[0.8, 0.42, 0.1]} rotation={[0, 0, -0.75]} material={m.glow}>
            <torusGeometry args={[0.3, 0.008, 8, 40, 1.5]} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

const markTones = { top: m.markMain, main: m.markMain, side: m.markSide, pixel: m.markSide }

function Mark() {
  return <Emblem size={3} thickness={0.9} tones={markTones} position={[0, 0.1, 0]} />
}

const models = [Wallet, Exchange, Chain, Cart, Identity, Vault, Cards, Mark]

function Slot({ index, children }) {
  const group = useRef(null)

  useFrame(({ clock }, delta) => {
    const offset = stage.progress - index
    const shown = clamp(1 - Math.abs(offset) * 2)
    group.current.visible = shown > 0.002
    if (!group.current.visible) return
    const time = stage.reduced ? 0 : clock.elapsedTime
    const target = -0.32 + wave(time, 0.45) * 0.16 + stage.pointerX * 0.3 - Math.sign(offset) * (1 - smooth(0, 1, shown)) * 1.7
    group.current.rotation.y += (target - group.current.rotation.y) * (1 - Math.exp(-delta * 9))
    group.current.rotation.x = 0.04 + stage.pointerY * 0.07
    group.current.position.y = wave(time, 0.9) * 0.035
  })

  return <group ref={group} visible={false}>{children}</group>
}

export default function Models() {
  return models.map((Model, index) => (
    <Slot key={index} index={index + 1}>
      <Model />
    </Slot>
  ))
}
