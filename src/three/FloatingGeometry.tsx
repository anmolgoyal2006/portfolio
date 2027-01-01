import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { sceneState } from './sceneState'

const glass = {
  color: '#bfdbfe',
  metalness: 0.08,
  roughness: 0.08,
  transmission: 0.88,
  thickness: 0.9,
  ior: 1.48,
  transparent: true,
  opacity: 0.9,
  envMapIntensity: 1.25,
} as const

const metal = {
  color: '#94a3b8',
  metalness: 0.92,
  roughness: 0.22,
  envMapIntensity: 1.4,
} as const

export default function FloatingGeometry({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const groupRef = useRef<THREE.Group>(null!)
  const spin = useRef<Array<THREE.Object3D | null>>([])

  useFrame(({ clock }, delta) => {
    const t = reducedMotion ? 0 : clock.elapsedTime
    const p = sceneState.progress
    const px = sceneState.pointerX
    const py = sceneState.pointerY

    if (groupRef.current) {
      const targetY = px * 0.28
      const targetX = -py * 0.18
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.05
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.05
      groupRef.current.position.x = 3.55 + Math.sin(p * Math.PI) * 0.5
      groupRef.current.position.y = 0.05 + Math.sin(p * Math.PI * 2) * 0.45
      groupRef.current.rotation.z = p * 0.35
    }

    if (reducedMotion) return

    spin.current.forEach((object, index) => {
      if (!object) return
      if (object.userData.baseY === undefined) object.userData.baseY = object.position.y
      object.rotation.x += delta * (0.1 + index * 0.025)
      object.rotation.y += delta * (0.14 + index * 0.02)
      const base = object.userData.baseY as number
      object.position.y = base + Math.sin(t * 0.42 + index * 1.3) * 0.14
    })
  })

  return (
    <group ref={groupRef} position={[3.55, 0.05, 0]} scale={0.9}>
      <mesh
        ref={(node) => { spin.current[0] = node }}
        position={[-0.3, 0.35, 0]}
        userData={{ baseY: 0.35 }}
      >
        <icosahedronGeometry args={[1.25, 0]} />
        <meshPhysicalMaterial {...glass} />
      </mesh>

      <mesh
        ref={(node) => { spin.current[1] = node }}
        position={[1.55, -0.35, -0.85]}
        userData={{ baseY: -0.35 }}
      >
        <torusKnotGeometry args={[0.66, 0.17, 88, 14]} />
        <meshStandardMaterial {...metal} color="#cbd5e1" />
      </mesh>

      <RoundedBox
        ref={(node) => { spin.current[2] = node }}
        args={[1.55, 0.96, 0.14]}
        radius={0.07}
        position={[-1.05, -1.05, 0.75]}
        userData={{ baseY: -1.05 }}
      >
        <meshPhysicalMaterial {...glass} thickness={0.45} color="#dbeafe" />
      </RoundedBox>

      <mesh
        ref={(node) => { spin.current[3] = node }}
        position={[0.35, 1.55, -1.1]}
        userData={{ baseY: 1.55 }}
      >
        <octahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#2563eb"
          emissiveIntensity={0.95}
          metalness={0.5}
          roughness={0.22}
        />
      </mesh>

      <mesh
        ref={(node) => { spin.current[4] = node }}
        position={[2.05, 1.0, -1.45]}
        userData={{ baseY: 1.0 }}
      >
        <torusGeometry args={[0.5, 0.07, 16, 48]} />
        <meshStandardMaterial {...metal} color="#64748b" />
      </mesh>

      <mesh
        position={[-1.65, 1.1, -1.3]}
        userData={{ baseY: 1.1 }}
        ref={(node) => { spin.current[5] = node }}
      >
        <sphereGeometry args={[0.24, 24, 24]} />
        <meshStandardMaterial {...metal} color="#60a5fa" roughness={0.14} />
      </mesh>
    </group>
  )
}
