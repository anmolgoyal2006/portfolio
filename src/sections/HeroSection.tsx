import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import PrimaryButton from '../components/PrimaryButton'
import OutlineButton from '../components/OutlineButton'

/* ── Nav links ─────────────────────────────────────────────────── */
const NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

/* ── Scroll indicator (never overlaps hero content) ────────────── */
function ScrollCue() {
  return (
    <motion.a
      href="#about"
      className="inline-flex flex-col items-center gap-1.5 text-ink-soft hover:text-ink transition-colors duration-200"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.9, duration: 0.7 }}
      aria-label="Scroll to About section"
      style={{ color: '#94A3B8' }}
    >
      <span className="text-[11px] uppercase tracking-[0.22em] font-medium">Scroll</span>
      <motion.span
        animate={{ y: [0, 4, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <ChevronDown className="h-4 w-4" strokeWidth={1.75} style={{ color: '#3B82F6' }} />
      </motion.span>
    </motion.a>
  )
}

/* ── Navbar with scroll-aware background & active link ─────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
      const scrollPos = window.scrollY + 180
      let current = ''
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id)
        if (el && el.offsetTop <= scrollPos) {
          current = link.id
        }
      }
      setActiveId(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? 'rgba(8, 11, 17, 0.90)'
          : 'rgba(8, 11, 17, 0.62)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: scrolled
          ? '1px solid rgba(148, 163, 184, 0.18)'
          : '1px solid rgba(148, 163, 184, 0.08)',
      }}
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav
        className="max-w-7xl mx-auto px-6 md:px-10 h-16 md:h-18 flex items-center justify-between gap-4"
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Monogram + Full name brand mark */}
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 group whitespace-nowrap focus-visible:outline-none"
          aria-label="Anmol Goyal — home"
        >
          <span
            className="inline-flex items-center justify-center h-8 w-8 rounded-lg font-display font-bold text-xs tracking-tight transition-transform duration-200 group-hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)',
              color: '#FFFFFF',
              boxShadow: '0 4px 14px rgba(59, 130, 246, 0.32)',
            }}
            aria-hidden="true"
          >
            AG
          </span>
          <span
            className="font-display font-semibold tracking-tight text-sm md:text-[15px] transition-colors duration-200 group-hover:text-white"
            style={{ color: '#F1F5F9', letterSpacing: '-0.02em' }}
          >
            Anmol Goyal
          </span>
        </a>

        {/* Desktop nav inside sleek hairline pill */}
        <ul
          className="hidden md:flex items-center gap-1 p-1 rounded-full"
          style={{
            background: 'rgba(15, 20, 30, 0.65)',
            border: '1px solid rgba(148, 163, 184, 0.14)',
          }}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="block px-4 py-1.5 rounded-full text-xs font-medium tracking-[0.06em] transition-all duration-200 hover:text-white"
                  style={{
                    color: isActive ? '#FFFFFF' : '#94A3B8',
                    backgroundColor: isActive ? 'rgba(59, 130, 246, 0.18)' : 'transparent',
                    boxShadow: isActive ? 'inset 0 0 0 1px rgba(59, 130, 246, 0.35)' : 'none',
                  }}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <PrimaryButton href="#contact" aria-label="Get in touch" className="!px-5 !py-2.5 !text-[11px]">
            Get in Touch
          </PrimaryButton>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden flex flex-col gap-1.5 p-2 hover:text-white transition-colors duration-200"
          style={{ color: '#CBD5E1' }}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <motion.span
            className="block w-5 h-px bg-current"
            animate={menuOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="block w-5 h-px bg-current"
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="block w-5 h-px bg-current"
            animate={menuOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <motion.div
        className="md:hidden overflow-hidden"
        initial={false}
        animate={menuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.24, ease: 'easeInOut' }}
      >
        <ul
          className="flex flex-col px-6 pb-6 pt-2 gap-3 border-t border-white/10"
          style={{ background: 'rgba(8, 11, 17, 0.96)', backdropFilter: 'blur(16px)' }}
        >
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="block py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-200 hover:text-white"
                style={{ color: '#CBD5E1' }}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <PrimaryButton href="#contact" className="w-full" onClick={() => setMenuOpen(false)}>
              Get in Touch
            </PrimaryButton>
          </li>
        </ul>
      </motion.div>
    </motion.header>
  )
}

