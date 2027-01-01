import { lazy, Suspense } from 'react'
import { MotionConfig } from 'framer-motion'
import HeroSection from './sections/HeroSection'
import MarqueeSection from './sections/MarqueeSection'
import AboutSection from './sections/AboutSection'
import WhatILikeBuildingSection from './sections/WhatILikeBuildingSection'
import SkillsSection from './sections/SkillsSection'
import ProjectsSection from './sections/ProjectsSection'
import DSASection from './sections/DSASection'
import EngineeringMindsetSection from './sections/EngineeringMindsetSection'
import ContactSection from './sections/ContactSection'
import Atmosphere from './components/Atmosphere'

const Scene = lazy(() => import('./three/Scene'))

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] bg-bg text-ink" style={{ overflowX: 'clip' }}>
        <Suspense fallback={<div className="fixed inset-0 z-0 bg-bg" aria-hidden="true" />}>
          <Scene />
        </Suspense>
        <Atmosphere />
        <main className="relative z-10">
          <HeroSection />
          <MarqueeSection />
          <AboutSection />
          <WhatILikeBuildingSection />
          <SkillsSection />
          <ProjectsSection />
          <DSASection />
          <EngineeringMindsetSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  )
}
