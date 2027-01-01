import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import PrimaryButton from '../components/PrimaryButton'
import OutlineButton from '../components/OutlineButton'

/* ── Nav links ─────────────────────────────────────────────────── */
const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

/* ── Scroll indicator ──────────────────────────────────────────── */
function ScrollCue() {
  return (
    <motion.div
      className="flex flex-col items-center gap-1.5 text-[#D7E2EA]/30"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.8, duration: 0.8 }}
      aria-hidden="true"
    >
      <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Scroll</span>
      <motion.div
        className="w-px h-10 bg-gradient-to-b from-[#D7E2EA]/30 to-transparent"
        animate={{ scaleY: [0.4, 1, 0.4], opacity: [0.3, 0.7, 0.3] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      />
    </motion.div>
  )
}

/* ── Navbar with scroll-aware background ──────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? 'rgba(12,12,12,0.85)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(215,226,234,0.07)' : '1px solid transparent',
      }}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <nav
        className="max-w-7xl mx-auto px-6 md:px-10 h-16 md:h-18 flex items-center justify-between"
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Logo / name */}
        <a
          href="#hero"
          className="font-black uppercase tracking-tight text-[#D7E2EA] text-base md:text-lg
                     hover:opacity-70 transition-opacity duration-200"
          aria-label="Anmol Goyal — home"
        >
          Anmol.
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/70
                           hover:text-[#D7E2EA] transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <PrimaryButton href="#contact" aria-label="Get in touch">
            Let&apos;s Connect
          </PrimaryButton>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 text-[#D7E2EA]/70 hover:text-[#D7E2EA]
                     transition-colors duration-200"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <motion.span
            className="block w-5 h-px bg-current"
            animate={menuOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="block w-5 h-px bg-current"
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="block w-5 h-px bg-current"
            animate={menuOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <motion.div
        className="md:hidden overflow-hidden"
        initial={false}
        animate={menuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
      >
        <ul
          className="flex flex-col px-6 pb-5 gap-4 border-t border-[#D7E2EA]/10"
          style={{ background: 'rgba(12,12,12,0.95)', backdropFilter: 'blur(12px)' }}
        >
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="block py-2 text-sm font-medium uppercase tracking-widest
                           text-[#D7E2EA]/70 hover:text-[#D7E2EA] transition-colors duration-200"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-1">
            <PrimaryButton href="#contact" className="w-full" onClick={() => setMenuOpen(false)}>
              Let&apos;s Connect
            </PrimaryButton>
          </li>
        </ul>
      </motion.div>
    </motion.header>
  )
}

/* ── Hero section ──────────────────────────────────────────────── */
export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  return (
    <>
      <Navbar />

      <section
        id="hero"
        ref={sectionRef}
        className="relative min-h-screen flex flex-col justify-center overflow-hidden"
        style={{ backgroundColor: 'rgba(12,12,12,0.45)', paddingTop: '4rem', backdropFilter: 'blur(6px)' }}
        aria-label="Introduction"
      >

        {/* Radial glow — top centre */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] pointer-events-none"
          aria-hidden="true"
          style={{
            background: 'radial-gradient(ellipse at 50% 0%, rgba(139,167,184,0.07) 0%, transparent 70%)',
          }}
        />

        {/* Main content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 pb-20 pt-12 sm:pt-16 md:pt-20">
          {/* Eyebrow */}
          <FadeIn delay={0.05} y={16}>
            <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.3em] text-[#D7E2EA]/40 mb-5 sm:mb-7">
              Software Engineer · Full-Stack Developer
            </p>
          </FadeIn>

          {/* Display heading */}
          <div className="mb-5 sm:mb-7" style={{ overflowX: 'clip', overflowY: 'visible' }}>
            <FadeIn delay={0.12} y={60} duration={0.8}>
              <h1
                className="hero-heading font-black uppercase tracking-tight leading-[0.95]"
                style={{ fontSize: 'clamp(10vw, 12vw, 160px)', paddingBottom: '0.05em' }}
              >
                Hi, I&apos;m Anmol.
              </h1>
            </FadeIn>
          </div>

          {/* Supporting text */}
          <FadeIn delay={0.3} y={20}>
            <p
              className="text-[#D7E2EA]/65 font-light leading-relaxed max-w-xl"
              style={{ fontSize: 'clamp(1rem, 1.8vw, 1.25rem)' }}
            >
              I enjoy understanding how systems work behind the scenes — APIs,
              databases, real-time communication, and the layers that make
              applications reliable.
            </p>
          </FadeIn>

          {/* CTAs */}
          <FadeIn delay={0.45} y={20}>
            <div className="flex flex-wrap gap-3 sm:gap-4 mt-8 sm:mt-10">
              <PrimaryButton href="#projects" aria-label="View my projects">
                View Projects
              </PrimaryButton>
              <OutlineButton href="#contact" aria-label="Contact me">
                Contact Me
              </OutlineButton>
              <OutlineButton
                href="https://github.com/anmolgoyal2006"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
              >
                GitHub ↗
              </OutlineButton>
            </div>
          </FadeIn>

          {/* Stat row */}
          <FadeIn delay={0.6} y={16}>
            <div className="flex flex-wrap gap-x-10 gap-y-3 mt-12 sm:mt-14">
              {[
                { value: '600+', label: 'LeetCode problems' },
                { value: '4', label: 'Featured projects' },
                { value: '8.84', label: 'CGPA at PEC' },
              ].map((s) => (
                <div key={s.label} className="flex flex-col gap-0.5">
                  <span
                    className="font-black text-[#D7E2EA] leading-none"
                    style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)' }}
                  >
                    {s.value}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/35 font-medium">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Scroll cue — bottom centre */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <ScrollCue />
        </div>

        {/* Bottom fade-out */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          aria-hidden="true"
          style={{
            background: 'linear-gradient(to bottom, transparent, #0c0c0c)',
          }}
        />
      </section>
    </>
  )
}
