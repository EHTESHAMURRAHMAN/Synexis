import { AdditiveBlending, DoubleSide, MeshBasicMaterial, MeshPhysicalMaterial, Plane, Vector3 } from 'three'

export const cutPlane = new Plane(new Vector3(0, -1, 0), 10)

const shared = { clippingPlanes: [cutPlane], side: DoubleSide }

const gloss = (color, metalness = 0.25, roughness = 0.26, emissive = '#000000') =>
  new MeshPhysicalMaterial({ ...shared, color, emissive, metalness, roughness, clearcoat: 1, clearcoatRoughness: 0.12 })

const light = (color, opacity = 1) =>
  new MeshBasicMaterial({ ...shared, color, transparent: opacity < 1, opacity, depthWrite: opacity === 1 })

export const materials = {
  blue: gloss('#0a4fd8'),
  azure: gloss('#1c86ff'),
  deep: gloss('#06298c'),
  navy: gloss('#040d3d', 0.3, 0.32),
  frame: gloss('#e9f4fe', 0.05, 0.3),
  wire: light('#9ccfff'),
  markMain: gloss('#e9f4fe', 0.05, 0.3),
  markSide: gloss('#6cc0ff', 0.1),
  ice: gloss('#e9f4fe', 0.05, 0.3),
  cyan: gloss('#6cc0ff', 0.1),
  gold: gloss('#ffb41f', 0.12, 0.24, '#7a3d00'),
  amber: gloss('#ff9408', 0.12, 0.28, '#6b2a00'),
  steel: gloss('#b9d8f5', 0.85, 0.2),
  black: gloss('#081423', 0.7, 0.28),
  green: gloss('#12cf88', 0.1),
  red: gloss('#ff4460', 0.1),
  neon: light('#9ccfff'),
  white: light('#ffffff'),
  grid: light('#59a7f8', 0.28),
  glow: light('#429bf7', 0.5),
  glass: new MeshPhysicalMaterial({
    ...shared,
    color: '#59a7f8',
    metalness: 0.1,
    roughness: 0.08,
    clearcoat: 1,
    transparent: true,
    opacity: 0.2,
    depthWrite: false
  }),
  beam: new MeshBasicMaterial({
    ...shared,
    color: '#5fafff',
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    blending: AdditiveBlending
  })
}

export function applyMaterialTheme(isLight) {
  materials.frame.color.set(isLight ? '#0a46c4' : '#e9f4fe')
  materials.wire.color.set(isLight ? '#1d66dc' : '#9ccfff')
  materials.markMain.color.set(isLight ? '#06269a' : '#e9f4fe')
  materials.markSide.color.set(isLight ? '#0a7cff' : '#6cc0ff')
}
