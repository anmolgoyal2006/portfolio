import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STOPS: Array<[string, string]> = [
  ['#hero', '#0c0e12'],
  ['#about', '#100e18'],
  ['#building', '#0e1016'],
  ['#skills', '#141028'],
  ['#projects', '#0e1016'],
  ['#dsa', '#120e1a'],
  ['#mindset', '#141022'],
  ['#contact', '#100e16'],
]

export default function Atmosphere() {
  const washRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wash = washRef.current
    if (!wash) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      wash.style.opacity = '0.9'
      return
    }

    const ctx = gsap.context(() => {
      STOPS.forEach(([id, color]) => {
        const el = document.getElementById(id)
        if (!el) return
        ScrollTrigger.create({
          trigger: el,
          start: 'top 65%',
          end: 'bottom 35%',
          onToggle: (self) => {
            if (!self.isActive) return
            gsap.to(wash, {
              backgroundColor: color,
              opacity: id === '#hero' ? 0.18 : 0.84,
              duration: 0.7,
              ease: 'power2.out',
              overwrite: 'auto',
            })
          },
        })
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={washRef}
      className="fixed inset-0 z-[1] pointer-events-none"
      style={{ backgroundColor: '#0c0e12', opacity: 0.18 }}
      aria-hidden="true"
    />
  )
}
