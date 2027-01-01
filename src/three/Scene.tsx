import { Canvas } from '@react-three/fiber'
import { useEffect, useState } from 'react'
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

export default function Scene() {
  const { smallScreen, reducedMotion } = useScenePreferences()

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      {smallScreen ? (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(68,136,255,0.12),transparent_42%),radial-gradient(ellipse_at_25%_75%,rgba(136,68,255,0.09),transparent_40%)]" />
      ) : (
        <Canvas
          camera={{ position: [0, 0, 12], fov: 50 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          dpr={[1, 1.5]}
          frameloop={reducedMotion ? 'demand' : 'always'}
          eventSource={document.body}
          eventPrefix="client"
        >
          <fog attach="fog" args={['#0c0c0c', 18, 45]} />
          <LightingRig reducedMotion={reducedMotion} />
          <ParticleField count={500} reducedMotion={reducedMotion} />
          <FloatingGeometry reducedMotion={reducedMotion} />
          <CameraRig />
        </Canvas>
      )}
    </div>
  )
}