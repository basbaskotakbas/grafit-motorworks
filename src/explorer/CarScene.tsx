import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, OrbitControls, PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { CarModel, partWorldPos } from './CarModel'
import { explorerStore, type View } from './state'

const TARGET = new THREE.Vector3(0.1, 0.5, 0)
const VIEWS: Record<View, [number, number, number]> = {
  iso: [4.4, 2.3, 4.7],
  front: [6.4, 1.1, 0.001],
  back: [-6.4, 1.3, 0.001],
  top: [0.001, 7.4, 0.002],
  side: [0, 1.1, 6.8],
}

/** Плавные перелёты камеры между ракурсами и к выбранной детали */
function CameraRig() {
  const { camera, controls, invalidate, size } = useThree() as unknown as {
    camera: THREE.PerspectiveCamera
    controls: OrbitControlsImpl | null
    invalidate: () => void
    size: { width: number }
  }
  const view = explorerStore.use((s) => s.view)
  const focus = explorerStore.use((s) => s.focusPart)
  const goal = useRef<{ pos: THREE.Vector3; target: THREE.Vector3 } | null>(null)
  const narrow = size.width < 640

  useEffect(() => {
    const p = new THREE.Vector3(...VIEWS[view.name])
    if (narrow) p.multiplyScalar(1.35)
    goal.current = { pos: p, target: TARGET.clone() }
    invalidate()
  }, [view, invalidate, narrow])

  useEffect(() => {
    if (!focus) return
    const target = partWorldPos(focus.id)
    const dir = camera.position.clone().sub(target).normalize()
    if (dir.y < 0.15) dir.y = 0.25
    dir.normalize()
    goal.current = { pos: target.clone().add(dir.multiplyScalar(narrow ? 3.2 : 2.3)), target }
    invalidate()
  }, [focus, camera, invalidate, narrow])

  // пользователь начал вращать — отменяем автоматический перелёт
  useEffect(() => {
    if (!controls) return
    const cancel = () => (goal.current = null)
    controls.addEventListener('start', cancel)
    return () => controls.removeEventListener('start', cancel)
  }, [controls])

  useFrame((_, dt) => {
    const g = goal.current
    if (!g || !controls) return
    const a = 1 - Math.exp(-dt * 4)
    camera.position.lerp(g.pos, a)
    controls.target.lerp(g.target, a)
    controls.update()
    if (camera.position.distanceTo(g.pos) < 0.01 && controls.target.distanceTo(g.target) < 0.01) goal.current = null
    invalidate()
  })
  return null
}

/** Медленный автоповорот для тизера на главной; угол задаётся прокруткой */
function TeaserRig({ progress }: { progress: React.RefObject<number> }) {
  const { camera, invalidate } = useThree()
  useEffect(() => {
    const on = () => invalidate()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [invalidate])
  useFrame(() => {
    const p = progress.current ?? 0
    const a = 0.75 + p * 1.6
    const r = 6.2
    const want = new THREE.Vector3(Math.sin(a) * r, 1.8 + p * 0.6, Math.cos(a) * r)
    camera.position.lerp(want, 0.08)
    camera.lookAt(TARGET)
    if (camera.position.distanceTo(want) > 0.002) invalidate()
  })
  return null
}

export type SceneProps = { teaser?: boolean; progress?: React.RefObject<number>; evMode?: boolean; onReady?: () => void }

export default function CarScene({ teaser = false, progress, evMode = false, onReady }: SceneProps) {
  const [dpr, setDpr] = useState(1.5)
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, dpr]}
      camera={{ position: teaser ? [5, 2, 4] : VIEWS.iso, fov: 34, near: 0.1, far: 60 }}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
        onReady?.()
      }}
      onPointerMissed={() => explorerStore.set((s) => (s.preview ? { ...s, preview: null } : s))}
      style={{ touchAction: 'none' }}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.75)} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 6, 3]} intensity={1.6} />
      <directionalLight position={[-5, 3, -4]} intensity={0.6} color="#9fb4c8" />
      <spotLight position={[0, 6, 0]} angle={0.6} penumbra={1} intensity={18} color="#ffffff" distance={14} />
      {/* локальное окружение из световых панелей: без загрузки HDR из сети */}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 5, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={2} position={[6, 1.5, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[10, 1.2, 1]} />
        <Lightformer form="rect" intensity={2} position={[-6, 1.5, 0]} rotation={[0, Math.PI / 2, 0]} scale={[10, 1.2, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[0, 2, 6]} rotation={[0, Math.PI, 0]} scale={[10, 1, 1]} />
        <Lightformer form="rect" intensity={0.8} color="#ff7a45" position={[0, 1, -6]} scale={[6, 0.5, 1]} />
      </Environment>
      <CarModel interactive={!teaser} evMode={evMode} />
      <ContactShadows position={[0, 0.001, 0]} opacity={0.55} scale={9} blur={2.6} far={2} resolution={512} frames={1} color="#000000" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} raycast={() => null}>
        <ringGeometry args={[3.1, 3.12, 96]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.07} />
      </mesh>
      {teaser && progress ? (
        <TeaserRig progress={progress} />
      ) : (
        <>
          <OrbitControls makeDefault target={TARGET} enableDamping dampingFactor={0.08} minDistance={1.6} maxDistance={12} maxPolarAngle={Math.PI / 2 - 0.04} enablePan={false} />
          <CameraRig />
        </>
      )}
    </Canvas>
  )
}
