import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { PointLight } from 'three'
import { Environment, Lightformer } from '@react-three/drei'
import { sceneState } from './sceneState'

export default function LightingRig({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const keyRef = useRef<PointLight>(null!)
  const rimRef = useRef<PointLight>(null!)
  const cursor = useRef({ x: 0, y: 0 })

  useFrame(() => {
    if (reducedMotion) return
    cursor.current.x += (sceneState.pointerX * 4 - cursor.current.x) * 0.05
    cursor.current.y += (sceneState.pointerY * 2.5 - cursor.current.y) * 0.05
    if (keyRef.current) keyRef.current.position.set(cursor.current.x + 3, cursor.current.y + 1.5, 4.5)
    if (rimRef.current) rimRef.current.position.set(-cursor.current.x * 0.5 + 1.5, -cursor.current.y - 1, -2.5)
  })

  return (
    <>
      <ambientLight intensity={0.22} color="#cbd5e1" />
      <directionalLight position={[6, 7, 5]} intensity={1.45} color="#f8fafc" />
      <directionalLight position={[-5, -2, 3]} intensity={0.4} color="#60a5fa" />
      <pointLight ref={keyRef} position={[3, 1.5, 4.5]} distance={18} intensity={16} color="#3b82f6" />
      <pointLight ref={rimRef} position={[1.5, -1, -2.5]} distance={14} intensity={9} color="#93c5fd" />
      <Environment resolution={128} environmentIntensity={0.85}>
        <Lightformer form="rect" intensity={3.0} color="#3b82f6" position={[2, 3, -4]} scale={[10, 3, 1]} />
        <Lightformer form="circle" intensity={2.2} color="#93c5fd" position={[-4, 1.5, 2]} scale={3} />
        <Lightformer form="rect" intensity={1.1} color="#e2e8f0" position={[5, -2, 2]} scale={[3, 2, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#ffffff" position={[0, 6, 2]} scale={[8, 1, 1]} />
      </Environment>
    </>
  )
}
