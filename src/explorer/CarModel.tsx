import { createContext, useContext, useLayoutEffect, useMemo, useRef, type ReactNode } from 'react'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { Outlines } from '@react-three/drei'
import * as THREE from 'three'
import { componentById, systems } from '../data/components'
import { track } from '../lib/analytics'
import { anchorOf, instances, WHEEL_Y, type Inst } from './layout'
import { explorerStore, openPart, type Mode } from './state'

export const ACCENT = '#ff5b1f'
const accent = new THREE.Color(ACCENT)
const noRaycast = () => null
const meshRaycast = THREE.Mesh.prototype.raycast
const damp = (a: number, b: number, l: number, dt: number) => THREE.MathUtils.damp(a, b, l, dt)

/* ---------------------------------------------------------------- */
/* Общие значения анимации: explode 0…1 и прозрачность кузова          */
/* ---------------------------------------------------------------- */
const anim = { explode: 0, body: 1 }
const bodyTarget: Record<Mode, number> = { exterior: 1, xray: 0.1, exploded: 0, focus: 0.05, repair: 0.08 }

type PartState = { active: boolean; pickable: boolean }
const PartCtx = createContext<PartState>({ active: false, pickable: true })

type MProps = { children: ReactNode; color: string; metal?: number; rough?: number; position?: [number, number, number]; rotation?: [number, number, number]; scale?: number | [number, number, number] }

/** Меш детали: материал с управляемой прозрачностью и подсветкой, контур при наведении */
function M({ children, color, metal = 0.55, rough = 0.45, ...rest }: MProps) {
  const { active, pickable } = useContext(PartCtx)
  return (
    <mesh {...rest} raycast={pickable ? meshRaycast : noRaycast}>
      {children}
      <meshStandardMaterial color={color} metalness={metal} roughness={rough} emissive={accent} emissiveIntensity={0} />
      {active && <Outlines screenspace thickness={0.012} color={ACCENT} />}
    </mesh>
  )
}

/* ---------------------------------------------------------------- */
/* Геометрия деталей                                                  */
/* ---------------------------------------------------------------- */
const rotX: [number, number, number] = [Math.PI / 2, 0, 0] // ось цилиндра → z
const rotZ: [number, number, number] = [0, 0, Math.PI / 2] // ось цилиндра → x

// Общие геометрии создаются один раз на все экземпляры
let helixGeo: THREE.TubeGeometry | null = null
function helix() {
  if (helixGeo) return helixGeo
  const pts: THREE.Vector3[] = []
  const turns = 6, radius = 0.075, height = 0.3
  const n = turns * 24
  for (let i = 0; i <= n; i++) {
    const a = (i / 24) * Math.PI * 2
    pts.push(new THREE.Vector3(Math.cos(a) * radius, (i / n) * height - height / 2, Math.sin(a) * radius))
  }
  helixGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 2, 0.011, 6, false)
  return helixGeo
}
let beltGeo: THREE.TubeGeometry | null = null
function belt() {
  if (beltGeo) return beltGeo
  // замкнутая петля в плоскости yz вокруг шкивов коленвала и двух распредвалов
  const pts = [
    [0, -0.27, 0], [0, -0.2, 0.09], [0, 0.18, 0.2], [0, 0.29, 0.13], [0, 0.29, -0.13], [0, 0.18, -0.2], [0, -0.2, -0.09],
  ].map(([x, y, z]) => new THREE.Vector3(x, y, z))
  beltGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true, 'centripetal'), 80, 0.014, 6, true)
  return beltGeo
}

