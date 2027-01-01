import { lazy, Suspense, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, DoorOpen } from 'lucide-react'
import { PROJECT_ROOMS, type RoomId } from '../data/portfolioData'

const PortalsScene = lazy(() => import('../three/PortalsScene'))

interface ProjectUniverseSectionProps {
  onOpenRoom: (id: RoomId) => void
  enteringId: RoomId | null
}

export default function ProjectUniverseSection({
  onOpenRoom,
  enteringId,
}: ProjectUniverseSectionProps) {
  const [hoveredId, setHoveredId] = useState<RoomId | null>('cricket')
  const activeProject = PROJECT_ROOMS.find((p) => p.id === (hoveredId ?? 'cricket')) ?? PROJECT_ROOMS[1]

  return (
    <section
      id="projects"
      className="relative scroll-mt-16 min-h-[100dvh] pt-28 pb-20 md:pt-32 md:pb-24 px-5 sm:px-8 flex flex-col justify-between overflow-hidden"
      style={{
        background: 'radial-gradient(65% 55% at 50% 42%, #131B30 0%, #070A12 72%)',
        color: '#F8FAFC',
      }}
      aria-labelledby="projects-heading"
    >
      {/* Top Heading */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-400 mb-3">
          Project Universe
        </p>
        <h2
          id="projects-heading"
          className="font-expressive font-extrabold tracking-[-0.04em] leading-none"
          style={{ fontSize: 'clamp(2.25rem, 4.8vw, 4.25rem)' }}
        >
          Explore my projects
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
          Hover a doorway to peek inside, or click to enter its interactive 3D world and engineering breakdown.
        </p>
      </div>

      {/* Desktop 3D Theatrical Portal Stage — full-bleed width, tall height & soft bottom fade */}
      <div
        className="relative z-10 w-full -mx-5 sm:-mx-8 px-0 mt-2 hidden md:block h-[500px] lg:h-[580px]"
        style={{
          width: 'calc(100% + 4rem)',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)',
        }}
      >
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
              Loading 3D Project Portals...
            </div>
          }
        >
          <PortalsScene
            projects={PROJECT_ROOMS}
            hoveredId={hoveredId}
            enteringId={enteringId}
            onHover={(id) => {
              if (id) setHoveredId(id)
            }}
            onSelect={onOpenRoom}
          />
        </Suspense>
      </div>

      {/* Touch / Mobile Friendly Portal Cards */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto my-8 md:hidden">
        {PROJECT_ROOMS.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => onOpenRoom(project.id)}
            className="text-left rounded-2xl p-5 transition-transform active:scale-[0.98]"
            style={{
              background: `linear-gradient(160deg, ${project.roomBgDeep} 0%, #090D16 100%)`,
              border: `1px solid ${project.accent}66`,
              boxShadow: `0 12px 30px ${project.accent}22`,
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-display font-bold text-2xl" style={{ color: project.accentLight }}>
                {project.number}
              </span>
              <DoorOpen className="w-5 h-5" style={{ color: project.accentLight }} />
            </div>
            <h3 className="font-display font-bold text-xl text-white">{project.name}</h3>
            <p className="text-xs text-slate-300 mt-1">{project.doorSubtitle}</p>
            <span
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold"
              style={{ color: project.accentLight }}
            >
              Open room <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        ))}
      </div>

      {/* Bottom Interactive Active Door Info + Open CTA (bold & readable) */}
      <div className="relative z-10 max-w-4xl mx-auto w-full text-center -mt-2 md:-mt-6 pt-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="flex flex-col items-center gap-3.5"
          >
            <div
              className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.18em]"
              style={{ color: activeProject.accentLight }}
            >
              <span>{activeProject.number}</span>
              <span>·</span>
              <span>{activeProject.shortTag}</span>
            </div>
            <h3
              className="font-display font-bold text-white leading-none tracking-[-0.03em]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)' }}
            >
              {activeProject.name}
            </h3>
            <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              {activeProject.headline}
            </p>
            <button
              type="button"
              onClick={() => onOpenRoom(activeProject.id)}
              className="pill-btn mt-2 !px-8 !py-3.5 !text-sm"
              style={{
                background: activeProject.accent,
                color: '#FFFFFF',
                boxShadow: `0 12px 32px ${activeProject.accent}60`,
              }}
            >
              <DoorOpen className="w-5 h-5" />
              <span>Open {activeProject.name}</span>
            </button>
          </motion.div>
        </AnimatePresence>

        {/* Quick Door Selector Pills */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {PROJECT_ROOMS.map((p) => {
            const active = activeProject.id === p.id
            return (
              <button
                key={p.id}
                type="button"
                onMouseEnter={() => setHoveredId(p.id)}
                onClick={() => onOpenRoom(p.id)}
                className="inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200"
                style={{
                  background: active ? `${p.accent}2E` : 'rgba(255,255,255,0.06)',
                  border: `1px solid ${active ? p.accentLight : 'rgba(148,163,184,0.22)'}`,
                  color: active ? '#FFFFFF' : '#E2E8F0',
                }}
              >
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.accent }} />
                <span>{p.name}</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
