import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer, Line, RoundedBox, Text } from '@react-three/drei'
import * as THREE from 'three'
import CanvasErrorBoundary from '../../components/CanvasErrorBoundary'

function AIAssistantOrb({ mode }: { mode: string }) {
  const orbRef = useRef<THREE.Group>(null!)
  const ring1Ref = useRef<THREE.Mesh>(null!)
  const ring2Ref = useRef<THREE.Mesh>(null!)
  const leftEyeRef = useRef<THREE.Mesh>(null!)
  const rightEyeRef = useRef<THREE.Mesh>(null!)

  const accent =
    mode === 'rag' ? '#C084FC' : mode === 'ocr' ? '#38BDF8' : mode === 'alerts' ? '#FBBF24' : '#818CF8'

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime
    if (orbRef.current) {
      orbRef.current.rotation.y = THREE.MathUtils.lerp(orbRef.current.rotation.y, pointer.x * 0.25, 0.08)
      orbRef.current.rotation.x = THREE.MathUtils.lerp(orbRef.current.rotation.x, -pointer.y * 0.14, 0.08)
      orbRef.current.position.y = Math.sin(t * 1.4) * 0.1
    }
    // Keep orbital rings tilted cleanly BEHIND/AROUND the orb so they NEVER cross the eyes
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.45
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.35
    }
    const blink = t % 4.4 > 4.22 ? 0.14 : 1
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, blink, 0.35)
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, blink, 0.35)
    }
  })

  return (
    <group ref={orbRef}>
      {/* Halo rings placed cleanly behind the face plane (z = -0.35) */}
      <mesh ref={ring1Ref} position={[0, 0, -0.4]}>
        <torusGeometry args={[1.95, 0.032, 12, 72]} />
        <meshStandardMaterial color="#C7D2FE" emissive={accent} emissiveIntensity={1.1} transparent opacity={0.8} />
      </mesh>
      <mesh ref={ring2Ref} position={[0, 0, -0.65]}>
        <torusGeometry args={[2.32, 0.018, 12, 72]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} transparent opacity={0.42} />
      </mesh>

      {/* Outer polished helmet shell */}
      <mesh>
        <sphereGeometry args={[1.28, 48, 48]} />
        <meshPhysicalMaterial
          color="#1E1B4B"
          metalness={0.5}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Glowing bezel framing the face */}
      <mesh position={[0, 0, 0.48]}>
        <torusGeometry args={[1.19, 0.05, 16, 64]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.7} />
      </mesh>

      {/* Dark recessed glass visor cleanly in front */}
      <mesh position={[0, 0, 1.06]}>
        <sphereGeometry args={[0.92, 36, 36, 0, Math.PI * 2, 0, Math.PI * 0.45]} />
        <meshBasicMaterial color="#070916" />
      </mesh>
      <mesh position={[0, 0, 1.24]}>
        <circleGeometry args={[0.84, 48]} />
        <meshBasicMaterial color="#070916" />
      </mesh>

      {/* Friendly glowing eyes — completely unobstructed */}
      <mesh ref={leftEyeRef} position={[-0.3, 0.14, 1.33]}>
        <capsuleGeometry args={[0.11, 0.15, 8, 16]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={2.8} />
      </mesh>
      <mesh ref={rightEyeRef} position={[0.3, 0.14, 1.33]}>
        <capsuleGeometry args={[0.11, 0.15, 8, 16]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={2.8} />
      </mesh>

      {/* Subtle blush dots */}
      <mesh position={[-0.48, -0.1, 1.31]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial color="#F472B6" emissive="#F472B6" emissiveIntensity={1.1} />
      </mesh>
      <mesh position={[0.48, -0.1, 1.31]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial color="#F472B6" emissive="#F472B6" emissiveIntensity={1.1} />
      </mesh>

      {/* Warm smile arc */}
      <mesh position={[0, -0.22, 1.31]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.2, 0.032, 10, 28, Math.PI]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={2.2} />
      </mesh>
    </group>
  )
}

function FloatingAcademicPanels() {
  const panels = useMemo(
    () => [
      { pos: [-3.55, 0.92, -0.2] as [number, number, number], rot: [0, 0.25, 0] as [number, number, number], title: 'CGPA 8.84', sub: 'Trajectory Forecast', color: '#34D399' },
      { pos: [3.55, 0.88, -0.2] as [number, number, number], rot: [0, -0.25, 0] as [number, number, number], title: '120+ APIs', sub: '20 Route Modules', color: '#A5B4FC' },
      { pos: [-3.3, -1.0, 0.15] as [number, number, number], rot: [-0.05, 0.2, 0] as [number, number, number], title: 'RAG Top-4', sub: 'Cosine Retrieval', color: '#C084FC' },
      { pos: [3.3, -0.95, 0.15] as [number, number, number], rot: [-0.05, -0.2, 0] as [number, number, number], title: '10 Cron Jobs', sub: '4-Tier FCM Push', color: '#FBBF24' },
    ],
    [],
  )

  return (
    <group>
      {panels.map((panel, i) => (
        <group key={panel.title}>
          <Line
            points={[[0, 0, -0.2], panel.pos]}
            color={panel.color}
            transparent
            opacity={0.45}
            dashed
            dashSize={0.18}
            gapSize={0.12}
          />
          <Float speed={1.6 + i * 0.18} rotationIntensity={0.12} floatIntensity={0.26}>
            <group position={panel.pos} rotation={panel.rot}>
              <RoundedBox args={[2.42, 1.26, 0.08]} radius={0.1}>
                <meshStandardMaterial color="#16143A" roughness={0.48} metalness={0.22} />
              </RoundedBox>
              <mesh position={[0, 0.55, 0.05]}>
                <boxGeometry args={[2.12, 0.055, 0.02]} />
                <meshBasicMaterial color={panel.color} />
              </mesh>
              <Text
                position={[0, 0.13, 0.065]}
                fontSize={0.32}
                color="#FFFFFF"
                anchorX="center"
                anchorY="middle"
                fontWeight="bold"
              >
                {panel.title}
              </Text>
              <Text
                position={[0, -0.27, 0.065]}
                fontSize={0.16}
                color="#E0E7FF"
                anchorX="center"
                anchorY="middle"
              >
                {panel.sub}
              </Text>
            </group>
          </Float>
        </group>
      ))}
    </group>
  )
}

export default function StudentAIScene({ mode = 'overview' }: { mode?: string }) {
  return (
    <CanvasErrorBoundary fallback={<div className="w-full h-full" />}>
      <Canvas
        camera={{ position: [0, 0.05, 7.15], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.55} color="#E0E7FF" />
        <directionalLight position={[5, 6, 5]} intensity={1.4} color="#FFFFFF" />
        <pointLight position={[-4, 2, 4]} intensity={12} color="#818CF8" distance={15} />
        <pointLight position={[4, -2, 3]} intensity={10} color="#C084FC" distance={14} />

        <Environment resolution={128} environmentIntensity={0.65}>
          <Lightformer form="rect" intensity={2} position={[0, 4, 3]} scale={[10, 2, 1]} color="#C7D2FE" />
          <Lightformer form="circle" intensity={1.8} position={[-5, 1, 2]} scale={3} color="#A78BFA" />
        </Environment>

        <AIAssistantOrb mode={mode} />
        <FloatingAcademicPanels />
      </Canvas>
    </CanvasErrorBoundary>
  )
}
