import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'
import { useMemo, useRef } from 'react'

const LAYERS = [4, 6, 5, 3]

export default function NeuralNetVisual() {
  const groupRef = useRef<THREE.Group>(null!)

  // Generate node positions per layer
  const nodes = useMemo(() => {
    const out: { pos: THREE.Vector3; layer: number; idx: number }[] = []
    LAYERS.forEach((count, l) => {
      const x = (l - (LAYERS.length - 1) / 2) * 2.4
      for (let i = 0; i < count; i++) {
        const y = (i - (count - 1) / 2) * 1.1
        out.push({ pos: new THREE.Vector3(x, y, 0), layer: l, idx: i })
      }
    })
    return out
  }, [])

  // Edges between consecutive layers
  const edges = useMemo(() => {
    const out: [THREE.Vector3, THREE.Vector3][] = []
    for (let l = 0; l < LAYERS.length - 1; l++) {
      const layerA = nodes.filter((n) => n.layer === l)
      const layerB = nodes.filter((n) => n.layer === l + 1)
      layerA.forEach((a) => layerB.forEach((b) => out.push([a.pos, b.pos])))
    }
    return out
  }, [nodes])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.2) * 0.3
      groupRef.current.rotation.x = Math.cos(t * 0.15) * 0.15
    }
  })

  return (
    <group ref={groupRef}>
      {/* Edges */}
      {edges.map(([a, b], i) => (
        <Line key={i} points={[a, b]} color="#4f7a8a" transparent opacity={0.25} />
      ))}
      {/* Nodes */}
      {nodes.map((n, i) => (
        <mesh key={i} position={n.pos}>
          <sphereGeometry args={[0.22, 16, 16]} />
          <meshStandardMaterial
            metalness={0.6}
            roughness={0.3}
            color="#9fc3d4"
            emissive="#4f7a8a"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
      {/* Pulsing highlight on input layer */}
      <mesh position={nodes[0].pos}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial color="#4488ff" transparent opacity={0.8} />
      </mesh>
    </group>
  )
}