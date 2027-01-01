import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, RoundedBox, Text } from '@react-three/drei'
import * as THREE from 'three'
import type { ProjectRoom, RoomId } from '../data/portfolioData'
import CanvasErrorBoundary from '../components/CanvasErrorBoundary'

interface PortalDoorProps {
  project: ProjectRoom
  x: number
  isHovered: boolean
  isEntering: boolean
  onHover: (id: RoomId | null) => void
  onSelect: (id: RoomId) => void
}

function PortalDoor({ project, x, isHovered, isEntering, onHover, onSelect }: PortalDoorProps) {
  const doorPivotRef = useRef<THREE.Group>(null!)
  const coneRef = useRef<THREE.Mesh>(null!)
  const glowLightRef = useRef<THREE.PointLight>(null!)
  const floatRef = useRef<THREE.Group>(null!)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    // Swing door slightly open on hover, wide open when entering
    const targetAngle = isEntering ? -1.45 : isHovered ? -0.48 : 0
    if (doorPivotRef.current) {
      doorPivotRef.current.rotation.y = THREE.MathUtils.lerp(
        doorPivotRef.current.rotation.y,
        targetAngle,
        0.09,
      )
    }

    // Subtle lift on hover
    if (floatRef.current) {
      const targetY = isHovered ? 0.14 : Math.sin(t * 1.1 + x) * 0.04
      floatRef.current.position.y = THREE.MathUtils.lerp(floatRef.current.position.y, targetY, 0.08)
    }

    if (coneRef.current) {
      const mat = coneRef.current.material as THREE.MeshBasicMaterial
      const targetOpacity = isEntering ? 0.35 : isHovered ? 0.22 : 0.07
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, 0.08)
    }

    if (glowLightRef.current) {
      const targetIntensity = isEntering ? 20 : isHovered ? 7.5 : 2
      glowLightRef.current.intensity = THREE.MathUtils.lerp(
        glowLightRef.current.intensity,
        targetIntensity,
        0.08,
      )
    }
  })

  return (
    <group
      position={[x, -0.32, isHovered ? 0.55 : 0]}
      scale={1.24}
      onPointerOver={(e) => {
        e.stopPropagation()
        document.body.style.cursor = 'pointer'
        onHover(project.id)
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default'
        onHover(null)
      }}
      onClick={(e) => {
        e.stopPropagation()
        document.body.style.cursor = 'default'
        onSelect(project.id)
      }}
    >
      {/* Overhead theatrical spotlight cone */}
      <mesh ref={coneRef} position={[0, 2.9, 0.2]}>
        <coneGeometry args={[2.15, 7.2, 32, 1, true]} />
        <meshBasicMaterial
          color={project.accentLight}
          transparent
          opacity={0.07}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Floor light pool */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.52, 0.3]}>
        <circleGeometry args={[1.38, 36]} />
        <meshBasicMaterial
          color={project.accent}
          transparent
          opacity={isHovered ? 0.32 : 0.12}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <group ref={floatRef}>
        {/* Glowing doorway interior portal (visible when door swings open) */}
        <mesh position={[0, 0.1, -0.14]}>
          <planeGeometry args={[1.62, 2.95]} />
          <meshStandardMaterial
            color={project.accentLight}
            emissive={project.accent}
            emissiveIntensity={isEntering ? 3.5 : isHovered ? 2.2 : 0.9}
          />
        </mesh>

        {/* Interior light spilling onto stage */}
        <pointLight
          ref={glowLightRef}
          position={[0, 0.2, 0.7]}
          color={project.accentLight}
          intensity={3}
          distance={7}
        />

        {/* Architectural arched frame */}
        {/* Left pillar */}
        <RoundedBox args={[0.24, 3.15, 0.36]} radius={0.04} position={[-0.92, 0.08, 0]}>
          <meshStandardMaterial color="#E2E8F0" roughness={0.35} metalness={0.2} />
        </RoundedBox>
        {/* Right pillar */}
        <RoundedBox args={[0.24, 3.15, 0.36]} radius={0.04} position={[0.92, 0.08, 0]}>
          <meshStandardMaterial color="#E2E8F0" roughness={0.35} metalness={0.2} />
        </RoundedBox>
        {/* Top arch header */}
        <RoundedBox args={[2.16, 0.34, 0.4]} radius={0.06} position={[0, 1.72, 0]}>
          <meshStandardMaterial color="#F1F5F9" roughness={0.3} metalness={0.25} />
        </RoundedBox>
        {/* Threshold base */}
        <RoundedBox args={[2.22, 0.16, 0.46]} radius={0.04} position={[0, -1.48, 0.03]}>
          <meshStandardMaterial color="#334155" roughness={0.4} metalness={0.5} />
        </RoundedBox>

        {/* Hinged Door Leaf (pivots from left jamb) */}
        <group ref={doorPivotRef} position={[-0.8, 0.08, 0.02]}>
          <RoundedBox args={[1.6, 2.94, 0.14]} radius={0.04} position={[0.8, 0, 0]}>
            <meshStandardMaterial
              color={project.doorColor}
              roughness={0.36}
              metalness={0.28}
              emissive={project.accent}
              emissiveIntensity={isHovered ? 0.28 : 0.08}
            />
          </RoundedBox>

          {/* Door decorative recessed frame */}
          <RoundedBox args={[1.22, 1.25, 0.05]} radius={0.03} position={[0.8, 0.62, 0.07]}>
            <meshStandardMaterial color={project.roomBgDeep} roughness={0.5} metalness={0.2} />
          </RoundedBox>
          <RoundedBox args={[1.22, 0.96, 0.05]} radius={0.03} position={[0.8, -0.78, 0.07]}>
            <meshStandardMaterial color={project.roomBgDeep} roughness={0.5} metalness={0.2} />
          </RoundedBox>

          {/* Brass / Gold handle */}
          <mesh position={[1.38, -0.05, 0.13]}>
            <sphereGeometry args={[0.085, 20, 20]} />
            <meshStandardMaterial color="#FDE047" metalness={0.9} roughness={0.18} />
          </mesh>

          {/* Door Plaque Name (matte so zero glare) */}
          <mesh position={[0.8, 0.62, 0.11]}>
            <planeGeometry args={[1.12, 0.36]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.82} metalness={0.0} />
          </mesh>
          <Text
            position={[0.8, 0.62, 0.125]}
            fontSize={0.148}
            color="#0F172A"
            anchorX="center"
            anchorY="middle"
            fontWeight="bold"
          >
            {project.name}
          </Text>

          {/* Door number */}
          <Text
            position={[0.8, -0.78, 0.115]}
            fontSize={0.34}
            color={project.accentLight}
            anchorX="center"
            anchorY="middle"
            fontWeight="bold"
          >
            {project.number}
          </Text>
        </group>
      </group>
    </group>
  )
}

