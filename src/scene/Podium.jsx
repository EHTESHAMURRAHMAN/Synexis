import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { smooth, stage } from './stage.js'

export default function Podium({ light }) {
  const root = useRef(null)

  useFrame(() => {
    const shown = smooth(0.15, 0.6, stage.progress)
    root.current.visible = shown > 0.01
    root.current.scale.setScalar(Math.max(0.01, shown))
  })

  return (
    <group ref={root} position={[0, -1.55, 0]}>
      <mesh position={[0, -0.08, 0]}>
        <cylinderGeometry args={[2, 2, 0.14, 128]} />
        <meshStandardMaterial color={light ? '#c9ddfb' : '#052a6e'} metalness={0.15} roughness={0.35} />
      </mesh>
      <mesh position={[0, -0.01, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2, 0.012, 8, 160]} />
        <meshBasicMaterial color={light ? '#3f86ee' : '#9cc8ff'} />
      </mesh>
    </group>
  )
}
