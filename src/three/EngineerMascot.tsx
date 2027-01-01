import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

interface EngineerMascotProps {
  scale?: number
  position?: [number, number, number]
  accent?: string
  mood?: 'happy' | 'wave' | 'excited' | 'scan'
  followPointer?: boolean
}

/**
 * Original custom 3D stylized engineer companion mascot built with PBR primitives.
 * Expressive visor eyes blink and gently track the cursor; arm waves and core pulses.
 */
export default function EngineerMascot({
  scale = 1,
  position = [0, 0, 0],
  accent = '#38BDF8',
  mood = 'wave',
  followPointer = true,
}: EngineerMascotProps) {
  const rootRef = useRef<THREE.Group>(null!)
  const headRef = useRef<THREE.Group>(null!)
  const leftArmRef = useRef<THREE.Group>(null!)
  const rightArmRef = useRef<THREE.Group>(null!)
  const leftEyeRef = useRef<THREE.Mesh>(null!)
  const rightEyeRef = useRef<THREE.Mesh>(null!)
  const haloRef = useRef<THREE.Mesh>(null!)

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime

    // Gentle hover bob
    if (rootRef.current) {
      rootRef.current.position.y = position[1] + Math.sin(t * 1.9) * 0.14
      if (followPointer) {
        rootRef.current.rotation.y = THREE.MathUtils.lerp(
          rootRef.current.rotation.y,
          pointer.x * 0.35,
          0.08,
        )
      }
    }

    // Head tracks pointer subtly
    if (headRef.current && followPointer) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, pointer.x * 0.32, 0.1)
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -pointer.y * 0.22, 0.1)
    }

    // Waving right arm
    if (rightArmRef.current) {
      const waveSpeed = mood === 'excited' ? 7 : 3.2
      const baseAngle = mood === 'wave' || mood === 'excited' ? 2.3 : 0.4
      rightArmRef.current.rotation.z = baseAngle + Math.sin(t * waveSpeed) * (mood === 'wave' || mood === 'excited' ? 0.32 : 0.1)
    }

    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = -0.35 - Math.sin(t * 2.1) * 0.08
    }

    // Natural periodic blink
    const blinkCycle = t % 4.2
    const eyeScaleY = blinkCycle > 4.02 ? 0.12 : mood === 'excited' ? 1.25 : 1.0
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, eyeScaleY, 0.35)
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, eyeScaleY, 0.35)
    }

    // Thruster halo spin & pulse
    if (haloRef.current) {
      haloRef.current.rotation.z = t * 1.4
      const pulse = 1 + Math.sin(t * 4) * 0.08
      haloRef.current.scale.set(pulse, pulse, 1)
    }
  })

  return (
    <group ref={rootRef} position={position} scale={scale}>
      {/* Head Assembly */}
      <group ref={headRef} position={[0, 0.85, 0]}>
        {/* Outer ceramic helmet */}
        <RoundedBox args={[1.38, 1.08, 1.08]} radius={0.32} smoothness={4}>
          <meshStandardMaterial color="#F1F5F9" roughness={0.22} metalness={0.18} />
        </RoundedBox>

        {/* Dark curved glass visor */}
        <RoundedBox args={[1.12, 0.72, 0.14]} radius={0.18} smoothness={4} position={[0, 0.02, 0.51]}>
          <meshPhysicalMaterial
            color="#0B1120"
            roughness={0.08}
            metalness={0.4}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </RoundedBox>

        {/* Expressive glowing eyes */}
        <mesh ref={leftEyeRef} position={[-0.24, 0.06, 0.6]}>
          <capsuleGeometry args={[0.09, 0.11, 8, 16]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.6} />
        </mesh>
        <mesh ref={rightEyeRef} position={[0.24, 0.06, 0.6]}>
          <capsuleGeometry args={[0.09, 0.11, 8, 16]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.6} />
        </mesh>

        {/* Cheek accents */}
        <mesh position={[-0.38, -0.14, 0.59]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial color="#F472B6" emissive="#F472B6" emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[0.38, -0.14, 0.59]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial color="#F472B6" emissive="#F472B6" emissiveIntensity={0.8} />
        </mesh>

        {/* Ear cups */}
        <mesh position={[-0.74, 0.0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.24, 0.24, 0.16, 20]} />
          <meshStandardMaterial color="#1E293B" metalness={0.75} roughness={0.28} />
        </mesh>
        <mesh position={[0.74, 0.0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.24, 0.24, 0.16, 20]} />
          <meshStandardMaterial color="#1E293B" metalness={0.75} roughness={0.28} />
        </mesh>

        {/* Antenna */}
        <mesh position={[0, 0.69, 0]}>
          <cylinderGeometry args={[0.035, 0.045, 0.36, 12]} />
          <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.91, 0]}>
          <sphereGeometry args={[0.11, 20, 20]} />
          <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={1.8} />
        </mesh>
      </group>

      {/* Neck ring */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.26, 0.32, 0.18, 20]} />
        <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Jacket / Torso */}
      <RoundedBox args={[0.98, 0.92, 0.72]} radius={0.22} smoothness={4} position={[0, -0.28, 0]}>
        <meshStandardMaterial color="#1E3A8A" roughness={0.35} metalness={0.3} />
      </RoundedBox>

      {/* Chest core emblem */}
      <mesh position={[0, -0.24, 0.37]}>
        <torusGeometry args={[0.14, 0.038, 12, 24]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.5} />
      </mesh>
      <mesh position={[0, -0.24, 0.37]}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshStandardMaterial color="#FDE047" emissive="#F59E0B" emissiveIntensity={1.4} />
      </mesh>

      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.64, -0.02, 0]}>
        <mesh position={[0, -0.28, 0]}>
          <capsuleGeometry args={[0.12, 0.36, 8, 16]} />
          <meshStandardMaterial color="#2563EB" roughness={0.35} metalness={0.25} />
        </mesh>
        <mesh position={[0, -0.56, 0]}>
          <sphereGeometry args={[0.13, 16, 16]} />
          <meshStandardMaterial color="#F1F5F9" roughness={0.25} metalness={0.2} />
        </mesh>
      </group>

      {/* Right Arm (waving) */}
      <group ref={rightArmRef} position={[0.64, -0.02, 0]}>
        <mesh position={[0, -0.28, 0]}>
          <capsuleGeometry args={[0.12, 0.36, 8, 16]} />
          <meshStandardMaterial color="#2563EB" roughness={0.35} metalness={0.25} />
        </mesh>
        <mesh position={[0, -0.56, 0]}>
          <sphereGeometry args={[0.13, 16, 16]} />
          <meshStandardMaterial color="#F1F5F9" roughness={0.25} metalness={0.2} />
        </mesh>
      </group>

      {/* Hover Thruster Base */}
      <mesh position={[0, -0.82, 0]}>
        <cylinderGeometry args={[0.32, 0.16, 0.2, 24]} />
        <meshStandardMaterial color="#0F172A" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh ref={haloRef} position={[0, -1.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.36, 0.035, 12, 32]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.6} transparent opacity={0.85} />
      </mesh>
      <mesh position={[0, -0.96, 0]}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshBasicMaterial color={accent} transparent opacity={0.7} />
      </mesh>
    </group>
  )
}
