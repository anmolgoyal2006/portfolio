import { lazy, Suspense, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RotateCcw, Sparkles } from 'lucide-react'
import { SKILL_CLUSTERS, SKILL_NODES, type SkillNode } from '../data/portfolioData'

const SkillsConstellation = lazy(() => import('../three/SkillsConstellation'))

export default function SkillsSection() {
  // Start with NO node pre-selected so every single star & label is bright and 100% readable
  const [selected, setSelected] = useState<SkillNode | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const displayNode = SKILL_NODES.find((n) => n.id === hoveredId) ?? selected
  const cluster = displayNode ? SKILL_CLUSTERS[displayNode.cluster] : null

  const handleToggleSelect = (node: SkillNode) => {
    setSelected((prev) => (prev?.id === node.id ? null : node))
  }

  return (
    <section
      id="skills"
      className="relative scroll-mt-16 pt-28 pb-24 md:pt-32 md:pb-28 px-5 sm:px-8 overflow-hidden"
      style={{
        background: 'radial-gradient(70% 60% at 50% 50%, #10162B 0%, #05070E 78%)',
        color: '#F8FAFC',
      }}
      aria-labelledby="skills-heading"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-400 mb-3">
            Engineering Lab
          </p>
          <h2
            id="skills-heading"
            className="font-display font-bold tracking-[-0.035em] leading-none"
            style={{ fontSize: 'clamp(2.4rem, 4.8vw, 4.1rem)' }}
          >
            Skills Constellation
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            No arbitrary percentage bars — hover or click any star in the 3D universe to highlight related technologies and projects.
          </p>
        </div>

        {/* Interactive 3D Constellation Universe (Desktop) */}
        <div className="hidden md:block relative h-[520px] lg:h-[580px] w-full rounded-3xl overflow-hidden border border-white/10 bg-[#04060D]/70">
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center text-slate-300 text-sm">
                Mapping 3D technology constellation...
              </div>
            }
          >
            <SkillsConstellation
              selectedId={selected?.id ?? null}
              hoveredId={hoveredId}
              onHover={setHoveredId}
              onSelect={handleToggleSelect}
            />
          </Suspense>

          {/* Compact top controls */}
          <div className="absolute top-4 left-5 right-5 flex items-center justify-between pointer-events-none">
            <span className="text-xs font-medium text-slate-300 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
              Drag gently to orbit · Hover or click any node to inspect connections
            </span>
            {selected && (
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="pointer-events-auto inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full border border-white/20 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Show all
              </button>
            )}
          </div>
        </div>

        {/* Selected Node Details Bar */}
        <AnimatePresence mode="wait">
          {displayNode && cluster ? (
            <motion.div
              key={displayNode.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="mt-6 rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              style={{
                background: `linear-gradient(120deg, ${cluster.color}20 0%, rgba(11,14,23,0.95) 60%)`,
                border: `1px solid ${cluster.color}66`,
              }}
            >
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Sparkles className="w-4 h-4" style={{ color: cluster.color }} />
                  <span className="font-display font-bold text-xl text-white">
                    {displayNode.name}
                  </span>
                  <span
                    className="text-[11px] font-bold uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full"
                    style={{ background: `${cluster.color}28`, color: cluster.color }}
                  >
                    {cluster.label}
                  </span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{displayNode.description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs uppercase tracking-wider text-slate-400 mr-1">
                  Used in:
                </span>
                {displayNode.projects.map((p) => (
                  <span
                    key={p}
                    className="text-xs font-semibold px-3 py-1 rounded-full bg-white/10 text-white border border-white/15"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-6 rounded-2xl px-6 py-4 text-center text-sm text-slate-300 border border-white/10 bg-white/[0.03]"
            >
              Hover or click any technology node above (or a skill pill below) to highlight related technologies and see where I used it.
            </motion.div>
          )}
        </AnimatePresence>

        {/* Crisp Cluster Grid (Mobile + Quick Reference on Desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
          {(Object.keys(SKILL_CLUSTERS) as Array<keyof typeof SKILL_CLUSTERS>).map((clusterId) => {
            const c = SKILL_CLUSTERS[clusterId]
            const nodes = SKILL_NODES.filter((n) => n.cluster === clusterId)
            return (
              <div
                key={clusterId}
                className="rounded-2xl p-5"
                style={{
                  background: 'rgba(15, 23, 42, 0.72)',
                  border: '1px solid rgba(148,163,184,0.18)',
                }}
              >
                <p
                  className="text-xs font-bold uppercase tracking-[0.16em] mb-3.5"
                  style={{ color: c.color }}
                >
                  {c.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {nodes.map((n) => {
                    const isActive = displayNode?.id === n.id
                    const isRel = displayNode?.related.includes(n.id) ?? false
                    return (
                      <button
                        key={n.id}
                        type="button"
                        onMouseEnter={() => setHoveredId(n.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onClick={() => handleToggleSelect(n)}
                        className="rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all"
                        style={{
                          background: isActive ? c.color : isRel ? `${c.color}2E` : 'rgba(255,255,255,0.08)',
                          color: isActive ? '#05070E' : '#F1F5F9',
                          border: `1px solid ${isActive || isRel ? c.color : 'rgba(148,163,184,0.22)'}`,
                        }}
                      >
                        {n.name}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