/* ── Hero section ──────────────────────────────────────────────── */
export default function HeroSection() {
  return (
    <>
      <Navbar />

      <section
        id="hero"
        className="relative flex flex-col justify-between overflow-x-clip pt-24 md:pt-28 pb-8"
        style={{ minHeight: '100dvh' }}
        aria-label="Introduction"
      >
        {/* Main content vertically centered in available space */}
        <div className="relative z-10 flex-1 flex items-center">
          <div className="max-w-7xl mx-auto w-full px-6 md:px-10 py-8 md:py-12">
            <div className="max-w-2xl">
              {/* Role eyebrow */}
              <FadeIn delay={0.05} y={14}>
                <p
                  className="inline-flex items-center gap-2.5 font-medium uppercase mb-5"
                  style={{
                    fontSize: '0.75rem',
                    letterSpacing: '0.16em',
                    color: '#60A5FA',
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full flex-none"
                    style={{ backgroundColor: '#3B82F6' }}
                    aria-hidden="true"
                  />
                  <span>Software Engineer · Full-Stack Developer</span>
                </p>
              </FadeIn>

              {/* Prominent Full Name heading — explicit CSS rules so it never collapses */}
              <FadeIn delay={0.12} y={24} duration={0.7}>
                <h1
                  className="hero-title font-display font-bold mb-6"
                  style={{
                    fontSize: 'clamp(3.25rem, 7vw, 6.25rem)',
                    lineHeight: 0.96,
                    letterSpacing: '-0.04em',
                    color: '#F8FAFC',
                  }}
                >
                  Anmol{' '}
                  <span style={{ color: '#3B82F6' }}>Goyal</span>
                </h1>
              </FadeIn>

              {/* Supporting bio */}
              <FadeIn delay={0.22} y={18}>
                <p
                  className="leading-relaxed"
                  style={{
                    color: '#94A3B8',
                    fontSize: 'clamp(1rem, 1.35vw, 1.15rem)',
                    maxWidth: '52ch',
                  }}
                >
                  I build reliable software from the inside out: APIs, databases,
                  real-time communication, and applied AI systems designed to stay
                  correct under real-world load.
                </p>
              </FadeIn>

              {/* CTAs */}
              <FadeIn delay={0.32} y={18}>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-8 sm:mt-10">
                  <PrimaryButton href="#projects" aria-label="View my projects">
                    View Projects
                  </PrimaryButton>
                  <OutlineButton href="#contact" aria-label="Get in touch">
                    Get in Touch
                  </OutlineButton>
                  <OutlineButton
                    href="https://github.com/anmolgoyal2006"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
                  </OutlineButton>
                </div>
              </FadeIn>

              {/* Key metrics */}
              <FadeIn delay={0.42} y={16}>
                <dl
                  className="grid grid-cols-3 gap-6 sm:gap-10 max-w-lg mt-12 sm:mt-14 pt-8"
                  style={{ borderTop: '1px solid rgba(148, 163, 184, 0.14)' }}
                >
                  {[
                    { value: '600+', label: 'LeetCode problems' },
                    { value: '4', label: 'Featured projects' },
                    { value: '8.84', label: 'CGPA at PEC' },
                  ].map((s) => (
                    <div key={s.label} className="flex flex-col gap-1.5">
                      <dt className="sr-only">{s.label}</dt>
                      <dd
                        className="font-display font-semibold leading-none"
                        style={{
                          fontSize: 'clamp(1.55rem, 2.8vw, 2.2rem)',
                          color: '#F1F5F9',
                        }}
                      >
                        {s.value}
                      </dd>
                      <span
                        className="uppercase font-medium"
                        style={{
                          fontSize: '0.7rem',
                          letterSpacing: '0.12em',
                          color: '#94A3B8',
                        }}
                      >
                        {s.label}
                      </span>
                    </div>
                  ))}
                </dl>
              </FadeIn>
            </div>
          </div>
        </div>

        {/* Scroll cue in normal flow — impossible to overlap stats */}
        <div className="relative z-10 flex justify-center pt-6">
          <ScrollCue />
        </div>
      </section>
    </>
  )
}
