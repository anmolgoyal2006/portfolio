import { useEffect, useRef, useState } from 'react'

/* ── Text items for the two marquee rows ──────────────────────── */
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

// Triple each row for seamless wrap
const ROW1 = [...ROW1_ITEMS, ...ROW1_ITEMS, ...ROW1_ITEMS]
const ROW2 = [...ROW2_ITEMS, ...ROW2_ITEMS, ...ROW2_ITEMS]

/* Separator between items */
function Dot() {
  return (
    <span className="mx-4 sm:mx-6 text-[#D7E2EA]/20 select-none" aria-hidden="true">
      ◆
    </span>
  )
}

interface TextTileProps {
  text: string
}
function TextTile({ text }: TextTileProps) {
  return (
    <span className="flex-none flex items-center">
      <span
        className="font-black uppercase tracking-tight text-[#D7E2EA]/30
                   hover:text-[#D7E2EA]/60 transition-colors duration-300 select-none"
        style={{ fontSize: 'clamp(1.5rem, 4vw, 3.5rem)' }}
      >
        {text}
      </span>
      <Dot />
    </span>
  )
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const sectionTop = window.scrollY + rect.top
      const raw = (window.scrollY - sectionTop + window.innerHeight) * 0.25
      setOffset(raw)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-20 md:py-28 overflow-hidden"
      style={{ backgroundColor: 'rgba(12,12,12,0.5)', backdropFilter: 'blur(6px)' }}
      aria-label="Technologies and interests"
    >
      {/* Subtle top separator */}
      <div
        className="w-full h-px mb-12 sm:mb-16"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(215,226,234,0.08), transparent)' }}
        aria-hidden="true"
      />

      {/* Row 1 — moves right on scroll */}
      <div
        className="flex mb-4 sm:mb-5"
        style={{
          transform: `translateX(${offset * 0.5}px)`,
          willChange: 'transform',
        }}
        aria-hidden="true"
      >
        {ROW1.map((text, i) => (
          <TextTile key={`r1-${i}`} text={text} />
        ))}
      </div>

      {/* Row 2 — moves left on scroll */}
      <div
        className="flex"
        style={{
          transform: `translateX(${-offset * 0.5}px)`,
          willChange: 'transform',
        }}
        aria-hidden="true"
      >
        {ROW2.map((text, i) => (
          <TextTile key={`r2-${i}`} text={text} />
        ))}
      </div>

      {/* Subtle bottom separator */}
      <div
        className="w-full h-px mt-12 sm:mt-16"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(215,226,234,0.08), transparent)' }}
        aria-hidden="true"
      />
    </section>
  )
}