function Geometry({ inst }: { inst: Inst }) {
  const ctx = useContext(PartCtx)
  const s = inst.side ?? 1
  switch (inst.id) {
    case 'engine':
      return (
        <>
          <M color="#5d636b" metal={0.75} rough={0.42}><boxGeometry args={[0.66, 0.36, 0.46]} /></M>
          <M color="#3a3f46" metal={0.6} rough={0.4} position={[0, 0.24, 0]}><boxGeometry args={[0.7, 0.12, 0.42]} /></M>
          <M color="#1f2226" metal={0.3} rough={0.55} position={[0, 0.325, 0]}><boxGeometry args={[0.62, 0.05, 0.3]} /></M>
          <M color="#4a5058" metal={0.7} rough={0.5} position={[0, -0.22, 0]}><boxGeometry args={[0.6, 0.08, 0.4]} /></M>
        </>
      )
    case 'pistons':
      return (
        <>
          {[-0.21, -0.07, 0.07, 0.21].map((x, i) => (
            <group key={x} position={[x, i % 2 ? -0.05 : 0.03, 0]}>
              <M color="#c3c8cf" metal={0.92} rough={0.22}><cylinderGeometry args={[0.058, 0.058, 0.09, 24]} /></M>
              <M color="#8d939b" metal={0.85} rough={0.3} position={[0, -0.12, 0]}><boxGeometry args={[0.022, 0.17, 0.03]} /></M>
            </group>
          ))}
        </>
      )
    case 'crankshaft':
      return (
        <>
          <M color="#8f959d" metal={0.9} rough={0.3} rotation={rotZ}><cylinderGeometry args={[0.028, 0.028, 0.86, 16]} /></M>
          {[-0.21, -0.07, 0.07, 0.21].map((x, i) => (
            <M key={x} color="#6e747c" metal={0.85} rough={0.35} position={[x, i % 2 ? -0.04 : 0.04, 0]}><boxGeometry args={[0.03, 0.12, 0.08]} /></M>
          ))}
          <M color="#3d4248" metal={0.8} rough={0.4} position={[-0.42, 0, 0]} rotation={rotZ}><cylinderGeometry args={[0.13, 0.13, 0.035, 32]} /></M>
        </>
      )
    case 'turbo':
      return (
        <>
          <M color="#a8743f" metal={0.85} rough={0.38} rotation={[0, 0, 0]}><torusGeometry args={[0.075, 0.045, 14, 32]} /></M>
          <M color="#9aa0a8" metal={0.9} rough={0.3} position={[0, 0, 0.07]} rotation={rotX}><cylinderGeometry args={[0.05, 0.065, 0.08, 24]} /></M>
          <M color="#8a5e33" metal={0.85} rough={0.4} position={[0, 0, -0.07]} rotation={rotX}><cylinderGeometry args={[0.06, 0.05, 0.07, 24]} /></M>
        </>
      )
    case 'timing':
      return (
        <>
          <mesh geometry={belt()} raycast={ctx.pickable ? meshRaycast : noRaycast}>
            <meshStandardMaterial color="#1c1d20" roughness={0.85} metalness={0.1} emissive={accent} emissiveIntensity={0} />
            {ctx.active && <Outlines screenspace thickness={0.012} color={ACCENT} />}
          </mesh>
          <M color="#a3a9b1" metal={0.9} rough={0.3} position={[0, -0.25, 0]} rotation={rotZ}><cylinderGeometry args={[0.05, 0.05, 0.035, 24]} /></M>
          <M color="#a3a9b1" metal={0.9} rough={0.3} position={[0, 0.22, 0.13]} rotation={rotZ}><cylinderGeometry args={[0.075, 0.075, 0.035, 28]} /></M>
          <M color="#a3a9b1" metal={0.9} rough={0.3} position={[0, 0.22, -0.13]} rotation={rotZ}><cylinderGeometry args={[0.075, 0.075, 0.035, 28]} /></M>
        </>
      )
    case 'oilFilter':
      return <M color="#2f63b4" metal={0.5} rough={0.35}><cylinderGeometry args={[0.045, 0.045, 0.11, 24]} /></M>
    case 'airFilter':
      return (
        <>
          <M color="#26292e" metal={0.2} rough={0.7}><boxGeometry args={[0.3, 0.1, 0.24]} /></M>
          <M color="#2d3136" metal={0.2} rough={0.7} position={[-0.24, -0.02, 0.05]} rotation={rotZ}><cylinderGeometry args={[0.045, 0.045, 0.2, 16]} /></M>
        </>
      )
    case 'gearbox':
      if (inst.variant === 'driveline')
        return (
          <>
            <M color="#6c7279" metal={0.85} rough={0.35} rotation={rotZ}><cylinderGeometry args={[0.03, 0.03, 1.6, 12]} /></M>
            <M color="#5a6068" metal={0.8} rough={0.4} position={[-0.88, -0.02, 0]}><sphereGeometry args={[0.12, 24, 16]} /></M>
            <M color="#6c7279" metal={0.85} rough={0.35} position={[-0.88, -0.04, 0]} rotation={rotX}><cylinderGeometry args={[0.025, 0.025, 1.3, 12]} /></M>
          </>
        )
      return (
        <>
          <M color="#7c8289" metal={0.8} rough={0.38} rotation={[0, 0, -Math.PI / 2]}><cylinderGeometry args={[0.2, 0.12, 0.6, 28]} /></M>
          <M color="#5f656d" metal={0.75} rough={0.45} position={[-0.1, -0.12, 0]}><boxGeometry args={[0.3, 0.08, 0.22]} /></M>
        </>
      )
    case 'clutch':
      return (
        <>
          <M color="#6d5a4a" metal={0.4} rough={0.7} rotation={rotZ}><cylinderGeometry args={[0.19, 0.19, 0.035, 36]} /></M>
          <M color="#a3a9b1" metal={0.9} rough={0.3} position={[-0.03, 0, 0]} rotation={rotZ}><cylinderGeometry args={[0.15, 0.17, 0.03, 36]} /></M>
        </>
      )
    case 'radiator':
      return (
        <>
          <M color="#3c4148" metal={0.7} rough={0.45}><boxGeometry args={[0.05, 0.42, 1.18]} /></M>
          <M color="#2a2e33" metal={0.4} rough={0.6} position={[-0.05, 0, 0]} rotation={rotZ}><cylinderGeometry args={[0.16, 0.16, 0.05, 28]} /></M>
        </>
      )
    case 'ac':
      if (inst.variant === 'condenser') return <M color="#2c3137" metal={0.7} rough={0.5}><boxGeometry args={[0.022, 0.38, 1.12]} /></M>
      return <M color="#8b9199" metal={0.85} rough={0.35} rotation={rotZ}><cylinderGeometry args={[0.065, 0.065, 0.17, 24]} /></M>
    case 'battery':
      return (
        <>
          <M color="#1e2023" metal={0.1} rough={0.75}><boxGeometry args={[0.26, 0.19, 0.17]} /></M>
          <M color="#cf3b2b" metal={0.4} rough={0.4} position={[0.08, 0.11, 0.05]}><cylinderGeometry args={[0.016, 0.016, 0.03, 12]} /></M>
          <M color="#2a2a2a" metal={0.4} rough={0.4} position={[-0.08, 0.11, 0.05]}><cylinderGeometry args={[0.016, 0.016, 0.03, 12]} /></M>
        </>
      )
    case 'alternator':
      return (
        <>
          <M color="#a5abb2" metal={0.9} rough={0.3} rotation={rotZ}><cylinderGeometry args={[0.07, 0.07, 0.14, 24]} /></M>
          <M color="#4a4f56" metal={0.6} rough={0.4} position={[0.09, 0, 0]} rotation={rotZ}><cylinderGeometry args={[0.03, 0.03, 0.04, 16]} /></M>
        </>
      )
    case 'starter':
      return (
        <>
          <M color="#5b6168" metal={0.8} rough={0.4} rotation={rotZ}><cylinderGeometry args={[0.05, 0.05, 0.2, 20]} /></M>
          <M color="#7a8088" metal={0.8} rough={0.4} position={[0.02, 0.06, 0]} rotation={rotZ}><cylinderGeometry args={[0.03, 0.03, 0.13, 16]} /></M>
        </>
      )
    case 'ecu':
      return (
        <>
          <M color="#3a4148" metal={0.6} rough={0.35}><boxGeometry args={[0.18, 0.045, 0.13]} /></M>
          <M color="#1b1d20" metal={0.2} rough={0.6} position={[-0.1, 0, 0]}><boxGeometry args={[0.03, 0.035, 0.09]} /></M>
        </>
      )
    case 'steeringRack':
      return (
        <>
          <M color="#8b9199" metal={0.85} rough={0.35} rotation={rotX}><cylinderGeometry args={[0.035, 0.035, 0.78, 16]} /></M>
          <M color="#6a7078" metal={0.85} rough={0.35} position={[0.05, 0, 0.5]} rotation={[Math.PI / 2, 0, 0.2]}><cylinderGeometry args={[0.014, 0.014, 0.3, 10]} /></M>
          <M color="#6a7078" metal={0.85} rough={0.35} position={[0.05, 0, -0.5]} rotation={[Math.PI / 2, 0, -0.2]}><cylinderGeometry args={[0.014, 0.014, 0.3, 10]} /></M>
          <M color="#2b2e33" metal={0.3} rough={0.6} position={[-0.05, 0.12, 0.18]} rotation={[0.3, 0, -0.9]}><cylinderGeometry args={[0.02, 0.02, 0.32, 10]} /></M>
        </>
      )
    case 'fuel':
      if (inst.variant === 'line')
        return (
          <>
            <M color="#9aa0a8" metal={0.9} rough={0.3} rotation={rotZ}><cylinderGeometry args={[0.01, 0.01, 1.9, 8]} /></M>
            <M color="#9aa0a8" metal={0.9} rough={0.3} position={[0, 0, 0.03]} rotation={rotZ}><cylinderGeometry args={[0.008, 0.008, 1.9, 8]} /></M>
          </>
        )
      return (
        <>
          <M color="#3b3f45" metal={0.5} rough={0.55}><boxGeometry args={[0.5, 0.2, 0.74]} /></M>
          <M color="#5b6169" metal={0.7} rough={0.4} position={[0.05, 0.12, 0.2]}><cylinderGeometry args={[0.06, 0.06, 0.04, 20]} /></M>
        </>
      )
    case 'exhaust':
      return (
        <>
          <M color="#8f8577" metal={0.8} rough={0.45} rotation={rotZ}><cylinderGeometry args={[0.03, 0.03, 2.9, 12]} /></M>
          <M color="#857a6b" metal={0.8} rough={0.45} position={[0.85, -0.01, 0]} rotation={rotZ}><cylinderGeometry args={[0.07, 0.07, 0.3, 20]} /></M>
          <M color="#7b7163" metal={0.75} rough={0.5} position={[-1.45, 0.03, 0]}><boxGeometry args={[0.42, 0.13, 0.3]} /></M>
          <M color="#a39a8d" metal={0.9} rough={0.3} position={[-1.72, 0.02, 0.06]} rotation={rotZ}><cylinderGeometry args={[0.035, 0.035, 0.14, 16]} /></M>
        </>
      )
    case 'tire':
      return <M color="#141517" metal={0} rough={0.92}><torusGeometry args={[0.27, 0.078, 18, 48]} /></M>
    case 'wheel':
      return (
        <group rotation={[0, s < 0 ? Math.PI : 0, 0]}>
          <M color="#c4c9d0" metal={1} rough={0.24} rotation={rotX}><cylinderGeometry args={[0.215, 0.215, 0.13, 40, 1, true]} /></M>
          {[0, 1, 2, 3, 4].map((i) => (
            <M key={i} color="#d2d6dc" metal={1} rough={0.22} position={[0, 0, 0.06]} rotation={[0, 0, (i / 5) * Math.PI * 2]}>
              <boxGeometry args={[0.035, 0.4, 0.02]} />
            </M>
          ))}
          <M color="#2b2e33" metal={0.8} rough={0.4} position={[0, 0, 0.065]} rotation={rotX}><cylinderGeometry args={[0.04, 0.04, 0.02, 20]} /></M>
        </group>
      )
    case 'brakeDisc':
      return <M color="#9ba0a6" metal={0.9} rough={0.38} rotation={rotX}><cylinderGeometry args={[0.18, 0.18, 0.026, 40]} /></M>
    case 'brakePads':
      return (
        <>
          <M color="#4a4038" metal={0.2} rough={0.85} position={[0, 0, 0.026]}><boxGeometry args={[0.1, 0.06, 0.016]} /></M>
          <M color="#4a4038" metal={0.2} rough={0.85} position={[0, 0, -0.026]}><boxGeometry args={[0.1, 0.06, 0.016]} /></M>
        </>
      )
    case 'caliper':
      return <M color="#c8371d" metal={0.5} rough={0.35}><boxGeometry args={[0.13, 0.09, 0.1]} /></M>
    case 'shock':
      return (
        <>
          <M color="#e0a43a" metal={0.6} rough={0.35} position={[0, -0.06, 0]}><cylinderGeometry args={[0.032, 0.032, 0.34, 16]} /></M>
          <M color="#d9dde2" metal={1} rough={0.15} position={[0, 0.16, 0]}><cylinderGeometry args={[0.012, 0.012, 0.16, 10]} /></M>
        </>
      )
    case 'spring':
      return (
        <mesh geometry={helix()} raycast={ctx.pickable ? meshRaycast : noRaycast}>
          <meshStandardMaterial color="#5f8fd6" metalness={0.6} roughness={0.35} emissive={accent} emissiveIntensity={0} />
          {ctx.active && <Outlines screenspace thickness={0.012} color={ACCENT} />}
        </mesh>
      )
    case 'controlArm':
      return (
        <>
          <M color="#4b5057" metal={0.75} rough={0.45} position={[0.09, 0, 0]} rotation={[Math.PI / 2, 0, -0.55 * s]}><cylinderGeometry args={[0.018, 0.018, 0.4, 10]} /></M>
          <M color="#4b5057" metal={0.75} rough={0.45} position={[-0.09, 0, 0]} rotation={[Math.PI / 2, 0, 0.55 * s]}><cylinderGeometry args={[0.018, 0.018, 0.4, 10]} /></M>
          <M color="#2a2d31" metal={0.4} rough={0.6} position={[0, 0.02, 0.17 * s]}><sphereGeometry args={[0.03, 16, 12]} /></M>
        </>
      )
    default:
      return null
  }
}

