import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Send } from 'lucide-react'
import { JOURNEY_MILESTONES } from '../data/portfolioData'

export default function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.35'],
  })
  const planeProgress = useTransform(scrollYProgress, [0, 1], ['0%', '94%'])

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative scroll-mt-16 pt-28 pb-24 md:pt-32 md:pb-32 px-5 sm:px-8 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #DBEAFE 0%, #EFF6FF 45%, #F8FAFC 100%)',
        color: '#0F172A',
      }}
      aria-labelledby="journey-heading"
    >
      {/* Subtle drifting sky clouds */}
      <div
        className="pointer-events-none absolute top-16 -left-24 w-96 h-40 rounded-full bg-white/75 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-52 -right-24 w-[28rem] h-44 rounded-full bg-white/70 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-24 left-12 w-80 h-32 rounded-full bg-white/80 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-700 mb-3">
            Journey & Achievements
          </p>
          <h2
            id="journey-heading"
            className="font-expressive font-extrabold tracking-[-0.04em] leading-none text-slate-900"
            style={{ fontSize: 'clamp(2.3rem, 5vw, 4.2rem)' }}
          >
            Education & Milestones
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            From computer science fundamentals at PEC Chandigarh to full-stack platforms, real-time systems, and computer vision research.
          </p>
        </div>

        {/* Vertical Flight-Path Timeline */}
        <div className="relative">
          {/* Dashed central track */}
          <div
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 border-l-2 border-dashed border-blue-400/70"
            aria-hidden="true"
          />

          {/* Scroll-driven flying paper plane */}
          <motion.div
            style={{ top: planeProgress }}
            className="hidden md:flex absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-blue-600 text-white shadow-lg items-center justify-center rotate-[135deg]"
            aria-hidden="true"
          >
            <Send className="w-4 h-4" />
          </motion.div>

          <div className="space-y-10 md:space-y-14">
            {JOURNEY_MILESTONES.map((item, idx) => {
              const isLeft = idx % 2 === 0
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: 0.05 }}
                  className={`relative grid grid-cols-1 md:grid-cols-2 gap-6 items-center`}
                >
                  {/* Milestone Dot */}
                  <span
                    className="absolute left-5 md:left-1/2 -translate-x-1/2 top-7 md:top-1/2 md:-translate-y-1/2 w-4 h-4 rounded-full border-4 border-white shadow-md z-10"
                    style={{ backgroundColor: item.accent }}
                    aria-hidden="true"
                  />

                  <div
                    className={`pl-12 md:pl-0 ${
                      isLeft ? 'md:pr-12 md:text-right' : 'md:col-start-2 md:pl-12 md:text-left'
                    }`}
                  >
                    <div
                      className="rounded-2xl p-6 bg-white/90 backdrop-blur-sm shadow-lg transition-transform duration-200 hover:-translate-y-1"
                      style={{ border: `1px solid ${item.accent}35` }}
                    >
                      <div
                        className={`flex flex-wrap items-center gap-2 mb-2.5 ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        <span
                          className="text-[11px] font-bold uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full"
                          style={{ background: `${item.accent}1A`, color: item.accent }}
                        >
                          {item.badge}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          {item.period}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900">
                        {item.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-600 mt-1">
                        {item.subtitle}
                      </p>
                      <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
