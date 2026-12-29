import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { AdditiveBlending, BackSide, CanvasTexture, DoubleSide, FrontSide, MeshStandardMaterial } from 'three'
import { Emblem } from './parts.jsx'
import { smooth, stage } from './stage.js'

const SIZE = 2

const vertexShader = `
  varying vec3 vNormalView;
  varying vec3 vView;
  varying vec2 vUv;
  void main() {
    vec4 view = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vView = normalize(-view.xyz);
    vUv = uv;
    gl_Position = projectionMatrix * view;
  }
`

const fragmentShader = `
  uniform float uBack;
  uniform float uTime;
  uniform float uLight;
  varying vec3 vNormalView;
  varying vec3 vView;
  varying vec2 vUv;
  void main() {
    float facing = abs(dot(normalize(vNormalView), normalize(vView)));
    vec2 centered = abs(vUv - 0.5) * 2.0;
    float edge = pow(max(centered.x, centered.y), 5.0);
    float sweep = smoothstep(0.12, 0.0, abs(fract((vUv.x + vUv.y) * 0.5 - uTime * 0.07) - 0.5));
    vec3 ice = vec3(0.88, 0.97, 1.0);
    vec3 azure = vec3(0.05, 0.36, 0.95);
    vec3 cyan = vec3(0.42, 0.78, 1.0);
    vec3 back = mix(vec3(0.02, 0.07, 0.24), vec3(0.08, 0.3, 0.8), edge * 0.55 + vUv.y * 0.16);
    vec3 front = mix(cyan, ice, edge);
    back = mix(back, mix(vec3(0.78, 0.89, 1.0), vec3(0.36, 0.62, 0.98), edge * 0.6 + (1.0 - vUv.y) * 0.22), uLight);
    front = mix(front, vec3(0.3, 0.6, 1.0), uLight);
    float frontAlpha = 0.03 + edge * 0.16 + sweep * 0.05 + (1.0 - facing) * 0.08;
    float backAlpha = 0.72;
    gl_FragColor = vec4(mix(front, back, uBack), mix(frontAlpha, backAlpha, uBack));
    #include <colorspace_fragment>
  }
`

function glowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const context = canvas.getContext('2d')
  const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128)
  gradient.addColorStop(0, 'rgba(170,215,255,1)')
  gradient.addColorStop(0.3, 'rgba(25,110,240,.5)')
  gradient.addColorStop(1, 'rgba(0,50,160,0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 256, 256)
  return new CanvasTexture(canvas)
}

const tone = (color) => new MeshStandardMaterial({ color, metalness: 0.3, roughness: 0.25, side: DoubleSide })
const tones = { top: tone('#ffffff'), main: tone('#f2f7ff'), side: tone('#2a86ff'), pixel: tone('#6aaeff') }
const lightTones = { top: tone('#04157f'), main: tone('#0628b4'), side: tone('#0a7cff'), pixel: tone('#0a55e8') }

function Edges({ light }) {
  const half = SIZE / 2
  const bars = []
  for (const a of [-half, half])
    for (const b of [-half, half]) {
      bars.push([[0, a, b], [0, 0, Math.PI / 2]], [[a, 0, b], [0, 0, 0]], [[a, b, 0], [Math.PI / 2, 0, 0]])
    }
  return bars.map(([position, rotation], index) => (
    <mesh key={index} position={position} rotation={rotation} renderOrder={5}>
      <cylinderGeometry args={[0.009, 0.009, SIZE + 0.02, 8]} />
      <meshBasicMaterial color={light ? '#1f66d6' : '#e7f3fe'} />
    </mesh>
  ))
}

export default function GlassCube({ light }) {
  const root = useRef(null)
  const cube = useRef(null)
  const emblem = useRef(null)
  const glow = useMemo(glowTexture, [])
  const back = useMemo(() => ({ uBack: { value: 1 }, uTime: { value: 0 }, uLight: { value: 0 } }), [])
  const front = useMemo(() => ({ uBack: { value: 0 }, uTime: { value: 0 }, uLight: { value: 0 } }), [])

  useFrame(({ clock }) => {
    const time = stage.reduced ? 0 : clock.elapsedTime
    const leaving = smooth(0, 0.5, stage.progress)
    root.current.visible = leaving < 0.995
    if (!root.current.visible) return
    root.current.scale.setScalar(1 - leaving)
    root.current.position.y = Math.sin(time * 0.8) * 0.05 + 0.22 + leaving * 0.3
    cube.current.rotation.y = Math.PI / 4 + Math.sin(time * 0.3) * 0.22 + stage.pointerX * 0.16 + leaving * 4
    emblem.current.rotation.y = Math.sin(time * 0.3) * 0.12 + stage.pointerX * 0.22 + leaving * 2
    front.uTime.value = time
    front.uLight.value = back.uLight.value = light ? 1 : 0
  })

  return (
    <group ref={root}>
      <sprite visible={!light} scale={6.4} renderOrder={-1}>
        <spriteMaterial map={glow} blending={AdditiveBlending} depthWrite={false} opacity={0.3} />
      </sprite>
      <group rotation={[0.5, 0, 0]}>
        <group ref={cube}>
          <mesh renderOrder={1}>
            <boxGeometry args={[SIZE, SIZE, SIZE]} />
            <shaderMaterial args={[{ uniforms: back, vertexShader, fragmentShader }]} side={BackSide} transparent depthWrite={false} />
          </mesh>
          <mesh renderOrder={4}>
            <boxGeometry args={[SIZE, SIZE, SIZE]} />
            <shaderMaterial args={[{ uniforms: front, vertexShader, fragmentShader }]} side={FrontSide} transparent depthWrite={false} />
          </mesh>
          <Edges light={light} />
        </group>
      </group>
      <group ref={emblem}>
        <Emblem tones={light ? lightTones : tones} />
      </group>
    </group>
  )
}
