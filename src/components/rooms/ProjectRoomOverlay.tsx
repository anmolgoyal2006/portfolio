import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowUpRight, CheckCircle2, X } from 'lucide-react'
import { PROJECT_ROOMS, type RoomId } from '../../data/portfolioData'
import { CricketClashLab, StudentAILab, TraceLab } from './ProjectLabs'

const StudentAIScene = lazy(() => import('../../three/rooms/StudentAIScene'))
const CricketScene = lazy(() => import('../../three/rooms/CricketScene'))
const TraceScene = lazy(() => import('../../three/rooms/TraceScene'))

interface ProjectRoomOverlayProps {
  roomId: RoomId | null
  onClose: () => void
  onSwitchRoom: (id: RoomId) => void
}

export default function ProjectRoomOverlay({
  roomId,
  onClose,
  onSwitchRoom,
}: ProjectRoomOverlayProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const detailsRef = useRef<HTMLDivElement>(null)
  const [aiMode, setAiMode] = useState('overview')
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const project = PROJECT_ROOMS.find((p) => p.id === roomId) ?? null

  useEffect(() => {
    if (!roomId) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (scrollRef.current) scrollRef.current.scrollTop = 0
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) setLightboxOpen(false)
        else onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [roomId, lightboxOpen, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[90] flex flex-col"
          style={{
            background: `linear-gradient(180deg, ${project.roomBg} 0%, ${project.roomBgDeep} 38%, #070B14 100%)`,
          }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} interactive room`}
        >
          {/* Top Bar: Leave Room | Centered Room Switcher | Skip to Details — zero bottom overlap forever */}
          <div className="relative z-30 flex items-center justify-between gap-3 px-4 sm:px-7 py-3.5 bg-black/30 backdrop-blur-md border-b border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 transition-colors flex-none"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Leave room</span>
            </button>

            <div className="hidden md:inline-flex items-center gap-1.5 rounded-full p-1 bg-black/45 border border-white/15">
              {PROJECT_ROOMS.map((room) => {
                const active = room.id === project.id
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => onSwitchRoom(room.id)}
                    className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition-all"
                    style={{
                      background: active ? room.accent : 'transparent',
                      color: active ? '#FFFFFF' : '#CBD5E1',
                    }}
                  >
                    <span className="w-2 h-2 rounded-full" style={{ background: active ? '#FFFFFF' : room.accent }} />
                    <span>{room.name}</span>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => detailsRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 transition-colors flex-none"
            >
              <span>Skip to details</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile room switcher strip directly below top bar */}
          <div className="flex md:hidden items-center justify-center gap-1.5 px-4 py-2 bg-black/25 border-b border-white/10">
            {PROJECT_ROOMS.map((room) => {
              const active = room.id === project.id
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => onSwitchRoom(room.id)}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold"
                  style={{
                    background: active ? room.accent : 'rgba(255,255,255,0.08)',
                    color: '#FFFFFF',
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: active ? '#FFFFFF' : room.accent }} />
                  <span>{room.name}</span>
                </button>
              )
            })}
          </div>

          {/* Scrollable Room Content */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto pb-20">
            {/* Hero 3D Room Stage */}
            <div className="relative flex flex-col items-center justify-center px-5 pt-6 pb-14 overflow-hidden">
              {/* Oversized background ghost title */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
              >
                <span
                  className="font-display font-bold uppercase tracking-[-0.04em] whitespace-nowrap select-none opacity-[0.09] text-white"
                  style={{ fontSize: 'clamp(5rem, 17vw, 17rem)' }}
                >
                  {project.name}
                </span>
              </div>

              {/* 3D Environment — full-width with soft bottom blend, zero side seams */}
              <div
                className="relative z-10 w-full -mx-5 px-0 h-[360px] sm:h-[410px] lg:h-[450px]"
                style={{
                  width: 'calc(100% + 2.5rem)',
                  WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 88%, transparent 100%)',
                  maskImage: 'linear-gradient(to bottom, #000 0%, #000 88%, transparent 100%)',
                }}
              >
                <Suspense
                  fallback={
                    <div className="w-full h-full flex items-center justify-center text-white/70 text-sm">
                      Loading {project.name} 3D world...
                    </div>
                  }
                >
                  {project.id === 'studentai' && <StudentAIScene mode={aiMode} />}
                  {project.id === 'cricket' && <CricketScene />}
                  {project.id === 'trace' && <TraceScene />}
                </Suspense>
              </div>

              {/* Room Hero Text + Interactive Mood/Mode Strip for StudentAI */}
              <div className="relative z-10 text-center max-w-3xl mt-1">
                <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] mb-1.5" style={{ color: project.accentLight }}>
                  {project.number} · {project.shortTag} · {project.period}
                </p>
                <h2
                  className="font-display font-bold tracking-[-0.03em] text-white leading-tight"
                  style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.6rem)' }}
                >
                  {project.name}
                </h2>
                <p className="mt-2 text-sm sm:text-base md:text-lg text-white/85 max-w-2xl mx-auto">
                  {project.headline}
                </p>

                {project.id === 'studentai' && (
                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {[
                      { id: 'overview', label: 'Overview' },
                      { id: 'rag', label: 'RAG Mode' },
                      { id: 'ocr', label: 'OCR Engine' },
                      { id: 'alerts', label: 'FCM Alerts' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setAiMode(m.id)}
                        className="rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all"
                        style={{
                          background: aiMode === m.id ? '#FFFFFF' : 'rgba(255,255,255,0.12)',
                          color: aiMode === m.id ? '#1E1B4B' : '#FFFFFF',
                        }}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="pill-btn bg-white text-slate-950 hover:bg-slate-100"
                    >
                      <span>Open Live Demo</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="pill-btn bg-black/30 text-white border border-white/25 hover:bg-black/45"
                  >
                    <span>GitHub Source</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Deep Engineering Details */}
            <div ref={detailsRef} className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10 pt-6">
              {/* Verified Metrics Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl p-6"
                    style={{
                      background: 'rgba(6, 10, 20, 0.62)',
                      border: `1px solid ${project.accent}44`,
                    }}
                  >
                    <p
                      className="font-display font-bold text-3xl sm:text-4xl leading-none tabular-nums"
                      style={{ color: project.accentLight }}
                    >
                      {m.value}
                    </p>
                    <p className="text-sm font-medium text-slate-200 mt-2.5">{m.label}</p>
                  </div>
                ))}
              </div>

              {/* Uncropped Live Interface Screenshot + Highlights */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                <div className="lg:col-span-7">
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="w-full rounded-2xl overflow-hidden border border-white/15 bg-[#090D16] shadow-2xl cursor-zoom-in block text-left"
                  >
                    <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/10 bg-[#0B101C]">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                      <span className="ml-2 text-[11px] text-slate-400 truncate">
                        {project.liveUrl ?? project.githubUrl}
                      </span>
                    </div>
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-auto block object-contain"
                    />
                  </button>
                  <p className="mt-2 text-xs text-slate-400">
                    Uncropped interface preview — click to inspect at full resolution.
                  </p>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <h3 className="font-display font-bold text-xl text-white mb-2">Overview</h3>
                    <p className="text-sm text-slate-200 leading-relaxed">{project.description}</p>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-sm uppercase tracking-[0.14em] mb-3" style={{ color: project.accentLight }}>
                      Engineering Highlights
                    </h3>
                    <ul className="space-y-2.5">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-sm text-slate-200 leading-snug">
                          <CheckCircle2 className="w-4 h-4 flex-none mt-0.5" style={{ color: project.accentLight }} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/10 text-white border border-white/15"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bespoke Interactive Technical Architecture Labs */}
              <div className="pt-4">
                <h3 className="font-expressive font-extrabold text-2xl sm:text-3xl text-white mb-5">
                  Interactive System Architecture
                </h3>
                {project.id === 'studentai' && <StudentAILab />}
                {project.id === 'cricket' && <CricketClashLab />}
                {project.id === 'trace' && <TraceLab />}
              </div>
            </div>
          </div>

          {/* Image Lightbox */}
          {lightboxOpen && (
            <div
              className="fixed inset-0 z-[130] flex items-center justify-center bg-black/90 p-4 sm:p-8"
              onClick={() => setLightboxOpen(false)}
            >
              <div className="relative max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="absolute -top-11 right-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold bg-white/15 text-white hover:bg-white/25"
                >
                  <X className="w-4 h-4" /> Close
                </button>
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="w-full h-auto max-h-[84dvh] object-contain rounded-xl border border-white/20"
                />
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
