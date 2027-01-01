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

export default function ParticleField({ count = 800, color = '#8ba7b8', reducedMotion = false, seed = 0 }: ParticleFieldProps & { reducedMotion?: boolean; seed?: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null!)

  const dummy = useMemo(() => new THREE.Object3D(), [])
  const data = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    const sizes = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (seededValue(i + seed, 0) - 0.5) * 30
      positions[i * 3 + 1] = (seededValue(i + seed, 1) - 0.5) * 30
      positions[i * 3 + 2] = (seededValue(i + seed, 2) - 0.5) * 30 - 5
      speeds[i] = 0.05 + seededValue(i + seed, 3) * 0.15
      sizes[i] = seededValue(i + seed, 4)
    }
    return { positions, speeds, sizes }
  }, [count, seed])

  useFrame(({ clock }) => {
    if (count === 0 || reducedMotion) return
    const t = clock.elapsedTime
    for (let i = 0; i < count; i++) {
      const x = data.positions[i * 3]
      const y = data.positions[i * 3 + 1] + Math.sin(t * data.speeds[i] + i) * 0.15
      const z = data.positions[i * 3 + 2] + Math.cos(t * data.speeds[i] * 0.5 + i) * 0.15
      dummy.position.set(x, y, z)
      dummy.scale.setScalar(0.04 + data.sizes[i] * 0.06)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color={color} transparent opacity={0.5} depthWrite={false} />
    </instancedMesh>
  )
}