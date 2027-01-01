import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import EngineerMascot from './EngineerMascot'
import CanvasErrorBoundary from '../components/CanvasErrorBoundary'

function OrbitBeacons() {
  const ringRef = useRef<THREE.Mesh>(null!)
  const ring2Ref = useRef<THREE.Mesh>(null!)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.45
      ringRef.current.rotation.x = 1.25
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.35
      ring2Ref.current.rotation.y = 0.8
    }
  })

  return (
    <group>
      <mesh ref={ringRef}>
        <torusGeometry args={[2.1, 0.045, 14, 64]} />
        <meshStandardMaterial color="#FACC15" emissive="#F59E0B" emissiveIntensity={1.1} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.55, 0.03, 14, 64]} />
        <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.8} transparent opacity={0.75} />
      </mesh>
    </group>
  )
}

export default function ContactScene() {
  return (
    <CanvasErrorBoundary fallback={<div className="w-full h-full" />}>
      <Canvas
        camera={{ position: [0, 0.2, 6.2], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.48} />
        <directionalLight position={[4, 5, 5]} intensity={1.6} color="#FFFBEB" />
        <pointLight position={[-3, 1, 3]} intensity={10} color="#F59E0B" distance={12} />
        <pointLight position={[3, -1, 3]} intensity={9} color="#38BDF8" distance={12} />

        <Environment resolution={128} environmentIntensity={0.7}>
          <Lightformer form="circle" intensity={2} position={[0, 4, 2]} scale={3} color="#FFFFFF" />
        </Environment>

        <EngineerMascot scale={1.08} position={[0, 0.05, 0]} accent="#FACC15" mood="excited" />
        <OrbitBeacons />
      </Canvas>
    </CanvasErrorBoundary>
  )
}
