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
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -right-16 top-16 h-72 w-72 rounded-full bg-blue/20 blur-3xl" />
      <div className="absolute right-10 bottom-24 h-64 w-64 rounded-full bg-violet/25 blur-3xl" />
      <div className="absolute right-1/3 top-1/3 h-16 w-16 rounded-full bg-orange/40 blur-2xl" />
    </div>
  )
}

export default function Scene() {
  const { smallScreen, reducedMotion } = useScenePreferences()

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      {smallScreen ? (
        <MobileFallback />
      ) : (
        <Canvas
          camera={{ position: [0.2, 0.1, 8.2], fov: 42 }}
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
            gl.toneMappingExposure = 1.12
          }}
        >
          <fog attach="fog" args={['#0c0e12', 12, 28]} />
          <Suspense fallback={null}>
            <LightingRig reducedMotion={reducedMotion} />
            <ParticleField count={220} color="#7aa2ff" reducedMotion={reducedMotion} />
            <ParticleField count={36} color="#ff7a3d" seed={480} reducedMotion={reducedMotion} />
            <FloatingGeometry reducedMotion={reducedMotion} />
            <CameraRig />
          </Suspense>
        </Canvas>
      )}
    </div>
  )
}
