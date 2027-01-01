import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'
import OutlineButton from '../components/OutlineButton'

const TOPICS = [
  { label: 'Dynamic Programming', color: '#4f7a8a' },
  { label: 'Graphs',              color: '#5a7a4a' },
  { label: 'Trees',               color: '#7a5a8a' },
  { label: 'Heaps',               color: '#7a6a3a' },
  { label: 'Sliding Window',      color: '#4a6a7a' },
  { label: 'Union-Find',          color: '#6a4a7a' },
  { label: 'Monotonic Stack',     color: '#4a7a5a' },
  { label: 'Binary Search',       color: '#5a4a8a' },
]

/* Animated radial progress ring */
function ProgressRing({
  radius,
  stroke,
  progress,
  color,
}: {
  radius: number
  stroke: number
  progress: number   // 0–1
  color: string
}) {
  const circ = 2 * Math.PI * radius
  const dash = circ * progress

  return (
    <svg
      width={(radius + stroke) * 2}
      height={(radius + stroke) * 2}
      className="absolute"
      aria-hidden="true"
    >
      {/* Track */}
      <circle
        cx={radius + stroke}
        cy={radius + stroke}
        r={radius}
        fill="none"
        stroke="rgba(215,226,234,0.06)"
        strokeWidth={stroke}
      />
      {/* Progress arc */}
      <motion.circle
        cx={radius + stroke}
        cy={radius + stroke}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${circ}`}
        strokeDashoffset={circ}
        transform={`rotate(-90 ${radius + stroke} ${radius + stroke})`}
        animate={{ strokeDashoffset: circ - dash }}
        transition={{ duration: 1.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.4 }}
      />
    </svg>
  )
}

/* Sparse constellation of dots — decorative background */
function Constellation() {
  const pts = [
    [12,15],[28,8],[45,22],[62,10],[78,18],[92,6],
    [5,45],[22,38],[40,52],[58,42],[74,55],[90,35],
    [15,72],[35,65],[52,78],[68,68],[85,75],
  ]
  const edges = [
    [0,1],[1,2],[2,3],[3,4],[4,5],
    [6,7],[7,8],[8,9],[9,10],[10,11],
    [12,13],[13,14],[14,15],[15,16],
    [0,6],[7,13],[4,10],[10,16],
  ]

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 100 90"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {edges.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={`${pts[a][0]}%`} y1={`${pts[a][1]}%`}
          x2={`${pts[b][0]}%`} y2={`${pts[b][1]}%`}
          stroke="rgba(215,226,234,0.05)"
          strokeWidth="0.3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 * i, duration: 0.6 }}
        />
      ))}
      {pts.map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={`${x}%`} cy={`${y}%`} r="0.6"
          fill="rgba(215,226,234,0.25)"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.04 * i, duration: 0.3 }}
        />
      ))}
    </svg>
  )
}

export default function DSASection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])

  return (
    <section
      ref={sectionRef}
      id="dsa"
      className="relative py-24 sm:py-32 md:py-40 px-6 md:px-10 overflow-hidden"
      style={{ backgroundColor: 'rgba(12,12,12,0.5)', backdropFilter: 'blur(6px)' }}
      aria-labelledby="dsa-heading"
    >
      {/* Parallax constellation */}
      <motion.div className="absolute inset-0" style={{ y: bgY }} aria-hidden="true">
        <Constellation />
      </motion.div>

      {/* Subtle glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(139,167,184,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading id="dsa-heading" delay={0}>
          Problem Solving
        </SectionHeading>

        {/* Central stat */}
        <FadeIn delay={0.15} y={24}>
          <div className="mt-14 sm:mt-18 md:mt-20 flex flex-col items-center gap-4">
            {/* Ring + number */}
            <div className="relative flex items-center justify-center" style={{ width: 200, height: 200 }}>
              <ProgressRing radius={90} stroke={6} progress={0.72} color="rgba(139,167,184,0.55)" />
              <div className="flex flex-col items-center gap-0">
                <span
                  className="font-black text-[#D7E2EA] leading-none"
                  style={{ fontSize: 'clamp(2.8rem, 6vw, 4rem)' }}
                >
                  600+
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#D7E2EA]/35 font-medium mt-1">
                  Problems
                </span>
              </div>
            </div>

            <p
              className="text-[#D7E2EA]/45 font-light text-center max-w-md"
              style={{ fontSize: 'clamp(0.875rem, 1.5vw, 1rem)' }}
            >
              Solved on LeetCode — spanning a range of data structures and algorithmic patterns.
            </p>

            <OutlineButton
              href="https://leetcode.com/anmolxgoyal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode profile"
            >
              LeetCode Profile ↗
            </OutlineButton>
          </div>
        </FadeIn>

        {/* Topic chips */}
        <div className="mt-16 sm:mt-20">
          <FadeIn delay={0.25} y={16}>
            <p className="text-center text-xs uppercase tracking-widest text-[#D7E2EA]/30 font-medium mb-6">
              Areas covered
            </p>
          </FadeIn>

          <div className="flex flex-wrap justify-center gap-3">
            {TOPICS.map((topic, i) => (
              <FadeIn key={topic.label} delay={0.3 + i * 0.06} y={12}>
                <span
                  className="px-4 py-2 rounded-full text-sm font-medium border
                             transition-all duration-200 hover:scale-105 cursor-default"
                  style={{
                    borderColor: `${topic.color}35`,
                    color: `${topic.color}dd`,
                    background: `${topic.color}0e`,
                  }}
                >
                  {topic.label}
                </span>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Note on what's not claimed */}
        <FadeIn delay={0.7} y={10}>
          <p className="text-center text-[#D7E2EA]/20 text-xs mt-12 font-light tracking-wide max-w-sm mx-auto">
            Consistent practice — no invented ratings or contest rankings.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
