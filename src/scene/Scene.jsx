import { useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { BackSide, BoxGeometry, Color, Mesh, MeshBasicMaterial, PMREMGenerator, Scene as ThreeScene, SphereGeometry } from 'three'
import ChainField from './ChainField.jsx'
import GlassCube from './GlassCube.jsx'
import Podium from './Podium.jsx'
import Models from './models.jsx'
import Reveal from './Reveal.jsx'
import { applyMaterialTheme } from './materials.js'
import { clamp, mix, stage } from './stage.js'

function Studio() {
  const gl = useThree((state) => state.gl)
  const scene = useThree((state) => state.scene)

  useEffect(() => {
    const room = new ThreeScene()
    room.add(new Mesh(new SphereGeometry(20, 24, 16), new MeshBasicMaterial({ color: '#1265c2', side: BackSide })))
    const panels = [
      [[0, 12, 4], [14, 0.4, 6], '#ffffff', 5],
      [[-13, 3, 5], [0.4, 9, 7], '#84c0fa', 4],
      [[13, 2, 5], [0.4, 9, 7], '#acd5fc', 3.5],
      [[0, -12, 0], [16, 0.4, 16], '#0971e4', 2]
    ]
    panels.forEach(([position, size, color, power]) => {
      const mesh = new Mesh(new BoxGeometry(...size), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power) }))
      mesh.position.set(...position)
      room.add(mesh)
    })
    const generator = new PMREMGenerator(gl)
    const target = generator.fromScene(room, 0.03)
    scene.environment = target.texture
    generator.dispose()
    return () => {
      scene.environment = null
      target.dispose()
    }
  }, [gl, scene])

  return null
}

function pose(progress, width, compact) {
  const hero = compact ? { x: 0, y: -1.55, scale: 0.62 } : { x: width * 0.235, y: 0.05, scale: 1.12 }
  const service = compact ? { x: 0, y: 1.35, scale: 0.68 } : { x: width * 0.215, y: -0.1, scale: 1.12 }
  const final = compact ? { x: 0, y: 1.9, scale: 0.5 } : { x: -width * 0.24, y: -0.35, scale: 1.05 }
  const t = progress > 7 ? clamp(progress - 7) : clamp(progress)
  const [from, to] = progress > 7 ? [service, final] : [hero, service]
  return { x: mix(from.x, to.x, t), y: mix(from.y, to.y, t), scale: mix(from.scale, to.scale, t) }
}

function Rig({ children, compact }) {
  const group = useRef(null)

  useFrame(({ viewport, camera }, delta) => {
    const target = pose(stage.progress, viewport.width, compact)
    group.current.visible = Math.abs(stage.lift) < 1.25
    group.current.position.set(target.x, target.y + stage.lift * viewport.height, 0)
    group.current.scale.setScalar(target.scale)
    const ease = 1 - Math.exp(-delta * 3)
    camera.position.x += (stage.pointerX * 0.35 - camera.position.x) * ease
    camera.position.y += (0.9 - stage.pointerY * 0.2 - camera.position.y) * ease
    camera.lookAt(0, 0, 0)
  })

  return <group ref={group}>{children}</group>
}

function Content({ light }) {
  const compact = useThree((state) => state.size.width < 900)

  useEffect(() => {
    applyMaterialTheme(light)
  }, [light])

  return (
    <>
      <Studio />
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 6, 8]} intensity={2} />
      <directionalLight position={[-6, 2, 3]} intensity={1.1} color="#59a7f8" />
      <ChainField key={light ? 'light' : 'dark'} light={light} />
      <Rig compact={compact}>
        <Podium light={light} />
        <GlassCube light={light} />
        <Models />
        <Reveal light={light} />
      </Rig>
    </>
  )
}

export default function Scene({ light }) {
  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      camera={{ fov: 35, position: [0, 0.9, 11] }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => { gl.localClippingEnabled = true }}
    >
      <Content light={light} />
    </Canvas>
  )
}
