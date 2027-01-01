import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { PointLight } from 'three'

export default function LightingRig({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const blueRef = useRef<PointLight>(null!)
  const violetRef = useRef<PointLight>(null!)
  const { mouse } = useThree()
  const cursor = useRef({ x: 0, y: 0 })

  useFrame(() => {
    if (reducedMotion) return
    cursor.current.x += (mouse.x * 6 - cursor.current.x) * 0.05
    cursor.current.y += (mouse.y * 4 - cursor.current.y) * 0.05
    if (blueRef.current) {
      blueRef.current.position.set(cursor.current.x, cursor.current.y + 1, 6)
    }
    if (violetRef.current) {
      violetRef.current.position.set(-cursor.current.x * 0.8, -cursor.current.y, 8)
    }
  })

  return (
    <>
      <ambientLight intensity={0.35} color="#d7e2ea" />
      <directionalLight position={[5, 8, 6]} intensity={1.1} color="#ffffff" castShadow />
      <directionalLight position={[-6, -4, 8]} intensity={0.5} color="#8ba7b8" />
      <pointLight ref={blueRef} distance={14} intensity={1.4} color="#4488ff" />
      <pointLight ref={violetRef} distance={14} intensity={1.0} color="#8844ff" />
    </>
  )
}