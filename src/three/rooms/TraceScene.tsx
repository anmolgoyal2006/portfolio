import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line, RoundedBox, Text } from '@react-three/drei'
import * as THREE from 'three'
import CanvasErrorBoundary from '../../components/CanvasErrorBoundary'

const CAMERAS = [
  { id: 'CAM-01', pos: [-3.1, 0.95, 0.45] as [number, number, number], label: 'Main Gate · 0.91' },
  { id: 'CAM-02', pos: [-1.05, 1.45, -0.75] as [number, number, number], label: 'Atrium · 0.87' },
  { id: 'CAM-03', pos: [1.05, 1.05, 0.55] as [number, number, number], label: 'Corridor · 0.93' },
  { id: 'CAM-04', pos: [3.1, 1.45, -0.65] as [number, number, number], label: 'Exit B · 0.84' },
]

const FLOOR_Y = -0.95

/**
 * Pure WebGL camera badge (never uses DOM portals, so ZERO missing/disappearing labels!)
 */
function CameraBadge({ id, label, y }: { id: string; label: string; y: number }) {
  return (
    <group position={[0, y, 0.15]}>
      {/* Cyan glowing border backing */}
      <RoundedBox args={[1.66, 0.64, 0.04]} radius={0.1}>
        <meshBasicMaterial color="#22D3EE" />
      </RoundedBox>
      {/* Crisp dark slate interior */}
      <RoundedBox args={[1.58, 0.56, 0.05]} radius={0.08} position={[0, 0, 0.01]}>
        <meshBasicMaterial color="#041524" />
      </RoundedBox>
      <Text
        position={[0, 0.11, 0.045]}
        fontSize={0.2}
        color="#67E8F9"
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
      >
        {id}
      </Text>
      <Text
        position={[0, -0.12, 0.045]}
        fontSize={0.125}
        color="#F8FAFC"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  )
}