/* ---------------------------------------------------------------- */
/* Деталь: позиция, Exploded View, hover-масштаб, прозрачность        */
/* ---------------------------------------------------------------- */
function Part({ inst, interactive }: { inst: Inst; interactive: boolean }) {
  const ref = useRef<THREE.Group>(null)
  const mats = useRef<THREE.MeshStandardMaterial[]>([])
  const comp = componentById(inst.id)!
  const hovered = explorerStore.use((s) => s.hovered)
  const preview = explorerStore.use((s) => s.preview)
  const selected = explorerStore.use((s) => s.selected)
  const mode = explorerStore.use((s) => s.mode)
  const system = explorerStore.use((s) => s.system)
  const { invalidate } = useThree()

  const active = hovered === inst.id || preview === inst.id || selected === inst.id
  const focusOut = mode === 'focus' && system !== comp.system
  const someoneActive = (hovered ?? preview ?? selected) !== null
  let dim = focusOut ? 0.07 : someoneActive && !active && mode !== 'exterior' ? 0.28 : 1
  // корпус двигателя полупрозрачен внутри кузова, чтобы были видны поршни и коленвал
  if (inst.id === 'engine' && mode !== 'exterior' && !active) dim = Math.min(dim, 0.38)
  const pickable = interactive && !focusOut
  const sysColor = useMemo(() => new THREE.Color(systems.find((x) => x.id === comp.system)!.color), [comp.system])
  const emissive = active ? 0.3 : mode === 'repair' && comp.serviceable ? 0.16 : mode === 'focus' && !focusOut ? 0.12 : 0

  useLayoutEffect(() => {
    const list: THREE.MeshStandardMaterial[] = []
    ref.current?.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined
      if (m && 'emissiveIntensity' in m && !(o as THREE.Mesh).userData.outline && m.type === 'MeshStandardMaterial') list.push(m)
    })
    mats.current = list
  })

  useFrame((_, dt) => {
    const g = ref.current
    if (!g) return
    let moving = false
    const k = anim.explode
    const tx = inst.pos[0] + inst.explode[0] * k
    const ty = inst.pos[1] + inst.explode[1] * k
    const tz = inst.pos[2] + inst.explode[2] * k
    g.position.set(tx, ty, tz)
    const ts = active ? 1.07 : 1
    const sc = damp(g.scale.x, ts, 10, dt)
    if (Math.abs(sc - ts) > 0.001) moving = true
    g.scale.setScalar(sc)
    for (const m of mats.current) {
      const op = damp(m.opacity, dim, 8, dt)
      if (Math.abs(op - dim) > 0.004) moving = true
      m.opacity = op
      const transparent = op < 0.995
      if (m.transparent !== transparent) {
        m.transparent = transparent
        m.depthWrite = !transparent || op > 0.6
        m.needsUpdate = true
      }
      const target = emissive
      const ei = damp(m.emissiveIntensity, target, 10, dt)
      if (Math.abs(ei - target) > 0.004) moving = true
      m.emissiveIntensity = ei
      m.emissive.copy(active ? accent : sysColor)
    }
    if (moving) invalidate()
  })

  const onOver = (e: ThreeEvent<PointerEvent>) => {
    if (!pickable) return
    e.stopPropagation()
    if (e.pointerType === 'touch') return
    if (explorerStore.get().hovered !== inst.id) explorerStore.set((s) => ({ ...s, hovered: inst.id }))
    document.body.style.cursor = 'pointer'
  }
  const onOut = () => {
    if (explorerStore.get().hovered === inst.id) explorerStore.set((s) => ({ ...s, hovered: null }))
    document.body.style.cursor = ''
  }
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    if (!pickable) return
    e.stopPropagation()
    // поворот камеры, а не выбор: игнорируем щелчок после перетаскивания
    if (e.delta > 6) return
    const touch = (e.nativeEvent as PointerEvent).pointerType === 'touch'
    const st = explorerStore.get()
    track('part_view', { part: inst.id })
    if (touch && st.preview !== inst.id) {
      explorerStore.set((s) => ({ ...s, preview: inst.id, hovered: null }))
      return
    }
    openPart(inst.id)
  }

  return (
    <PartCtx.Provider value={{ active, pickable }}>
      <group ref={ref} position={inst.pos} onPointerOver={interactive ? onOver : undefined} onPointerOut={interactive ? onOut : undefined} onClick={interactive ? onClick : undefined}>
        <Geometry inst={inst} />
      </group>
    </PartCtx.Provider>
  )
}

