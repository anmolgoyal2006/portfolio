import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

export default function FloatingGeometry({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const groupRef = useRef<THREE.Group>(null!)
  const { mouse } = useThree()
  const tilt = useRef({ x: 0, y: 0 })
  const objects = useRef<Array<THREE.Mesh | null>>([])

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime
    tilt.current.x += (mouse.x * 0.5 - tilt.current.x) * 0.03
    tilt.current.y += (mouse.y * 0.5 - tilt.current.y) * 0.03

    if (groupRef.current) {
      groupRef.current.rotation.y = tilt.current.x * 0.3
      groupRef.current.rotation.x = tilt.current.y * 0.2
    }
    if (!reducedMotion) {
      objects.current.forEach((object, index) => {
        if (!object) return
        object.rotation.x += delta * (0.08 + index * 0.02)
        object.rotation.y += delta * (0.1 + index * 0.015)
        object.position.y = [1, -1, 3.5, -3, -1.5, 0][index] + Math.sin(t * 0.35 + index * 1.7) * 0.18
      })
    }
  })

  return (
    <group ref={groupRef}>
      <mesh ref={(node) => { objects.current[0] = node }} position={[-5, 1, -2]} castShadow receiveShadow>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshStandardMaterial metalness={0.85} roughness={0.12} color="#d7e2ea" />
      </mesh>
      <mesh ref={(node) => { objects.current[1] = node }} position={[5, -1, -1]} castShadow receiveShadow>
        <torusKnotGeometry args={[1.4, 0.35, 96, 24]} />
        <meshStandardMaterial metalness={0.9} roughness={0.1} color="#b8c8d4" />
      </mesh>
      <mesh ref={(node) => { objects.current[2] = node }} position={[0, 3.5, -4]} castShadow receiveShadow>
        <octahedronGeometry args={[1.6, 0]} />
        <meshStandardMaterial metalness={0.8} roughness={0.15} color="#aac4d0" emissive="#4488ff" emissiveIntensity={0.25} />
      </mesh>
      {[-7, -2.5, 3].map((x, i) => (
        <mesh key={i} ref={(node) => { objects.current[i + 3] = node }} position={[x, -3 + i * 1.5, -2]} castShadow>
          <sphereGeometry args={[0.5, 20, 20]} />
          <meshStandardMaterial metalness={0.9} roughness={0.2} color="#cfdbe4" />
        </mesh>
      ))}
    </group>
  )
}