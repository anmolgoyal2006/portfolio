import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { PointLight } from 'three'
import { Environment, Lightformer } from '@react-three/drei'
import { sceneState } from './sceneState'

export default function LightingRig({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const blueRef = useRef<PointLight>(null!)
  const violetRef = useRef<PointLight>(null!)
  const cursor = useRef({ x: 0, y: 0 })

  useFrame(() => {
    if (reducedMotion) return
    cursor.current.x += (sceneState.pointerX * 5 - cursor.current.x) * 0.06
    cursor.current.y += (sceneState.pointerY * 3.5 - cursor.current.y) * 0.06
    if (blueRef.current) blueRef.current.position.set(cursor.current.x + 2, cursor.current.y + 1.2, 4)
    if (violetRef.current) violetRef.current.position.set(-cursor.current.x * 0.6, -cursor.current.y, 5)
  })

  return (
    <>
      <ambientLight intensity={0.18} color="#c9c6dc" />
      <directionalLight position={[6, 7, 5]} intensity={1.35} color="#f4f2ff" />
      <directionalLight position={[-5, -2, 4]} intensity={0.35} color="#6c4dff" />
      <pointLight ref={blueRef} position={[2, 1, 4]} distance={16} intensity={18} color="#3b82ff" />
      <pointLight ref={violetRef} position={[-2, -1, 5]} distance={14} intensity={10} color="#6c4dff" />
      <pointLight position={[3.2, 1.8, 1]} distance={6} intensity={4} color="#ff7a3d" />
      <Environment resolution={128} environmentIntensity={0.85}>
        <Lightformer form="rect" intensity={3.2} color="#3b82ff" position={[0, 3, -4]} scale={[10, 3, 1]} />
        <Lightformer form="circle" intensity={2.2} color="#6c4dff" position={[-5, 1, 2]} scale={3} />
        <Lightformer form="rect" intensity={1.2} color="#ff7a3d" position={[5, -2, 1]} scale={[2, 2, 1]} />
        <Lightformer form="rect" intensity={1.4} color="#ffffff" position={[0, 6, 2]} scale={[8, 1, 1]} />
      </Environment>
    </>
  )
}