/* ---------------------------------------------------------------- */
/* Кузов: экструзия бокового профиля + стеклянный купол                */
/* ---------------------------------------------------------------- */
function bodyShape() {
  const s = new THREE.Shape()
  s.moveTo(-2.28, 0.42)
  s.lineTo(-2.31, 0.76)
  s.quadraticCurveTo(-2.3, 0.94, -2.12, 0.96)
  s.lineTo(-1.5, 0.99)
  s.lineTo(0.9, 0.99)
  s.lineTo(2.0, 0.93)
  s.quadraticCurveTo(2.34, 0.9, 2.35, 0.66)
  s.lineTo(2.31, 0.36)
  s.quadraticCurveTo(2.29, 0.26, 2.16, 0.25)
  s.lineTo(1.81, 0.25)
  s.absarc(1.38, WHEEL_Y, 0.44, -0.2, Math.PI + 0.2, false)
  s.lineTo(-0.95, 0.25)
  s.absarc(-1.38, WHEEL_Y, 0.44, -0.2, Math.PI + 0.2, false)
  s.lineTo(-2.18, 0.25)
  s.quadraticCurveTo(-2.27, 0.27, -2.28, 0.42)
  return s
}
function cabinShape() {
  const s = new THREE.Shape()
  s.moveTo(-1.62, 0.97)
  s.quadraticCurveTo(-1.2, 1.3, -0.85, 1.4)
  s.quadraticCurveTo(-0.3, 1.47, 0.2, 1.42)
  s.quadraticCurveTo(0.55, 1.36, 1.02, 0.97)
  s.lineTo(-1.62, 0.97)
  return s
}
export const BODY_PROFILE = bodyShape()

