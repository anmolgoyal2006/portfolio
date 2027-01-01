import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Seamless full-viewport atmospheric scrim over the 3D scene.
 * Uses a single obsidian base (#080B11) so there are never split colors
 * or hard edges between sections, and softly increases opacity below the
 * hero so long-form text and project frames stay crisp and readable.
 */
export default function Atmosphere() {
  const scrimRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrim = scrimRef.current
    if (!scrim) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      scrim.style.opacity = '0.78'
      return
    }

    const hero = document.getElementById('hero')
    if (!hero) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        scrim,
        { opacity: 0.14 },
        {
          opacity: 0.82,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* Full-viewport seamless ambient lighting — never clipped to a box */}
      <div
        className="fixed inset-0 z-[1] pointer-events-none"
        aria-hidden="true"
        style={{
          background: [
            'radial-gradient(60% 55% at 76% 36%, rgba(59, 130, 246, 0.14) 0%, rgba(59, 130, 246, 0.04) 42%, transparent 74%)',
            'radial-gradient(50% 45% at 15% 80%, rgba(30, 58, 138, 0.10) 0%, transparent 70%)',
          ].join(', '),
        }}
      />
      {/* Scroll-driven obsidian scrim that keeps lower sections crisp */}
      <div
        ref={scrimRef}
        className="fixed inset-0 z-[1] pointer-events-none"
        style={{ backgroundColor: '#080B11', opacity: 0.14 }}
        aria-hidden="true"
      />
    </>
  )
}
