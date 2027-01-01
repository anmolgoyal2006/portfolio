import { useEffect, useRef, useState } from 'react'

const ROW1_ITEMS = [
  'Backend Systems',
  'Real-Time',
  'Databases',
  'System Design',
  'Applied AI',
  'REST APIs',
  'Authentication',
  'Node.js',
  'PostgreSQL',
  'MongoDB',
  'Socket.io',
]

const ROW2_ITEMS = [
  'Full-Stack',
  'Reliability',
  'Correctness',
  'Problem Solving',
  'TypeScript',
  'React',
  'Next.js',
  'Express',
  'JWT',
  'CI/CD',
  'Jest',
]

const ROW1 = [...ROW1_ITEMS, ...ROW1_ITEMS, ...ROW1_ITEMS]
const ROW2 = [...ROW2_ITEMS, ...ROW2_ITEMS, ...ROW2_ITEMS]

function Dot() {
  return (
    <span className="mx-5 sm:mx-7 h-1.5 w-1.5 rounded-full bg-accent/50 flex-none" aria-hidden="true" />
  )
}

function TextTile({ text }: { text: string }) {
  return (
    <span className="flex-none flex items-center">
      <span
        className="font-display font-semibold uppercase tracking-tight text-ink-soft/45
                   hover:text-ink-dim transition-colors duration-300 select-none whitespace-nowrap"
        style={{ fontSize: 'clamp(1.25rem, 2.8vw, 2.35rem)' }}
      >
        {text}
      </span>
      <Dot />
    </span>
  )
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const handleScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const sectionTop = window.scrollY + rect.top
      const raw = (window.scrollY - sectionTop + window.innerHeight) * 0.16
      setOffset(raw)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="page-section py-12 md:py-16 overflow-hidden border-y border-white/10"
      aria-label="Technologies and interests"
    >
      <div className="marquee-mask flex flex-col gap-3 sm:gap-4">
        {/* Row 1 */}
        <div
          className="flex"
          style={{
            transform: `translateX(${offset * 0.45}px)`,
            willChange: 'transform',
          }}
          aria-hidden="true"
        >
          {ROW1.map((text, i) => (
            <TextTile key={`r1-${i}`} text={text} />
          ))}
        </div>

        {/* Row 2 */}
        <div
          className="flex -ml-40"
          style={{
            transform: `translateX(${-offset * 0.45}px)`,
            willChange: 'transform',
          }}
          aria-hidden="true"
        >
          {ROW2.map((text, i) => (
            <TextTile key={`r2-${i}`} text={text} />
          ))}
        </div>
      </div>
    </section>
  )
}
