import HeroSection from './sections/HeroSection'
import MarqueeSection from './sections/MarqueeSection'
import AboutSection from './sections/AboutSection'
import WhatILikeBuildingSection from './sections/WhatILikeBuildingSection'
import SkillsSection from './sections/SkillsSection'
import ProjectsSection from './sections/ProjectsSection'
import DSASection from './sections/DSASection'
import EngineeringMindsetSection from './sections/EngineeringMindsetSection'
import ContactSection from './sections/ContactSection'

export default function App() {
  return (
    <div style={{ overflowX: 'clip', backgroundColor: '#0c0c0c' }}>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <WhatILikeBuildingSection />
      <SkillsSection />
      <ProjectsSection />
      <DSASection />
      <EngineeringMindsetSection />
      <ContactSection />
    </div>
  )
}
