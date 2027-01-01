import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import CanvasErrorBoundary from '../../components/CanvasErrorBoundary'

function CricketBall() {
  const ref = useRef<THREE.Group>(null!)

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime
    if (ref.current) {
      ref.current.rotation.y = t * 0.75 + pointer.x * 0.6
      ref.current.rotation.x = Math.sin(t * 0.6) * 0.35 + pointer.y * 0.4
      ref.current.position.y = 0.45 + Math.sin(t * 1.8) * 0.2
    }
  })

  return (
    <group ref={ref} position={[-0.75, 0.45, 0.6]}>
      {/* Glossy crimson leather ball */}
      <mesh castShadow>
        <sphereGeometry args={[1.05, 48, 48]} />
        <meshPhysicalMaterial
          color="#B91C1C"
          roughness={0.28}
          metalness={0.18}
          clearcoat={0.75}
          clearcoatRoughness={0.18}
        />
      </mesh>
      {/* Raised white stitched seam */}
      <mesh rotation={[Math.PI / 2, 0.2, 0]}>
        <torusGeometry args={[1.055, 0.042, 16, 64]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.45} metalness={0.05} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0.2, 0]} position={[0, 0.09, 0]}>
        <torusGeometry args={[1.03, 0.018, 10, 48]} />
        <meshStandardMaterial color="#E2E8F0" roughness={0.6} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0.2, 0]} position={[0, -0.09, 0]}>
        <torusGeometry args={[1.03, 0.018, 10, 48]} />
        <meshStandardMaterial color="#E2E8F0" roughness={0.6} />
      </mesh>
    </group>
  )
}

function CricketBat() {
  const ref = useRef<THREE.Group>(null!)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (ref.current) {
      ref.current.rotation.z = -0.35 + Math.sin(t * 1.1) * 0.1
      ref.current.rotation.y = Math.sin(t * 0.5) * 0.22
    }
  })

  return (
    <Float speed={1.5} floatIntensity={0.25}>
      <group ref={ref} position={[1.95, 0.2, -0.25]}>
        {/* Willow blade */}
        <RoundedBox args={[0.72, 2.75, 0.2]} radius={0.06} position={[0, -0.35, 0]}>
          <meshStandardMaterial color="#E5C07B" roughness={0.42} metalness={0.05} />
        </RoundedBox>
        {/* Spine highlight */}
        <RoundedBox args={[0.16, 2.45, 0.26]} radius={0.04} position={[0, -0.38, 0.02]}>
          <meshStandardMaterial color="#D4A359" roughness={0.48} metalness={0.05} />
        </RoundedBox>
        {/* Handle grip */}
        <mesh position={[0, 1.58, 0]}>
          <cylinderGeometry args={[0.11, 0.12, 1.25, 16]} />
          <meshStandardMaterial color="#0F172A" roughness={0.7} />
        </mesh>
        {/* Grip emerald rings */}
        {[1.2, 1.45, 1.7, 1.95].map((y) => (
          <mesh key={y} position={[0, y, 0]}>
            <torusGeometry args={[0.118, 0.015, 8, 24]} />
            <meshStandardMaterial color="#10B981" emissive="#059669" emissiveIntensity={0.6} />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

function StadiumArena() {
  const lightsRef = useRef<THREE.Group>(null!)

  useFrame(({ clock }) => {
    if (lightsRef.current) {
      lightsRef.current.rotation.y = clock.elapsedTime * 0.08
    }
  })

  return (
    <group position={[0, -1.75, 0]}>
      {/* Lush turf ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[7.5, 64]} />
        <meshStandardMaterial color="#065F46" roughness={0.75} metalness={0.08} />
      </mesh>
      {/* Boundary ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[4.4, 4.55, 64]} />
        <meshBasicMaterial color="#F8FAFC" transparent opacity={0.55} />
      </mesh>
      {/* Pitch strip */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <planeGeometry args={[1.3, 4.8]} />
        <meshStandardMaterial color="#D6B98C" roughness={0.85} />
      </mesh>

      {/* Three stumps */}
      {[-0.22, 0, 0.22].map((sx) => (
        <mesh key={sx} position={[sx, 0.55, -2.0]}>
          <cylinderGeometry args={[0.04, 0.04, 1.1, 12]} />
          <meshStandardMaterial color="#FEF3C7" roughness={0.35} />
        </mesh>
      ))}
      {/* Bails */}
      <mesh position={[0, 1.12, -2.0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, 0.5, 10]} />
        <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.4} />
      </mesh>

      {/* 4 Stadium Floodlight Towers */}
      <group ref={lightsRef}>
        {[0, 90, 180, 270].map((deg) => {
          const rad = (deg * Math.PI) / 180
          const x = Math.cos(rad) * 5.6
          const z = Math.sin(rad) * 5.6
          return (
            <group key={deg} position={[x, 0, z]}>
              <mesh position={[0, 1.9, 0]}>
                <cylinderGeometry args={[0.08, 0.14, 3.8, 12]} />
                <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
              </mesh>
              <mesh position={[0, 3.9, 0]} rotation={[0, -rad + Math.PI / 2, 0]}>
                <boxGeometry args={[1.1, 0.42, 0.18]} />
                <meshStandardMaterial color="#FEF9C3" emissive="#FEF08A" emissiveIntensity={1.8} />
              </mesh>
            </group>
          )
        })}
      </group>
    </group>
  )
}

export default function CricketScene() {
  return (
    <CanvasErrorBoundary fallback={<div className="w-full h-full" />}>
      <Canvas
        shadows
        camera={{ position: [0.3, 1.65, 7.6], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.42} color="#ECFDF5" />
        <directionalLight position={[5, 8, 5]} intensity={1.7} color="#FEF9C3" castShadow />
        <pointLight position={[-4, 3, 4]} intensity={12} color="#34D399" distance={16} />
        <pointLight position={[4, 2, 3]} intensity={10} color="#FDE047" distance={14} />

        <Environment resolution={128} environmentIntensity={0.7}>
          <Lightformer form="rect" intensity={2.2} position={[0, 5, 2]} scale={[12, 2, 1]} color="#FEF9C3" />
          <Lightformer form="circle" intensity={1.5} position={[-5, 2, 2]} scale={3} color="#6EE7B7" />
        </Environment>

        <CricketBall />
        <CricketBat />
        <StadiumArena />
      </Canvas>
    </CanvasErrorBoundary>
  )
}
