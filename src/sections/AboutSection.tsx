import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Cpu, Database, Eye, Layers, Sparkles, Terminal } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

function WordReveal({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.88', 'end 0.5'],
  })
  const words = text.split(' ')

  return (
    <p
      ref={ref}
      className="font-display font-medium leading-[1.45] tracking-[-0.015em]"
      style={{ fontSize: 'clamp(1.25rem, 2.15vw, 1.85rem)' }}
    >
      {words.map((word, idx) => (
        <RevealWord
          key={`${word}-${idx}`}
          word={word}
          progress={scrollYProgress}
          start={idx / words.length}
          end={Math.min(1, (idx + 1.5) / words.length)}
        />
      ))}
    </p>
  )
}

function RevealWord({
  word,
  progress,
  start,
  end,
}: {
  word: string
  progress: ReturnType<typeof useScroll>['scrollYProgress']
  start: number
  end: number
}) {
  const opacity = useTransform(progress, [start, end], [0.32, 1])
  return (
    <motion.span style={{ opacity, display: 'inline-block', marginRight: '0.28em' }}>
      {word}
    </motion.span>
  )
}

const PILLARS = [
  { icon: Layers, label: 'Full-Stack Engineering', color: '#3B82F6' },
  { icon: Database, label: 'Backend Architecture', color: '#8B5CF6' },
  { icon: Sparkles, label: 'AI-Powered Apps & RAG', color: '#F59E0B' },
  { icon: Eye, label: 'Computer Vision & Re-ID', color: '#06B6D4' },
  { icon: Terminal, label: 'DSA & Algorithms (C++)', color: '#10B981' },
  { icon: Cpu, label: 'Real-Time Systems', color: '#F97316' },
]

const ACHIEVEMENT_COLORS = ['#EA580C', '#7C3AED', '#2563EB', '#059669']

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-16 pt-28 pb-24 md:pt-36 md:pb-32 px-6 sm:px-10 overflow-hidden transition-colors duration-500"
      style={{
        backgroundColor: 'var(--bg-about)',
        color: 'var(--ink-about)',
      }}
      aria-labelledby="about-heading"
    >
      {/* Subtle architectural grid lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Clean Bold Headline + Portrait Medallion */}
          <div className="lg:col-span-5 flex flex-col gap-9">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6 }}
            >
              <p
                className="text-xs font-bold uppercase tracking-[0.2em] mb-4"
                style={{ color: '#2563EB' }}
              >
                About Me
              </p>
              <h2
                id="about-heading"
                className="font-display font-bold leading-[1.02] tracking-[-0.035em]"
                style={{ fontSize: 'clamp(2.6rem, 4.8vw, 4.1rem)' }}
              >
                From idea
                <br />
                to <span style={{ color: '#2563EB' }}>live</span>{' '}
                <span style={{ color: '#F59E0B' }}>product</span>
              </h2>
            </motion.div>

            {/* Portrait + PEC Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="flex items-center gap-5"
            >
              <div className="relative flex-none">
                <div
                  className="absolute -inset-1.5 rounded-full opacity-80"
                  style={{
                    background: 'conic-gradient(from 0deg, #3B82F6, #8B5CF6, #F59E0B, #10B981, #3B82F6)',
                  }}
                  aria-hidden="true"
                />
                <div
                  className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-[3px]"
                  style={{ borderColor: 'var(--bg-about)', background: '#CBD5E1' }}
                >
                  <img
                    src="/anmol.jpg"
                    alt="Portrait of Anmol Goyal"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <p className="font-display font-bold text-lg leading-tight">{PROFILE.name}</p>
                <p className="text-sm leading-snug" style={{ color: 'var(--ink-about-soft)' }}>
                  {PROFILE.degree}
                </p>
                <p className="text-xs font-semibold" style={{ color: '#2563EB' }}>
                  PEC Chandigarh · {PROFILE.duration}
                </p>
                <p className="text-xs font-medium" style={{ color: 'var(--ink-about-soft)' }}>
                  CGPA {PROFILE.cgpa} / 10
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Readable Narrative + Core Pillars */}
          <div className="lg:col-span-7 flex flex-col gap-9 lg:pt-8">
            <WordReveal text={PROFILE.bio} />

            {/* Core Pillars */}
            <div className="flex flex-wrap gap-3">
              {PILLARS.map(({ icon: Icon, label, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ delay: i * 0.04, duration: 0.4 }}
                  whileHover={{ y: -2 }}
                  className="inline-flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-medium border cursor-default"
                  style={{
                    borderColor: `${color}45`,
                    backgroundColor: `${color}12`,
                  }}
                >
                  <Icon className="w-4 h-4 flex-none" style={{ color }} />
                  <span>{label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width Spacious Achievement Strip — zero crowding or colliding numbers */}
        <div
          className="mt-16 md:mt-20 pt-10 md:pt-12 border-t grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10"
          style={{ borderColor: 'rgba(100,116,139,0.22)' }}
        >
          {PROFILE.achievements.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: i * 0.06, duration: 0.48 }}
              className="flex flex-col gap-2"
            >
              <span
                className="font-display font-bold leading-none tracking-[-0.03em] tabular-nums"
                style={{
                  fontSize: 'clamp(2.1rem, 3.2vw, 2.85rem)',
                  color: ACHIEVEMENT_COLORS[i % ACHIEVEMENT_COLORS.length],
                }}
              >
                {item.value}
              </span>
              <span className="text-sm font-bold leading-snug">{item.label}</span>
              <span
                className="text-xs sm:text-[13px] leading-relaxed"
                style={{ color: 'var(--ink-about-soft)' }}
              >
                {item.detail}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