function Body({ interactive }: { interactive: boolean }) {
  const mode = explorerStore.use((s) => s.mode)
  const { invalidate } = useThree()
  const group = useRef<THREE.Group>(null)
  const paint = useRef<THREE.MeshPhysicalMaterial>(null)
  const glass = useRef<THREE.MeshPhysicalMaterial>(null)
  const lines = useRef<THREE.LineBasicMaterial>(null)
  const geo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(BODY_PROFILE, { depth: 1.74, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.06, bevelSegments: 4, curveSegments: 28 })
    g.translate(0, 0, -0.87)
    return g
  }, [])
  const cabin = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(cabinShape(), { depth: 1.42, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 4, curveSegments: 24 })
    g.translate(0, 0, -0.71)
    return g
  }, [])
  const edges = useMemo(() => new THREE.EdgesGeometry(geo, 25), [geo])
  const cabinEdges = useMemo(() => new THREE.EdgesGeometry(cabin, 25), [cabin])

  useFrame((_, dt) => {
    const target = bodyTarget[mode]
    anim.body = damp(anim.body, target, 6, dt)
    const op = anim.body
    if (paint.current && glass.current && lines.current && group.current) {
      paint.current.opacity = op
      const tr = op < 0.995
      if (paint.current.transparent !== tr) {
        paint.current.transparent = tr
        paint.current.depthWrite = !tr
        paint.current.needsUpdate = true
      }
      glass.current.opacity = Math.min(0.72, op * 0.72)
      lines.current.opacity = mode === 'exterior' ? 0 : Math.max(0, 0.35 - Math.abs(op - 0.1)) * (mode === 'exploded' ? 0.4 : 1)
      group.current.visible = op > 0.01 || lines.current.opacity > 0.01
      group.current.position.y = anim.explode * 0.9
    }
    if (Math.abs(anim.body - target) > 0.003) invalidate()
  })

  // В режиме «снаружи» кузов перехватывает наведение, чтобы не выделялись скрытые детали
  const block = interactive && mode === 'exterior'
  const stop = (e: ThreeEvent<PointerEvent | MouseEvent>) => {
    e.stopPropagation()
    if (explorerStore.get().hovered) explorerStore.set((s) => ({ ...s, hovered: null }))
    document.body.style.cursor = ''
  }
  return (
    <group ref={group}>
      <mesh geometry={geo} raycast={block ? meshRaycast : noRaycast} onPointerOver={block ? stop : undefined} onPointerMove={block ? stop : undefined} onClick={block ? (e) => e.stopPropagation() : undefined}>
        <meshPhysicalMaterial ref={paint} color="#3b4148" metalness={0.7} roughness={0.26} clearcoat={1} clearcoatRoughness={0.05} envMapIntensity={1.6} />
      </mesh>
      <mesh geometry={cabin} raycast={block ? meshRaycast : noRaycast} onPointerOver={block ? stop : undefined}>
        <meshPhysicalMaterial ref={glass} color="#0a0c0f" metalness={0.2} roughness={0.05} transparent opacity={0.72} envMapIntensity={1.5} depthWrite={false} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial ref={lines} color="#9fb4c8" transparent opacity={0} depthWrite={false} />
      </lineSegments>
      <lineSegments geometry={cabinEdges}>
        <lineBasicMaterial color="#9fb4c8" transparent opacity={0.08} depthWrite={false} />
      </lineSegments>
      {/* фары и фонари */}
      {[0.62, -0.62].map((z) => (
        <mesh key={z} position={[2.37, 0.76, z]} raycast={noRaycast}>
          <boxGeometry args={[0.04, 0.05, 0.36]} />
          <meshBasicMaterial color="#e9f2ff" />
        </mesh>
      ))}
      <mesh position={[-2.35, 0.84, 0]} raycast={noRaycast}>
        <boxGeometry args={[0.03, 0.035, 1.56]} />
        <meshBasicMaterial color="#ff2a1a" />
      </mesh>
    </group>
  )
}

