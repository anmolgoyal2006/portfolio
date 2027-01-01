import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface ParticleFieldProps {
  count?: number
  color?: string
}

function seededValue(index: number, offset: number) {
  const value = Math.sin(index * 127.1 + offset * 311.7) * 43758.5453
  return value - Math.floor(value)
}

export default function ParticleField({
  count = 80,
  color = '#60a5fa',
  reducedMotion = false,
  seed = 0,
}: ParticleFieldProps & { reducedMotion?: boolean; seed?: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null!)

  const dummy = useMemo(() => new THREE.Object3D(), [])
  const data = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    const sizes = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      // Keep ambient pinpoints clustered gently around the 3D sculpture on the right,
      // keeping the navbar and left-hand headline column spotless and uncluttered.
      const angle = seededValue(i + seed, 0) * Math.PI * 2
      const radius = 1.6 + seededValue(i + seed, 1) * 4.4
      positions[i * 3] = 3.6 + Math.cos(angle) * radius
      positions[i * 3 + 1] = Math.sin(angle) * (radius * 0.65) - 0.35
      positions[i * 3 + 2] = -2.5 - seededValue(i + seed, 2) * 10
      speeds[i] = 0.05 + seededValue(i + seed, 3) * 0.12
      sizes[i] = seededValue(i + seed, 4)
    }
    return { positions, speeds, sizes }
  }, [count, seed])

  useFrame(({ clock }) => {
    if (count === 0 || reducedMotion) return
    const t = clock.elapsedTime
    for (let i = 0; i < count; i++) {
      const x = data.positions[i * 3]
      const y = data.positions[i * 3 + 1] + Math.sin(t * data.speeds[i] + i) * 0.1
      const z = data.positions[i * 3 + 2] + Math.cos(t * data.speeds[i] * 0.5 + i) * 0.1
      dummy.position.set(x, y, z)
      dummy.scale.setScalar(0.015 + data.sizes[i] * 0.022)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color={color} transparent opacity={0.32} depthWrite={false} />
    </instancedMesh>
  )
}
