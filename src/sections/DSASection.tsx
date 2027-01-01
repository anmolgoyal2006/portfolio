import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'
import OutlineButton from '../components/OutlineButton'

const TOPICS = [
  'Dynamic Programming',
  'Graphs',
  'Trees',
  'Heaps',
  'Sliding Window',
  'Union-Find',
  'Monotonic Stack',
  'Binary Search',
]

function ProgressRing({
  radius,
  stroke,
  progress,
}: {
  radius: number
  stroke: number
  progress: number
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
      <circle
        cx={radius + stroke}
        cy={radius + stroke}
        r={radius}
        fill="none"
        stroke="rgba(148, 163, 184, 0.14)"
        strokeWidth={stroke}
      />
      <motion.circle
        cx={radius + stroke}
        cy={radius + stroke}
        r={radius}
        fill="none"
        stroke="#3B82F6"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${circ}`}
        initial={{ strokeDashoffset: circ }}
        whileInView={{ strokeDashoffset: circ - dash }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        transform={`rotate(-90 ${radius + stroke} ${radius + stroke})`}
      />
    </svg>
  )
}

function Constellation() {
  const pts = [
    [12, 15], [28, 8], [45, 22], [62, 10], [78, 18], [92, 6],
    [5, 45], [22, 38], [40, 52], [58, 42], [74, 55], [90, 35],
    [15, 72], [35, 65], [52, 78], [68, 68], [85, 75],
  ]
  const edges = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5],
    [6, 7], [7, 8], [8, 9], [9, 10], [10, 11],
    [12, 13], [13, 14], [14, 15], [15, 16],
    [0, 6], [7, 13], [4, 10], [10, 16],
  ]

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
      viewBox="0 0 100 90"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={`${pts[a][0]}%`}
          y1={`${pts[a][1]}%`}
          x2={`${pts[b][0]}%`}
          y2={`${pts[b][1]}%`}
          stroke="rgba(148, 163, 184, 0.08)"
          strokeWidth="0.25"
        />
      ))}
      {pts.map(([x, y], i) => (
        <circle
          key={i}
          cx={`${x}%`}
          cy={`${y}%`}
          r="0.45"
          fill="rgba(59, 130, 246, 0.28)"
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
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

  return (
    <section
      ref={sectionRef}
      id="dsa"
      className="page-section scroll-mt-20 relative py-24 md:py-32 px-6 md:px-10 overflow-hidden border-t border-white/10"
      aria-labelledby="dsa-heading"
    >
      <motion.div className="absolute inset-0" style={{ y: bgY }} aria-hidden="true">
        <Constellation />
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading id="dsa-heading" eyebrow="Algorithms" delay={0}>
          Problem Solving
        </SectionHeading>

        <FadeIn delay={0.12} y={20}>
          <div className="mt-14 sm:mt-16 flex flex-col items-center gap-5">
            <div className="relative flex items-center justify-center" style={{ width: 204, height: 204 }}>
              <ProgressRing radius={92} stroke={6} progress={0.74} />
              <div className="flex flex-col items-center">
                <span className="font-display font-semibold text-ink leading-none text-5xl sm:text-[3.5rem]">
                  600+
                </span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-ink-soft font-medium mt-1.5">
                  Problems
                </span>
              </div>
            </div>

            <p className="text-ink-soft text-center max-w-md text-body">
              Solved on LeetCode across core data structures and algorithmic patterns.
            </p>

            <OutlineButton
              href="https://leetcode.com/u/Anmol19042006/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode profile"
            >
              <span>LeetCode Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
            </OutlineButton>
          </div>
        </FadeIn>

        <div className="mt-14 sm:mt-16">
          <FadeIn delay={0.2} y={14}>
            <p className="text-center text-xs uppercase tracking-[0.14em] text-ink-mute font-medium mb-5">
              Core Areas Covered
            </p>
          </FadeIn>

          <div className="flex flex-wrap justify-center gap-2.5">
            {TOPICS.map((topic, i) => (
              <FadeIn key={topic} delay={0.22 + i * 0.04} y={10}>
                <span className="tech-chip !rounded-full !px-4 !py-2 !text-sm">
                  {topic}
                </span>
              </FadeIn>
            ))}
          </div>
        </div>

        <FadeIn delay={0.4} y={10}>
          <p className="text-center text-ink-mute text-xs mt-10 tracking-wide">
            Consistent practice with no invented ratings or contest rankings.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
