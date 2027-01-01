import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import EngineerMascot from './EngineerMascot'
import CanvasErrorBoundary from '../components/CanvasErrorBoundary'

function FloatingArtifacts() {
  const ringRef = useRef<THREE.Mesh>(null!)
  const prismRef = useRef<THREE.Mesh>(null!)
  const knotRef = useRef<THREE.Mesh>(null!)

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.28 + pointer.x * 0.35
      ringRef.current.rotation.x = 1.18 + Math.sin(t * 0.5) * 0.14 + pointer.y * 0.18
    }
    if (prismRef.current) {
      prismRef.current.rotation.y = t * 0.65
      prismRef.current.rotation.x = t * 0.35
    }
    if (knotRef.current) {
      knotRef.current.rotation.y = -t * 0.45
      knotRef.current.rotation.z = t * 0.25
    }
  })

  return (
    <group>
      {/* Orbital chrome ring around mascot */}
      <mesh ref={ringRef} position={[0, 0.2, -0.3]}>
        <torusGeometry args={[2.05, 0.048, 12, 64]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.92} roughness={0.14} />
      </mesh>

      {/* Violet floating octahedron */}
      <Float speed={2.2} rotationIntensity={0.6} floatIntensity={0.55}>
        <mesh ref={prismRef} position={[-3.3, 1.55, -1.1]}>
          <octahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial color="#8B5CF6" emissive="#6D28D9" emissiveIntensity={0.5} metalness={0.4} roughness={0.22} />
        </mesh>
      </Float>

      {/* Cyan glossy cube (no expensive multi-pass transmission shader) */}
      <Float speed={1.9} rotationIntensity={0.8} floatIntensity={0.5}>
        <RoundedBox args={[0.6, 0.6, 0.6]} radius={0.11} position={[3.3, 1.45, -1.0]}>
          <meshStandardMaterial
            color="#38BDF8"
            roughness={0.12}
            metalness={0.35}
            emissive="#0284C7"
            emissiveIntensity={0.28}
            transparent
            opacity={0.9}
          />
        </RoundedBox>
      </Float>

      {/* Orange playful torus knot */}
      <Float speed={2.4} rotationIntensity={0.7} floatIntensity={0.55}>
        <mesh ref={knotRef} position={[3.15, -1.35, -0.8]}>
          <torusKnotGeometry args={[0.26, 0.08, 48, 10]} />
          <meshStandardMaterial color="#F97316" metalness={0.35} roughness={0.25} />
        </mesh>
      </Float>

      {/* Emerald sphere */}
      <Float speed={2.0} rotationIntensity={0.4} floatIntensity={0.5}>
        <mesh position={[-3.15, -1.35, -0.8]}>
          <sphereGeometry args={[0.27, 20, 20]} />
          <meshStandardMaterial color="#10B981" metalness={0.3} roughness={0.2} />
        </mesh>
      </Float>

      {/* Subtle mini floating chips */}
      <Float speed={3} rotationIntensity={1} floatIntensity={0.35}>
        <mesh position={[-1.95, 2.05, -1.4]}>
          <boxGeometry args={[0.22, 0.22, 0.22]} />
          <meshStandardMaterial color="#3B82F6" emissive="#2563EB" emissiveIntensity={0.45} />
        </mesh>
      </Float>
      <Float speed={2.6} rotationIntensity={1} floatIntensity={0.38}>
        <mesh position={[2.0, 2.0, -1.4]}>
          <icosahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial color="#FDE047" emissive="#F59E0B" emissiveIntensity={0.4} />
        </mesh>
      </Float>
    </group>
  )
}

function HeroCameraRig() {
  useFrame(({ camera, pointer }) => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.48, 0.05)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.2 + pointer.y * 0.28, 0.05)
    camera.lookAt(0, 0.12, 0)
  })
  return null
}

function HeroFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div
        className="w-60 h-60 rounded-full"
        style={{
          background: '#FACC15',
          boxShadow: '0 0 60px rgba(250, 204, 21, 0.28)',
        }}
      />
    </div>
  )
}

export default function HeroScene({ onReady }: { onReady?: () => void }) {
  return (
    <CanvasErrorBoundary fallback={<HeroFallback />}>
      <Canvas
        camera={{ position: [0, 0.2, 7.8], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
        eventSource={typeof document !== 'undefined' ? document.body : undefined}
        eventPrefix="client"
        onCreated={() => {
          if (onReady) {
            requestAnimationFrame(() => requestAnimationFrame(onReady))
          }
        }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.48} />
        <directionalLight position={[5, 6, 6]} intensity={1.7} color="#FFFBEB" />
        <directionalLight position={[-5, 3, -3]} intensity={0.7} color="#93C5FD" />
        <pointLight position={[0, 1.2, 4]} intensity={12} color="#38BDF8" distance={14} />
        <pointLight position={[-3, -2, 3]} intensity={6} color="#8B5CF6" distance={12} />

        {/* Bake PMREM once at compact resolution for fast first-frame startup */}
        <Environment resolution={64} frames={1} environmentIntensity={0.8}>
          <Lightformer form="circle" intensity={2.4} position={[0, 4, 3]} scale={4} color="#FFFFFF" />
          <Lightformer form="rect" intensity={2} position={[-5, 2, -2]} scale={[6, 3, 1]} color="#818CF8" />
          <Lightformer form="rect" intensity={1.6} position={[5, -2, 2]} scale={[4, 2, 1]} color="#FDE047" />
        </Environment>

        {/* Big stylized sunburst disc centered behind the mascot */}
        <mesh position={[0, 0.12, -2.0]}>
          <circleGeometry args={[2.0, 48]} />
          <meshBasicMaterial color="#FACC15" />
        </mesh>

        <EngineerMascot position={[0, -0.02, 0.1]} scale={0.96} accent="#38BDF8" mood="wave" />
        <FloatingArtifacts />
        <HeroCameraRig />
      </Canvas>
    </CanvasErrorBoundary>
  )
}