/* ---------------------------------------------------------------- */
/* Маркеры режима Repair                                              */
/* ---------------------------------------------------------------- */
function RepairMarkers() {
  const mode = explorerStore.use((s) => s.mode)
  const ref = useRef<THREE.Group>(null)
  const ids = useMemo(() => [...new Set(instances.map((i) => i.id))].filter((id) => componentById(id)?.serviceable), [])
  useFrame(({ clock, invalidate }) => {
    if (mode !== 'repair' || !ref.current) return
    const s = 1 + Math.sin(clock.elapsedTime * 3) * 0.18
    ref.current.children.forEach((c) => c.scale.setScalar(s))
    invalidate()
  })
  if (mode !== 'repair') return null
  return (
    <group ref={ref}>
      {ids.map((id) => {
        const a = anchorOf(id)
        const comp = componentById(id)!
        return (
          <mesh
            key={id}
            position={[a.pos[0], a.pos[1] + 0.2, a.pos[2]]}
            onClick={(e) => {
              e.stopPropagation()
              if (e.delta <= 6) openPart(id)
            }}
          >
            <sphereGeometry args={[0.028, 16, 12]} />
            <meshBasicMaterial color={comp.critical ? '#ff4d4d' : ACCENT} toneMapped={false} />
          </mesh>
        )
      })}
    </group>
  )
}

/* ---------------------------------------------------------------- */
/* Сборка                                                             */
/* ---------------------------------------------------------------- */
export function CarModel({ interactive = true, evMode = false }: { interactive?: boolean; evMode?: boolean }) {
  const mode = explorerStore.use((s) => s.mode)
  const { invalidate } = useThree()
  useFrame((_, dt) => {
    const target = mode === 'exploded' ? 1 : 0
    anim.explode = damp(anim.explode, target, 3.2, dt)
    if (Math.abs(anim.explode - target) > 0.0015) invalidate()
  })
  const list = evMode ? instances.filter((i) => !componentById(i.id)?.notForEv) : instances
  return (
    <group>
      <Body interactive={interactive} />
      {list.map((inst) => (
        <Part key={inst.key} inst={inst} interactive={interactive} />
      ))}
      {interactive && <RepairMarkers />}
    </group>
  )
}

/** Мировая позиция первого экземпляра детали с учётом Exploded View — для камеры */
export function partWorldPos(id: string): THREE.Vector3 {
  const a = anchorOf(id)
  const k = anim.explode
  return new THREE.Vector3(a.pos[0] + a.explode[0] * k, a.pos[1] + a.explode[1] * k, a.pos[2] + a.explode[2] * k)
}
