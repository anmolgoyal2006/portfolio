import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, Line, OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { SKILL_CLUSTERS, SKILL_NODES, type SkillClusterId, type SkillNode } from '../data/portfolioData'
import CanvasErrorBoundary from '../components/CanvasErrorBoundary'

interface ConstellationProps {
  selectedId: string | null
  hoveredId: string | null
  onHover: (id: string | null) => void
  onSelect: (node: SkillNode) => void
}

const CLUSTER_HEADER_POS: Record<SkillClusterId, [number, number, number]> = {
  languages: [-6.4, 4.15, 0],
  frontend: [-0.4, 4.15, -0.6],
  backend: [6.4, 4.15, 0],
  databases: [-6.2, -0.85, 0.4],
  aiml: [0.0, -0.75, 0.3],
  tools: [6.4, -0.85, -0.3],
}

function ConstellationContent({ selectedId, hoveredId, onHover, onSelect }: ConstellationProps) {
  const groupRef = useRef<THREE.Group>(null!)
  const activeId = hoveredId ?? selectedId
  const activeNode = SKILL_NODES.find((n) => n.id === activeId) ?? null

  const edges = useMemo(() => {
    const seen = new Set<string>()
    const list: Array<{ a: SkillNode; b: SkillNode; key: string }> = []
    SKILL_NODES.forEach((a) => {
      a.related.forEach((relId) => {
        const b = SKILL_NODES.find((n) => n.id === relId)
        if (!b) return
        const key = [a.id, b.id].sort().join('::')
        if (seen.has(key)) return
        seen.add(key)
        list.push({ a, b, key })
      })
    })
    return list
  }, [])

  useFrame(({ clock }) => {
    if (groupRef.current && !activeId) {
      groupRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.1) * 0.06
    }
  })

  return (
    <group ref={groupRef}>
      {/* Cluster Titles placed cleanly above every cluster with zero overlap */}
      {(Object.keys(SKILL_CLUSTERS) as SkillClusterId[]).map((id) => {
        const c = SKILL_CLUSTERS[id]
        return (
          <Html
            key={id}
            position={CLUSTER_HEADER_POS[id]}
            center
            distanceFactor={15}
            style={{ pointerEvents: 'none' }}
          >
            <span
              className="text-[11px] font-bold uppercase tracking-[0.18em] whitespace-nowrap px-2.5 py-0.5 rounded-full"
              style={{
                color: c.color,
                background: 'rgba(5, 8, 16, 0.8)',
                border: `1px solid ${c.color}44`,
              }}
            >
              {c.label}
            </span>
          </Html>
        )
      })}

      {/* Constellation Edges */}
      {edges.map(({ a, b, key }) => {
        const isHighlighted =
          activeNode !== null && (a.id === activeNode.id || b.id === activeNode.id)
        const color = isHighlighted ? SKILL_CLUSTERS[activeNode.cluster].color : '#475569'
        return (
          <Line
            key={key}
            points={[a.position, b.position]}
            color={color}
            lineWidth={isHighlighted ? 2.4 : 1}
            transparent
            opacity={isHighlighted ? 0.95 : activeNode ? 0.14 : 0.34}
          />
        )
      })}

      {/* Technology Nodes — ALL 100% readable by default, gentle dim on focus */}
      {SKILL_NODES.map((node) => {
        const clusterColor = SKILL_CLUSTERS[node.cluster].color
        const isSelf = activeId === node.id
        const isRelated = activeNode?.related.includes(node.id) ?? false
        const dimmed = activeNode !== null && !isSelf && !isRelated
        const radius = isSelf ? 0.27 : isRelated ? 0.21 : 0.17

        return (
          <group key={node.id} position={node.position}>
            <mesh
              onPointerOver={(e) => {
                e.stopPropagation()
                document.body.style.cursor = 'pointer'
                onHover(node.id)
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'default'
                onHover(null)
              }}
              onClick={(e) => {
                e.stopPropagation()
                onSelect(node)
              }}
            >
              <sphereGeometry args={[radius, 20, 20]} />
              <meshStandardMaterial
                color={isSelf ? '#FFFFFF' : clusterColor}
                emissive={clusterColor}
                emissiveIntensity={isSelf ? 2.2 : isRelated ? 1.4 : dimmed ? 0.35 : 0.9}
                transparent
                opacity={dimmed ? 0.45 : 1}
              />
            </mesh>

            <Html
              position={[0, radius + 0.28, 0]}
              center
              distanceFactor={14}
              style={{ pointerEvents: 'none' }}
            >
              <span
                className="text-[11px] font-semibold whitespace-nowrap transition-opacity duration-200 px-2 py-0.5 rounded-md"
                style={{
                  color: isSelf ? '#FFFFFF' : isRelated ? '#FFFFFF' : '#E2E8F0',
                  opacity: dimmed ? 0.48 : 1,
                  background: isSelf ? clusterColor : 'rgba(6, 10, 20, 0.86)',
                  border: isSelf ? `1px solid #FFFFFF` : isRelated ? `1px solid ${clusterColor}` : '1px solid rgba(148,163,184,0.22)',
                  textShadow: isSelf ? '0 1px 4px rgba(0,0,0,0.45)' : 'none',
                }}
              >
                {node.name}
              </span>
            </Html>
          </group>
        )
      })}
    </group>
  )
}

export default function SkillsConstellation(props: ConstellationProps) {
  return (
    <CanvasErrorBoundary fallback={<div className="w-full h-full" />}>
      <Canvas
        camera={{ position: [0, 0.25, 13.8], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.55} />
        <pointLight position={[0, 5, 8]} intensity={10} color="#93C5FD" />
        <Stars radius={45} depth={30} count={650} factor={2.2} saturation={0.25} fade speed={0.4} />
        <ConstellationContent {...props} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI * 0.58}
          minPolarAngle={Math.PI * 0.38}
          maxAzimuthAngle={Math.PI * 0.24}
          minAzimuthAngle={-Math.PI * 0.24}
        />
      </Canvas>
    </CanvasErrorBoundary>
  )
}
