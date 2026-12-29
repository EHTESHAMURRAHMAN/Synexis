import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { AdditiveBlending, DynamicDrawUsage, NormalBlending } from 'three'
import { mix, stage } from './stage.js'

const SPAN = 38
const CHAIN = 26
const CLOUD = 175
const NODES = CHAIN + CLOUD
const GLOWS = 7
const PULSES = 9
const POINTS = NODES + GLOWS + PULSES
const MAX_LINKS = 720
const REACH = 2.5

const pointVertex = `
  attribute vec2 aStyle;
  attribute float aFade;
  uniform float uSize;
  uniform float uPower;
  varying float vAlpha;
  varying float vBlur;
  varying float vKind;
  void main() {
    vec4 view = modelViewMatrix * vec4(position, 1.0);
    float distance = max(0.1, -view.z);
    float blur = smoothstep(0.22, 1.0, clamp(abs(distance - 15.2) / 7.5, 0.0, 1.0));
    vKind = aStyle.y;
    vBlur = vKind > 1.5 ? 0.0 : blur;
    float glow = step(0.5, vKind) * step(vKind, 1.5);
    float alpha = mix(mix(1.0, 0.2, sqrt(blur)), 0.4, glow);
    vAlpha = alpha * aFade * uPower;
    gl_PointSize = uSize * aStyle.x * (1.0 + (1.0 - glow) * blur * 3.6) / distance;
    gl_Position = projectionMatrix * view;
  }
`

const pointFragment = `
  uniform float uLight;
  varying float vAlpha;
  varying float vBlur;
  varying float vKind;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    if (vKind > 0.5 && vKind < 1.5) {
      gl_FragColor = vec4(mix(vec3(0.08, 0.36, 0.95), vec3(0.4, 0.66, 1.0), uLight), pow(1.0 - d, 1.7) * vAlpha * mix(1.0, 0.7, uLight));
    } else {
      float core = 1.0 - smoothstep(mix(0.16, 0.3, vBlur), mix(0.36, 1.0, vBlur), d);
      float halo = pow(1.0 - d, 2.6) * (1.0 - vBlur) * (vKind > 1.5 ? 1.0 : 0.55);
      vec3 color = mix(vec3(0.24, 0.6, 1.0), vec3(0.9, 0.97, 1.0), core * (1.0 - vBlur * 0.6));
      color = mix(color, vec3(0.03, 0.3, 0.86), uLight);
      gl_FragColor = vec4(color, min(1.0, core + halo * mix(1.0, 0.5, uLight)) * vAlpha);
    }
    #include <colorspace_fragment>
  }
`

const lineVertex = `
  attribute float aStrength;
  varying float vStrength;
  void main() {
    vStrength = aStrength;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const lineFragment = `
  uniform float uPower;
  uniform float uLight;
  varying float vStrength;
  void main() {
    vec3 color = mix(mix(vec3(0.16, 0.48, 1.0), vec3(0.8, 0.93, 1.0), clamp(vStrength, 0.0, 1.0)), vec3(0.04, 0.3, 0.82), uLight);
    gl_FragColor = vec4(color, vStrength * uPower);
    #include <colorspace_fragment>
  }
