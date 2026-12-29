import { useMemo } from 'react'
import { CatmullRomCurve3, ExtrudeGeometry, Quaternion, Shape, TubeGeometry, Vector3 } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { markPaths, markPixels } from '../data/logoPaths.js'
import { materials as m } from './materials.js'

const up = new Vector3(0, 1, 0)
const loader = new SVGLoader()

const shapesOf = (d) =>
  loader
    .parse(`<svg xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="${d}"/></svg>`)
    .paths.flatMap((path) => path.toShapes())

function roundedShape(width, height, radius) {
  const x = width / 2
  const y = height / 2
  const shape = new Shape()
  shape.moveTo(-x + radius, -y)
  shape.lineTo(x - radius, -y)
  shape.absarc(x - radius, -y + radius, radius, -Math.PI / 2, 0)
  shape.lineTo(x, y - radius)
  shape.absarc(x - radius, y - radius, radius, 0, Math.PI / 2)
  shape.lineTo(-x + radius, y)
  shape.absarc(-x + radius, y - radius, radius, Math.PI / 2, Math.PI)
  shape.lineTo(-x, -y + radius)
  shape.absarc(-x + radius, -y + radius, radius, Math.PI, Math.PI * 1.5)
  return shape
}

export function Block({ size, radius = 0.1, material, ...props }) {
  const [width, height, depth] = size
  const geometry = useMemo(() => new RoundedBoxGeometry(width, height, depth, 5, radius), [width, height, depth, radius])
  return <mesh geometry={geometry} material={material} {...props} />
}

export function Plate({ size, radius = 0.14, material, ...props }) {
  const [width, height, depth] = size
  const geometry = useMemo(() => {
    const bevel = Math.min(0.02, depth / 4)
    const body = new ExtrudeGeometry(roundedShape(width - bevel * 2, height - bevel * 2, radius), {
      depth: depth - bevel * 2,
      bevelSize: bevel,
      bevelThickness: bevel,
      bevelSegments: 4,
      curveSegments: 16
    })
    return body.translate(0, 0, bevel - depth / 2)
  }, [width, height, depth, radius])
  return <mesh geometry={geometry} material={material} {...props} />
}

export function Outline({ size, radius = 0.14, thickness = 0.014, material = m.neon, ...props }) {
  const [width, height] = size
  const geometry = useMemo(() => {
    const points = roundedShape(width, height, radius).getSpacedPoints(160).slice(0, -1).map((p) => new Vector3(p.x, p.y, 0))
    return new TubeGeometry(new CatmullRomCurve3(points, true), 260, thickness, 8, true)
  }, [width, height, radius, thickness])
  return <mesh geometry={geometry} material={material} {...props} />
}

export function Rod({ from, to, radius = 0.03, material }) {
  const { position, quaternion, length } = useMemo(() => {
    const a = new Vector3(...from)
    const b = new Vector3(...to)
    const direction = b.clone().sub(a)
    return {
      position: a.clone().add(b).multiplyScalar(0.5),
      quaternion: new Quaternion().setFromUnitVectors(up, direction.clone().normalize()),
      length: direction.length()
    }
  }, [from, to])
  return (
    <mesh position={position} quaternion={quaternion} material={material}>
      <capsuleGeometry args={[radius, length, 6, 12]} />
    </mesh>
  )
}

const bitcoin = 'M-22-30H6C18-30 24-24 24-15C24-8 20-3 14-1C22 1 27 7 27 14C27 24 19 30 7 30H-22ZM-10-20V-5H5C10-5 12-8 12-12.5C12-17 10-20 5-20ZM-10 4V20H6C12 20 15 17 15 12C15 7 12 4 6 4Z'
const ticks = ['M-11-39h7v10h-7z', 'M1-39h7v10H1z', 'M-11 29h7v10h-7z', 'M1 29h7v10H1z']
const coinShapes = [bitcoin, ...ticks].flatMap(shapesOf)
const coinDepth = { depth: 10, bevelEnabled: true, bevelSize: 1, bevelThickness: 1.5, bevelSegments: 2, curveSegments: 12 }

export function Coin({ radius = 0.6, variant = 'gold', ...props }) {
  const gold = variant === 'gold'
  const scale = radius / 72
  return (
    <group {...props}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={gold ? m.gold : m.azure}>
        <cylinderGeometry args={[radius, radius, radius * 0.2, 64]} />
      </mesh>
      <mesh material={gold ? m.amber : m.cyan} position={[0, 0, radius * 0.1]}>
        <torusGeometry args={[radius * 0.88, radius * 0.045, 12, 64]} />
      </mesh>
      <mesh material={gold ? m.amber : m.cyan} position={[0, 0, -radius * 0.1]}>
        <torusGeometry args={[radius * 0.88, radius * 0.045, 12, 64]} />
      </mesh>
      {gold ? (
        <mesh scale={[scale, -scale, scale]} position={[0, 0, radius * 0.07]} material={m.ice}>
          <extrudeGeometry args={[coinShapes, coinDepth]} />
        </mesh>
      ) : (
        <mesh scale={[0.62, 1, 0.25]} position={[0, 0, radius * 0.12]} material={m.ice}>
          <octahedronGeometry args={[radius * 0.62]} />
        </mesh>
      )}
    </group>
  )
}

const markShapes = { top: shapesOf(markPaths.top), main: shapesOf(markPaths.main), side: shapesOf(markPaths.side) }
const markDepth = { depth: 70, bevelEnabled: true, bevelThickness: 8, bevelSize: 4, bevelSegments: 3, curveSegments: 24 }

export function Emblem({ size = 1.72, thickness = 1, tones, ...props }) {
  const scale = size / 860
  return (
    <group {...props}>
      <group scale={[scale, -scale, scale * thickness]} position={[-450 * scale, 470 * scale, -35 * scale * thickness]}>
        {['top', 'main', 'side'].map((part) => (
          <mesh key={part} material={tones[part]}>
            <extrudeGeometry args={[markShapes[part], markDepth]} />
          </mesh>
        ))}
        {markPixels.map(([x, y, w, h]) => (
          <mesh key={`${x}-${y}`} position={[x + w / 2, y + h / 2, 35]} material={tones.pixel}>
            <boxGeometry args={[w, h, 50]} />
          </mesh>
        ))}
      </group>
    </group>
  )
}
