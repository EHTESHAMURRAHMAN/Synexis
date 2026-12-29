import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { AdditiveBlending, DoubleSide, Vector3 } from 'three'
import { cutPlane } from './materials.js'
import { clamp, mix, smooth, stage } from './stage.js'

const LOW = -1.55
const HIGH = 1.95

const curtainVertex = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const curtainFragment = `
  uniform float uPower;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    float lines = 0.55 + 0.45 * sin(vUv.x * 260.0 + sin(vUv.y * 9.0 - uTime * 5.0));
    gl_FragColor = vec4(vec3(0.4, 0.75, 1.0), pow(vUv.y, 2.2) * lines * uPower * 0.16);
    #include <colorspace_fragment>
  }
`

export default function Reveal({ light }) {
  const root = useRef(null)
  const ring = useRef(null)
  const curtain = useRef(null)
  const uniforms = useMemo(() => ({ uPower: { value: 0 }, uTime: { value: 0 } }), [])
  const point = useMemo(() => new Vector3(), [])

  useFrame(({ clock }) => {
    const nearest = Math.round(stage.progress)
    const shown = nearest === 0 ? 0 : clamp(1 - Math.abs(stage.progress - nearest) * 2)
    const cut = mix(LOW, HIGH, smooth(0, 1, shown))
    const power = smooth(0, 0.12, shown) * (1 - smooth(0.88, 1, shown))
    point.set(0, cut, 0)
    root.current.parent.updateWorldMatrix(true, false)
    root.current.parent.localToWorld(point)
    cutPlane.constant = shown >= 1 ? 100 : point.y
    root.current.visible = power > 0.01
    ring.current.position.y = cut
    ring.current.scale.setScalar(0.7 + power * 0.3)
    curtain.current.position.y = mix(LOW, cut, 0.5)
    curtain.current.scale.y = Math.max(0.01, cut - LOW)
    uniforms.uPower.value = power
    uniforms.uTime.value = clock.elapsedTime
  })

  return (
    <group ref={root}>
      <group ref={ring}>
        {[[1.78, 0.022, '#ffffff'], [1.9, 0.009, '#84c0fa'], [1.62, 0.007, '#84c0fa']].map(([radius, thickness, color]) => (
          <mesh key={radius} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[radius, thickness, 8, 128]} />
            <meshBasicMaterial color={light ? '#1467ec' : color} />
          </mesh>
        ))}
      </group>
      <mesh ref={curtain} visible={!light} renderOrder={6}>
        <cylinderGeometry args={[1.78, 1.78, 1, 96, 1, true]} />
        <shaderMaterial args={[{ uniforms, vertexShader: curtainVertex, fragmentShader: curtainFragment }]} transparent depthWrite={false} side={DoubleSide} blending={AdditiveBlending} />
      </mesh>
    </group>
  )
}
