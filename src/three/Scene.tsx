import { Canvas } from '@react-three/fiber'
import { Suspense, useEffect, useState } from 'react'
import { ACESFilmicToneMapping } from 'three'
import CameraRig from './CameraRig'
import LightingRig from './LightingRig'
import ParticleField from './ParticleField'
import FloatingGeometry from './FloatingGeometry'

function useScenePreferences() {
  const [smallScreen, setSmallScreen] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 767px)')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setSmallScreen(mobile.matches)
      setReducedMotion(motion.matches)
    }
    update()
    mobile.addEventListener('change', update)
    motion.addEventListener('change', update)
    return () => {
      mobile.removeEventListener('change', update)
      motion.removeEventListener('change', update)
    }
  }, [])

  return { smallScreen, reducedMotion }
}

function MobileFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-bg" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(75% 45% at 85% 20%, rgba(59, 130, 246, 0.16) 0%, transparent 65%)',
        }}
      />
    </div>
  )
}

export default function Scene() {
  const { smallScreen, reducedMotion } = useScenePreferences()

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-bg" aria-hidden="true">
      {smallScreen ? (
        <MobileFallback />
      ) : (
        <Canvas
          camera={{ position: [0.2, 0.1, 8.8], fov: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            stencil: false,
          }}
          dpr={[1, 1.5]}
          frameloop={reducedMotion ? 'demand' : 'always'}
          eventSource={typeof document !== 'undefined' ? document.body : undefined}
          eventPrefix="client"
          onCreated={({ gl }) => {
            gl.toneMapping = ACESFilmicToneMapping
            gl.toneMappingExposure = 1.05
            gl.setClearColor('#080b11', 0)
          }}
        >
          <fog attach="fog" args={['#080b11', 12, 28]} />
          <Suspense fallback={null}>
            <LightingRig reducedMotion={reducedMotion} />
            <ParticleField count={72} color="#60a5fa" reducedMotion={reducedMotion} />
            <ParticleField count={32} color="#94a3b8" seed={480} reducedMotion={reducedMotion} />
            <FloatingGeometry reducedMotion={reducedMotion} />
            <CameraRig />
          </Suspense>
        </Canvas>
      )}
    </div>
  )
}
