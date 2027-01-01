import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { sceneState } from './sceneState'

const glass = {
  color: '#c9d7ff',
  metalness: 0.04,
  roughness: 0.06,
  transmission: 0.92,
  thickness: 1.15,
  ior: 1.45,
  transparent: true,
  envMapIntensity: 1.35,
} as const

const metal = {
  color: '#d5d8e2',
  metalness: 1,
  roughness: 0.16,
  envMapIntensity: 1.5,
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
      const targetY = px * 0.35
      const targetX = -py * 0.22
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.06
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.06
      groupRef.current.position.x = 2.4 + Math.sin(p * Math.PI) * 0.7
      groupRef.current.position.y = Math.sin(p * Math.PI * 2) * 0.55
      groupRef.current.rotation.z = p * 0.45
    }

    if (reducedMotion) return

    spin.current.forEach((object, index) => {
      if (!object) return
      if (object.userData.baseY === undefined) object.userData.baseY = object.position.y
      object.rotation.x += delta * (0.12 + index * 0.03)
      object.rotation.y += delta * (0.16 + index * 0.02)
      const base = object.userData.baseY as number
      object.position.y = base + Math.sin(t * 0.45 + index * 1.3) * 0.16
    })
  })

  return (
    <group ref={groupRef} position={[2.4, 0, 0]}>
      <mesh
        ref={(node) => { spin.current[0] = node }}
        position={[-0.4, 0.35, 0]}
        userData={{ baseY: 0.35 }}
      >
        <icosahedronGeometry args={[1.35, 0]} />
        <meshPhysicalMaterial {...glass} />
      </mesh>

      <mesh
        ref={(node) => { spin.current[1] = node }}
        position={[1.7, -0.35, -0.8]}
        userData={{ baseY: -0.35 }}
      >
        <torusKnotGeometry args={[0.72, 0.2, 80, 12]} />
        <meshStandardMaterial {...metal} />
      </mesh>

      <RoundedBox
        ref={(node) => { spin.current[2] = node }}
        args={[1.7, 1.05, 0.16]}
        radius={0.06}
        position={[-1.15, -1.05, 0.9]}
        userData={{ baseY: -1.05 }}
      >
        <meshPhysicalMaterial {...glass} thickness={0.4} color="#d7e4ff" />
      </RoundedBox>

      <mesh
        ref={(node) => { spin.current[3] = node }}
        position={[0.35, 1.65, -1.2]}
        userData={{ baseY: 1.65 }}
      >
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#ff7a3d"
          emissive="#ff7a3d"
          emissiveIntensity={0.85}
          metalness={0.4}
          roughness={0.25}
        />
      </mesh>

      <mesh
        ref={(node) => { spin.current[4] = node }}
        position={[2.35, 1.05, -1.6]}
        userData={{ baseY: 1.05 }}
      >
        <torusGeometry args={[0.55, 0.08, 16, 48]} />
        <meshStandardMaterial {...metal} color="#9aa3b8" />
      </mesh>

      <mesh position={[-2.1, 1.15, -1.4]} userData={{ baseY: 1.15 }} ref={(node) => { spin.current[5] = node }}>
        <sphereGeometry args={[0.28, 24, 24]} />
        <meshStandardMaterial {...metal} color="#8ea2ff" roughness={0.12} />
      </mesh>
    </group>
  )
}
