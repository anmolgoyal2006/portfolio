import { Canvas } from '@react-three/fiber'
import { useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type ComponentType } from 'react'
import NeuralNetVisual from './NeuralNetVisual'
import TraceVisual from './TraceVisual'
import CricketVisual from './CricketVisual'
import SaharaVisual from './SaharaVisual'

type VisualType = 'studentai' | 'trace' | 'cricket' | 'sahara'

const VISUALS: Record<VisualType, ComponentType> = {
  studentai: NeuralNetVisual,
  trace: TraceVisual,
  cricket: CricketVisual,
  sahara: SaharaVisual,
}

export default function ProjectVisual3D({ type }: { type: VisualType }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { margin: '100px', once: false })
  const reducedMotion = useReducedMotion()
  const [smallScreen, setSmallScreen] = useState(false)
  const Visual = VISUALS[type]

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)')
    const update = () => setSmallScreen(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return (
    <div ref={containerRef} className="h-full w-full">
      {isInView && !smallScreen && (
        <Canvas
          camera={{ position: [0, 0, 8], fov: 45 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          dpr={[1, 1.5]}
          frameloop={reducedMotion ? 'demand' : 'always'}
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[4, 4, 4]} intensity={1} color="#cbd9ff" />
          <pointLight position={[-4, -4, 4]} intensity={0.6} color="#8844ff" />
          <Visual />
        </Canvas>
      )}
    </div>
  )
}