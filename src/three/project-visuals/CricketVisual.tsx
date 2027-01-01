import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useRef } from 'react'

export default function CricketVisual() {
  const ballRef = useRef<THREE.Group>(null!)
  const stadiumRef = useRef<THREE.Group>(null!)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (ballRef.current) {
      ballRef.current.rotation.y = t * 0.8
      ballRef.current.rotation.z = Math.sin(t * 0.5) * 0.2
    }
    if (stadiumRef.current) {
      stadiumRef.current.rotation.y = t * 0.15
    }
  })

  return (
    <group>
      {/* Rotating ball */}
      <group ref={ballRef}>
        <mesh castShadow>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial metalness={0.5} roughness={0.35} color="#c0392b" />
        </mesh>
        {/* Seam ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <torusGeometry args={[1.01, 0.04, 16, 48]} />
          <meshStandardMaterial metalness={0.8} roughness={0.2} color="#e8e8e8" />
        </mesh>
        {/* Stitching dots */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i / 6) * Math.PI * 2
          return (
            <mesh key={i} position={[Math.cos(angle) * 0.9, 0.15, Math.sin(angle) * 0.9]} castShadow>
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
          )
        })}
      </group>

      {/* Stadium ring */}
      <group ref={stadiumRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -2.4, 0]}>
          <ringGeometry args={[3.2, 3.4, 64]} />
          <meshBasicMaterial color="#5a7a4a" transparent opacity={0.25} side={THREE.DoubleSide} />
        </mesh>
        {/* Floodlights */}
        {[0, 90, 180, 270].map((deg, i) => {
          const rad = (deg * Math.PI) / 180
          const x = Math.cos(rad) * 3.3
          const z = Math.sin(rad) * 3.3
          return (
            <mesh key={i} position={[x, 1.2, z]}>
              <boxGeometry args={[0.2, 0.5, 0.2]} />
              <meshStandardMaterial color="#fff3b0" emissive="#fff3b0" emissiveIntensity={1.5} />
            </mesh>
          )
        })}
      </group>
    </group>
  )
}