`

const random = (index, salt) => {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453
  return value - Math.floor(value)
}

const spread = (index, salt) => random(index, salt) + random(index, salt + 1) + random(index, salt + 2) - 1.5

const wrap = (value) => ((((value + SPAN / 2) % SPAN) + SPAN) % SPAN) - SPAN / 2

const bend = (x, time) => Math.sin(x * 0.42 + time * 0.38) * 0.62 + Math.sin(x * 0.19 - time * 0.22) * 0.5

function createNodes() {
  return Array.from({ length: NODES + GLOWS }, (_, index) => {
    if (index < CHAIN) {
      const side = index % 2 ? 1 : -1
      return { x: (index / CHAIN) * SPAN, y: side * (0.35 + random(index, 1) * 1.35), z: (random(index, 2) - 0.5) * 2.4, speed: 0.34, size: 1.15 + random(index, 3) * 0.5, kind: 0 }
    }
    if (index < NODES) {
      return { x: random(index, 4) * SPAN, y: spread(index, 5) * 1.55, z: 3.6 - random(index, 9) * 11, speed: 0.2 + random(index, 10) * 0.2, size: 0.55 + random(index, 11) * 0.65, kind: 0 }
    }
    return { x: random(index, 12) * SPAN, y: spread(index, 13) * 1.7, z: -3 - random(index, 14) * 3, speed: 0.1 + random(index, 15) * 0.12, size: 26 + random(index, 16) * 26, kind: 1 }
  })
}

export default function ChainField({ light }) {
  const root = useRef(null)
  const points = useRef(null)
  const lines = useRef(null)
  const height = useThree((state) => state.size.height)
  const ratio = useThree((state) => state.viewport.dpr)
  const uniforms = useMemo(() => ({ uSize: { value: 1 }, uPower: { value: 1 }, uLight: { value: light ? 1 : 0 } }), [light])

  const data = useMemo(() => {
    const nodes = createNodes()
    const style = new Float32Array(POINTS * 2)
    for (let i = 0; i < POINTS; i++) {
      const node = nodes[i]
      style.set(node ? [node.size, node.kind] : [2.5, 2], i * 2)
    }
    return {
      nodes,
      style,
      positions: new Float32Array(POINTS * 3),
      fades: new Float32Array(POINTS),
      ends: new Float32Array(MAX_LINKS * 6),
      strengths: new Float32Array(MAX_LINKS * 2),
      degree: new Uint8Array(NODES)
    }
  }, [])

  useFrame(({ clock }) => {
    if (!points.current || !lines.current) return
    const time = stage.reduced ? 12 : clock.elapsedTime + 12
    const pointSpots = points.current.attributes.position.array
    const fades = points.current.attributes.aFade.array
    const ends = lines.current.attributes.position.array
    const strengths = lines.current.attributes.aStrength.array
    const { nodes, degree } = data

    nodes.forEach((node, i) => {
      const x = wrap(node.x + time * node.speed)
      pointSpots[i * 3] = x
      pointSpots[i * 3 + 1] = node.y + bend(x, time) + Math.sin(time * 0.6 + i * 1.7) * 0.14
      pointSpots[i * 3 + 2] = node.z + Math.cos(time * 0.4 + i * 2.1) * 0.16
      fades[i] = Math.min(1, (SPAN / 2 - Math.abs(x)) / 2.5)
    })

    let count = 0
    const link = (a, b, strength) => {
      if (count >= MAX_LINKS) return
      ends.set(pointSpots.subarray(a * 3, a * 3 + 3), count * 6)
      ends.set(pointSpots.subarray(b * 3, b * 3 + 3), count * 6 + 3)
      strengths[count * 2] = strength * fades[a]
      strengths[count * 2 + 1] = strength * fades[b]
      count += 1
    }

    degree.fill(0)
    for (let i = 0; i < CHAIN; i++) {
      const next = (i + 1) % CHAIN
      if (pointSpots[next * 3] > pointSpots[i * 3]) link(i, next, 1)
    }

    for (let a = 0; a < NODES; a++) {
      for (let b = Math.max(a + 1, CHAIN); b < NODES; b++) {
        if (degree[a] > 5) break
        const dx = pointSpots[a * 3] - pointSpots[b * 3]
        if (dx > REACH || dx < -REACH) continue
        const dy = pointSpots[a * 3 + 1] - pointSpots[b * 3 + 1]
        const dz = pointSpots[a * 3 + 2] - pointSpots[b * 3 + 2]
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz)
        if (distance > REACH || degree[b] > 5) continue
        const near = 1 - distance / REACH
        link(a, b, Math.min(1, near * 2) * (a < CHAIN ? 0.52 : 0.38))
        degree[a] += 1
        degree[b] += 1
      }
    }

    for (let i = 0; i < PULSES; i++) {
      const target = NODES + GLOWS + i
      const travel = (time * 0.62 + (i * CHAIN) / PULSES) % CHAIN
      const from = Math.floor(travel)
      const to = (from + 1) % CHAIN
      const t = travel - from
      for (let axis = 0; axis < 3; axis++) pointSpots[target * 3 + axis] = mix(pointSpots[from * 3 + axis], pointSpots[to * 3 + axis], t)
      fades[target] = pointSpots[to * 3] > pointSpots[from * 3] ? Math.min(fades[from], fades[to]) : 0
    }

    points.current.attributes.position.needsUpdate = true
    points.current.attributes.aFade.needsUpdate = true
    lines.current.attributes.position.needsUpdate = true
    lines.current.attributes.aStrength.needsUpdate = true
    lines.current.setDrawRange(0, count * 2)
    uniforms.uSize.value = height * ratio * 0.3
    uniforms.uPower.value = mix(0.42, 0.85, stage.presence)
    root.current.position.y = -0.25 - stage.pointerY * 0.12
    root.current.position.z = -4.2
    root.current.rotation.y = stage.pointerX * 0.03
  })

  return (
    <group ref={root}>
      <lineSegments frustumCulled={false} renderOrder={-9}>
        <bufferGeometry ref={lines}>
          <bufferAttribute attach="attributes-position" args={[data.ends, 3]} usage={DynamicDrawUsage} />
          <bufferAttribute attach="attributes-aStrength" args={[data.strengths, 1]} usage={DynamicDrawUsage} />
        </bufferGeometry>
        <shaderMaterial args={[{ uniforms, vertexShader: lineVertex, fragmentShader: lineFragment }]} transparent depthWrite={false} blending={light ? NormalBlending : AdditiveBlending} />
      </lineSegments>
      <points frustumCulled={false} renderOrder={-8}>
        <bufferGeometry ref={points}>
          <bufferAttribute attach="attributes-position" args={[data.positions, 3]} usage={DynamicDrawUsage} />
          <bufferAttribute attach="attributes-aFade" args={[data.fades, 1]} usage={DynamicDrawUsage} />
          <bufferAttribute attach="attributes-aStyle" args={[data.style, 2]} />
        </bufferGeometry>
        <shaderMaterial args={[{ uniforms, vertexShader: pointVertex, fragmentShader: pointFragment }]} transparent depthWrite={false} blending={light ? NormalBlending : AdditiveBlending} />
      </points>
    </group>
  )
}
