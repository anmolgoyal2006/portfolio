import { useCallback, useState } from 'react'
import { MotionConfig, AnimatePresence, motion } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import ProjectUniverseSection from './sections/ProjectUniverseSection'
import SkillsSection from './sections/SkillsSection'
import JourneySection from './sections/JourneySection'
import ContactSection from './sections/ContactSection'
import ProjectRoomOverlay from './components/rooms/ProjectRoomOverlay'
import ResumeModal from './components/ResumeModal'
import { PROJECT_ROOMS, type RoomId } from './data/portfolioData'

function PortfolioShell() {
  const [enteringId, setEnteringId] = useState<RoomId | null>(null)
  const [activeRoom, setActiveRoom] = useState<RoomId | null>(null)
  const [floodColor, setFloodColor] = useState<string | null>(null)
  const [resumeOpen, setResumeOpen] = useState(false)

  const handleOpenRoom = useCallback((id: RoomId) => {
    const target = PROJECT_ROOMS.find((p) => p.id === id)
    if (!target) return

    setEnteringId(id)
    // Short doorway zoom before full-screen color flood into the room
    window.setTimeout(() => {
      setFloodColor(target.roomBg)
    }, 340)

    window.setTimeout(() => {
      setActiveRoom(id)
      setEnteringId(null)
    }, 640)

    window.setTimeout(() => {
      setFloodColor(null)
    }, 1000)
  }, [])

  const handleSwitchRoom = useCallback((id: RoomId) => {
    if (id === activeRoom) return
    const target = PROJECT_ROOMS.find((p) => p.id === id)
    if (!target) return
    setFloodColor(target.roomBg)
    window.setTimeout(() => {
      setActiveRoom(id)
    }, 240)
    window.setTimeout(() => {
      setFloodColor(null)
    }, 620)
  }, [activeRoom])

  return (
    <div className="min-h-[100dvh] overflow-x-clip">
      <Navbar />

      <main>
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <AboutSection />
        <ProjectUniverseSection onOpenRoom={handleOpenRoom} enteringId={enteringId} />
        <SkillsSection />
        <JourneySection />
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      {/* Immersive Project Room Overlay */}
      <ProjectRoomOverlay
        roomId={activeRoom}
        onClose={() => setActiveRoom(null)}
        onSwitchRoom={handleSwitchRoom}
      />

      {/* Cinematic Color-Flood Transition Overlay (matching reference video!) */}
      <AnimatePresence>
        {floodColor && (
          <motion.div
            key={floodColor}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: 'easeInOut' }}
            className="fixed inset-0 z-[110] pointer-events-none"
            style={{ backgroundColor: floodColor }}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Printable Resume Preview Modal */}
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <PortfolioShell />
      </ThemeProvider>
    </MotionConfig>
  )
}