function SleekCity() {
  const blocks = useMemo(
    () => [
      { x: -3.2, z: -1.45, w: 1.35, d: 1.1, h: 0.92 },
      { x: -1.5, z: -1.65, w: 1.2, d: 1.0, h: 1.15 },
      { x: -1.8, z: 1.2, w: 1.25, d: 0.95, h: 0.55 },
      { x: 0.15, z: -1.7, w: 1.45, d: 1.1, h: 1.0 },
      { x: 0.0, z: 1.3, w: 1.2, d: 0.95, h: 0.48 },
      { x: 1.85, z: -1.55, w: 1.3, d: 1.05, h: 1.1 },
      { x: 2.35, z: 1.15, w: 1.2, d: 0.9, h: 0.55 },
      { x: 3.5, z: -0.9, w: 1.15, d: 1.05, h: 0.78 },
    ],
    [],
  )

  return (
    <group>
      {blocks.map((b, i) => (
        <group key={i} position={[b.x, FLOOR_Y + b.h / 2, b.z]}>
          <mesh>
            <boxGeometry args={[b.w, b.h, b.d]} />
            <meshStandardMaterial
              color="#0D2A42"
              metalness={0.55}
              roughness={0.28}
              emissive="#082F49"
              emissiveIntensity={0.45}
            />
          </mesh>
          {/* Glowing top trim */}
          <mesh position={[0, b.h / 2 + 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[b.w - 0.14, b.d - 0.14]} />
            <meshBasicMaterial color="#0EA5E9" transparent opacity={0.18} />
          </mesh>
          {/* Cyan wireframe rooftop edge */}
          <mesh position={[0, b.h / 2 + 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[Math.min(b.w, b.d) * 0.4, Math.min(b.w, b.d) * 0.45, 4]} />
            <meshBasicMaterial color="#38BDF8" transparent opacity={0.6} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function TrackingSystem() {
  const groupRef = useRef<THREE.Group>(null!)
  const targetRef = useRef<THREE.Group>(null!)
  const pulseRefs = useRef<Array<THREE.Mesh | null>>([])

  const routePoints = useMemo(
    () => CAMERAS.map((c) => [c.pos[0], c.pos[1], c.pos[2]] as [number, number, number]),
    [],
  )

  const groundRoute = useMemo(
    () => CAMERAS.map((c) => [c.pos[0], FLOOR_Y + 0.03, c.pos[2]] as [number, number, number]),
    [],
  )

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.14 + Math.sin(t * 0.16) * 0.05,
        0.05,
      )
    }

    // Pulsing radar rings on ground beneath every camera
    pulseRefs.current.forEach((mesh, i) => {
      if (!mesh) return
      const prog = (t * 0.65 + i * 0.25) % 1
      const s = 0.8 + prog * 1.3
      mesh.scale.set(s, s, 1)
      const mat = mesh.material as THREE.MeshBasicMaterial
      mat.opacity = Math.max(0, 0.72 * (1 - prog))
    })

    // Smooth moving tracked beacon along reconstructed route
    if (targetRef.current) {
      const segCount = CAMERAS.length - 1
      const phase = (t * 0.34) % segCount
      const idx = Math.floor(phase)
      const frac = phase - idx
      const a = CAMERAS[idx].pos
      const b = CAMERAS[idx + 1].pos
      targetRef.current.position.set(
        THREE.MathUtils.lerp(a[0], b[0], frac),
        THREE.MathUtils.lerp(a[1], b[1], frac),
        THREE.MathUtils.lerp(a[2], b[2], frac),
      )
    }
  })

  return (
    <group ref={groupRef}>
      {/* Tactical grid floor */}
      <gridHelper args={[14, 24, '#0891B2', '#0B3647']} position={[0, FLOOR_Y, 0]} />
      <SleekCity />

      {/* Dashed ground trace */}
      <Line points={groundRoute} color="#38BDF8" lineWidth={2} transparent opacity={0.45} dashed dashSize={0.22} gapSize={0.14} />

      {/* Bold elevated reconstructed route */}
      <Line points={routePoints} color="#22D3EE" lineWidth={5} transparent opacity={0.98} />

      {/* All 4 Cameras with glowing masts, radar rings, FOV cones & pure WebGL badges */}
      {CAMERAS.map((cam, idx) => {
        const mastH = cam.pos[1] - FLOOR_Y
        return (
          <group key={cam.id}>
            {/* Vertical glowing mast */}
            <mesh position={[cam.pos[0], FLOOR_Y + mastH / 2, cam.pos[2]]}>
              <cylinderGeometry args={[0.045, 0.06, mastH, 12]} />
              <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.65} metalness={0.8} roughness={0.2} />
            </mesh>

            {/* Ground radar base + pulsing ring */}
            <mesh position={[cam.pos[0], FLOOR_Y + 0.025, cam.pos[2]]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.28, 24]} />
              <meshBasicMaterial color="#22D3EE" />
            </mesh>
            <mesh
              ref={(node) => { pulseRefs.current[idx] = node }}
              position={[cam.pos[0], FLOOR_Y + 0.032, cam.pos[2]]}
              rotation={[-Math.PI / 2, 0, 0]}
            >
              <ringGeometry args={[0.32, 0.42, 32]} />
              <meshBasicMaterial color="#67E8F9" transparent opacity={0.7} side={THREE.DoubleSide} />
            </mesh>

            {/* Camera Head + FOV Cone + Guaranteed Visible Badge */}
            <group position={cam.pos}>
              <mesh>
                <sphereGeometry args={[0.26, 24, 24]} />
                <meshStandardMaterial color="#A5F3FC" emissive="#06B6D4" emissiveIntensity={2.0} />
              </mesh>
              <mesh rotation={[Math.PI / 2.2, 0, 0]} position={[0, -0.52, 0.45]}>
                <coneGeometry args={[0.92, 1.6, 20, 1, true]} />
                <meshBasicMaterial
                  color="#06B6D4"
                  transparent
                  opacity={0.18}
                  side={THREE.DoubleSide}
                  depthWrite={false}
                  blending={THREE.AdditiveBlending}
                />
              </mesh>

              {/* Pure 3D Badge — guaranteed visible for ALL 4 cameras including CAM-01! */}
              <CameraBadge id={cam.id} label={cam.label} y={0.74} />
            </group>
          </group>
        )
      })}

      {/* High-visibility moving tracked target beacon */}
      <group ref={targetRef}>
        <mesh>
          <sphereGeometry args={[0.23, 24, 24]} />
          <meshStandardMaterial color="#FB923C" emissive="#F97316" emissiveIntensity={2.8} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.34, 0.44, 24]} />
          <meshBasicMaterial color="#FDE68A" side={THREE.DoubleSide} />
        </mesh>
        <pointLight color="#F97316" intensity={10} distance={5} />
      </group>
    </group>
  )
}

export default function TraceScene() {
  return (
    <CanvasErrorBoundary fallback={<div className="w-full h-full" />}>
      <Canvas
        camera={{ position: [0, 1.75, 6.2], fov: 48 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <fog attach="fog" args={['#04121D', 9, 20]} />
        <ambientLight intensity={0.55} color="#BAE6FD" />
        <directionalLight position={[6, 8, 5]} intensity={1.35} color="#E0F2FE" />
        <pointLight position={[0, 3, 3]} intensity={16} color="#06B6D4" distance={18} />

        <TrackingSystem />
      </Canvas>
    </CanvasErrorBoundary>
  )
}