function PortalsCameraRig({ hoveredId, enteringId }: { hoveredId: RoomId | null; enteringId: RoomId | null }) {
  const xMap: Record<RoomId, number> = {
    studentai: -4.1,
    cricket: 0,
    trace: 4.1,
  }

  useFrame(({ camera, pointer }) => {
    const focusX = enteringId ? xMap[enteringId] : hoveredId ? xMap[hoveredId] * 0.28 : 0
    const targetZ = enteringId ? 1.9 : 7.8
    const targetY = enteringId ? 0.1 : 0.6 + pointer.y * 0.2
    const targetX = enteringId ? focusX : focusX + pointer.x * 0.35

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, enteringId ? 0.09 : 0.05)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.06)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, enteringId ? 0.09 : 0.06)
    camera.lookAt(focusX, -0.35, 0)
  })

  return null
}

interface PortalsSceneProps {
  projects: ProjectRoom[]
  hoveredId: RoomId | null
  enteringId: RoomId | null
  onHover: (id: RoomId | null) => void
  onSelect: (id: RoomId) => void
}

export default function PortalsScene({
  projects,
  hoveredId,
  enteringId,
  onHover,
  onSelect,
}: PortalsSceneProps) {
  const positions = [-4.1, 0, 4.1]

  return (
    <CanvasErrorBoundary fallback={<div className="w-full h-full" />}>
      <Canvas
        camera={{ position: [0, 0.6, 7.8], fov: 48 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.36} color="#CBD5E1" />
        <directionalLight position={[0, 8, 6]} intensity={1.1} color="#F8FAFC" />

        <Environment resolution={128} environmentIntensity={0.42}>
          <Lightformer form="rect" intensity={1.5} position={[0, 5, 2]} scale={[12, 3, 1]} color="#FFFFFF" />
        </Environment>

        {/* Seamless wide dark reflective floor — fades into fog with zero cut-off edge */}
        <fog attach="fog" args={['#090D18', 11, 24]} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.25, 0]}>
          <planeGeometry args={[64, 36]} />
          <meshStandardMaterial color="#0A0F1D" roughness={0.32} metalness={0.6} />
        </mesh>

        {projects.map((project, idx) => (
          <PortalDoor
            key={project.id}
            project={project}
            x={positions[idx]}
            isHovered={hoveredId === project.id}
            isEntering={enteringId === project.id}
            onHover={onHover}
            onSelect={onSelect}
          />
        ))}

        <PortalsCameraRig hoveredId={hoveredId} enteringId={enteringId} />
      </Canvas>
    </CanvasErrorBoundary>
  )
}
