import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'

const CAMERAS: { pos: [number, number, number]; color: string; label: string }[] = [
  { pos: [-3.5, 0.8, -1.5], color: '#5a6a8a', label: 'C01 Main Door' },
  { pos: [0, 1.1, 2.5], color: '#6a5a8a', label: 'C02 Corridor' },
  { pos: [3.2, 0.6, -0.8], color: '#4a6a8a', label: 'C03 Canteen' },
]

export default function TraceVisual() {
  const groupRef = useRef<THREE.Group>(null!)
  const dotRef = useRef<THREE.Mesh>(null!)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.15) * 0.25
    }
    // Move the tracking dot along path between cameras
    if (dotRef.current) {
      const pathT = (t * 0.12) % 3
      const seg = Math.floor(pathT)
      const frac = pathT - seg
      const a = CAMERAS[seg % 3].pos
      const b = CAMERAS[(seg + 1) % 3].pos
      dotRef.current.position.set(
        THREE.MathUtils.lerp(a[0], b[0], frac),
        THREE.MathUtils.lerp(a[1], b[1], frac) + 0.6,
        THREE.MathUtils.lerp(a[2], b[2], frac)
      )
    }
  })

  return (
    <group ref={groupRef}>
      {/* Grid floor */}
      <gridHelper args={[12, 18, '#5a6a8a22', '#5a6a8a0c']} position={[0, -1.4, 0]} />

      {CAMERAS.map((cam) => (
        <group key={cam.label} position={cam.pos}>
          {/* Camera body */}
          <mesh castShadow>
            <boxGeometry args={[0.5, 0.3, 0.5]} />
            <meshStandardMaterial metalness={0.7} roughness={0.3} color={cam.color} emissive={cam.color} emissiveIntensity={0.3} />
          </mesh>
          {/* Lens */}
          <mesh position={[0, 0.05, 0.28]} castShadow>
            <cylinderGeometry args={[0.12, 0.15, 0.2, 16]} />
            <meshStandardMaterial metalness={0.9} roughness={0.1} color="#ffffff" emissive="#4488ff" emissiveIntensity={0.6} />
          </mesh>
          {/* Detection cone (semi-transparent) */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.1, 0.6]}>
            <coneGeometry args={[1.6, 2.4, 16, 1, true]} />
            <meshBasicMaterial color={cam.color} transparent opacity={0.08} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
          {/* Pulse ring above camera */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.3, 0.36, 24]} />
            <meshBasicMaterial color={cam.color} transparent opacity={0.7} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}

      {/* Connection lines between cameras */}
      {CAMERAS.map((camA, i) => {
        const camB = CAMERAS[(i + 1) % CAMERAS.length]
        return (
          <Line
            key={camA.label}
            points={[
              [camA.pos[0], camA.pos[1] + 0.4, camA.pos[2]],
              [camB.pos[0], camB.pos[1] + 0.4, camB.pos[2]],
            ]}
            color="#8ba7b8"
            transparent
            opacity={0.4}
          />
        )
      })}

      {/* Tracking dot */}
      <mesh ref={dotRef} position={[0, 0.5, 0]}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshBasicMaterial color="#ff8844" />
      </mesh>
      <pointLight position={[0, 0.5, 0]} color="#ff8844" intensity={0.6} distance={3} />
    </group>
  )
}