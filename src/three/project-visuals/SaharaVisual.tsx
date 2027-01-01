import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useRef } from 'react'

export default function SaharaVisual() {
  const ringRef = useRef<THREE.Group>(null!)
  const orbitRef = useRef<THREE.Group>(null!)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.1
    }
    if (orbitRef.current) {
      orbitRef.current.rotation.y = t * 0.4
    }
  })

  return (
    <group>
      {/* Central marker with pulsing rings */}
      <group ref={ringRef}>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.35, 24, 24]} />
          <meshStandardMaterial metalness={0.7} roughness={0.2} color="#7a5a8a" emissive="#7a5a8a" emissiveIntensity={0.6} />
        </mesh>
        {[1.2, 1.8, 2.4].map((r, i) => (
          <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[r, r + 0.05, 48]} />
            <meshBasicMaterial color="#7a5a8a" transparent opacity={0.5 - i * 0.12} side={THREE.DoubleSide} />
          </mesh>
        ))}
      </group>

      {/* Orbiting service nodes */}
      <group ref={orbitRef}>
        {[
          [2.6, 0, 'Worker', '#8a5a7a'],
          [0, 2.6, 'Welfare', '#7a5a8a'],
          [-2.6, 0, 'Health', '#5a6a8a'],
          [0, -2.6, 'Video', '#6a5a7a'],
        ].map(([x, z, , color], i) => (
          <mesh key={i} position={[x as number, 0.4, z as number]}>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshStandardMaterial color={color as string} metalness={0.6} roughness={0.3} emissive={color as string} emissiveIntensity={0.4} />
          </mesh>
        ))}
      </group>

      {/* Geofence dashed circle */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.4, 3.42, 64]} />
        <meshBasicMaterial color="#8844ff" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}