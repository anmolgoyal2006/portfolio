import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, FileText, Code2, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import { PROFILE } from '../data/portfolioData'
import { useTheme } from '../context/useTheme'
import HeroScene from '../three/HeroScene'

const FIRST_LETTERS = [
  { char: 'A', color: '#7C3AED' },
  { char: 'N', color: '#2563EB' },
  { char: 'M', color: '#10B981' },
  { char: 'O', color: '#F59E0B' },
  { char: 'L', color: '#38BDF8' },
]

const LAST_LETTERS = [
  { char: 'G', color: '#F43F5E' },
  { char: 'O', color: '#F97316' },
  { char: 'Y', color: '#FACC15' },
  { char: 'A', color: '#60A5FA' },
  { char: 'L', color: '#A78BFA' },
]

interface HeroSectionProps {
  onOpenResume: () => void
}

export default function HeroSection({ onOpenResume }: HeroSectionProps) {
  const { isDark } = useTheme()
  const [roleIdx, setRoleIdx] = useState(0)
  const [sceneReady, setSceneReady] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % PROFILE.roles.length)
    }, 2600)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden pt-20 pb-6"
      style={{ backgroundColor: 'var(--bg)' }}
      aria-label="Hero"
    >
      {/* Subtle ambient glow backdrop */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: isDark
            ? 'radial-gradient(50% 45% at 50% 46%, rgba(250, 204, 21, 0.10) 0%, rgba(59, 130, 246, 0.06) 42%, transparent 74%)'
            : 'radial-gradient(50% 45% at 50% 46%, rgba(250, 204, 21, 0.18) 0%, rgba(59, 130, 246, 0.08) 42%, transparent 74%)',
        }}
      />

      {/* Center Stage Content */}
      <div className="relative z-10 flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-8 flex flex-col items-center justify-center">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative z-20 text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] mb-4 sm:mb-6 text-center"
          style={{ color: isDark ? '#FDE047' : '#D97706' }}
        >
          {PROFILE.headline}
        </motion.p>

        {/* Perfectly balanced 3-column stage so ALL of ANMOL and GOYAL are 100% visible */}
        <div className="relative w-full grid grid-cols-1 md:grid-cols-[1fr_minmax(250px,320px)_1fr] items-center gap-3 md:gap-2 min-h-[260px] sm:min-h-[300px] lg:min-h-[340px]">
          {/* Full-width 3D Mascot & Sunburst Canvas anchored to the exact center of the title row */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[420px] sm:h-[470px] lg:h-[520px] z-0">
            {/* Instant Frame-0 Sunburst + Mascot Silhouette — zero empty gap while WebGL boots */}
            <div
              className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
              style={{ opacity: sceneReady ? 0 : 1 }}
              aria-hidden="true"
            >
              <div
                className="relative flex items-center justify-center w-[235px] h-[235px] sm:w-[264px] sm:h-[264px] lg:w-[292px] lg:h-[292px] rounded-full"
                style={{ backgroundColor: '#FACC15' }}
              >
                <svg viewBox="0 0 120 140" className="w-[66%] h-[78%] drop-shadow-md">
                  <rect x="57" y="8" width="6" height="16" rx="3" fill="#475569" />
                  <circle cx="60" cy="7" r="6" fill="#F59E0B" />
                  <rect x="26" y="22" width="68" height="50" rx="16" fill="#F1F5F9" />
                  <rect x="34" y="31" width="52" height="32" rx="10" fill="#0B1120" />
                  <rect x="44" y="40" width="9" height="13" rx="4.5" fill="#38BDF8" />
                  <rect x="67" y="40" width="9" height="13" rx="4.5" fill="#38BDF8" />
                  <circle cx="40" cy="56" r="2.5" fill="#F472B6" />
                  <circle cx="80" cy="56" r="2.5" fill="#F472B6" />
                  <rect x="52" y="72" width="16" height="8" rx="3" fill="#334155" />
                  <rect x="36" y="78" width="48" height="40" rx="11" fill="#1E3A8A" />
                  <circle cx="60" cy="98" r="8" fill="none" stroke="#38BDF8" strokeWidth="3" />
                  <circle cx="60" cy="98" r="3" fill="#FDE047" />
                  <rect x="22" y="82" width="12" height="28" rx="6" fill="#2563EB" transform="rotate(16 28 96)" />
                  <rect x="86" y="68" width="12" height="28" rx="6" fill="#2563EB" transform="rotate(-38 92 82)" />
                  <path d="M46 122 L74 122 L66 132 L54 132 Z" fill="#0F172A" />
                  <ellipse cx="60" cy="134" rx="16" ry="3.5" fill="none" stroke="#38BDF8" strokeWidth="2.5" opacity="0.8" />
                </svg>
              </div>
            </div>

            <div
              className="absolute inset-0 transition-opacity duration-300"
              style={{ opacity: sceneReady ? 1 : 0 }}
            >
              <HeroScene onReady={() => setSceneReady(true)} />
            </div>
          </div>

          {/* Left Word: ANMOL */}
          <h1
            aria-label="Anmol Goyal"
            className="contents"
          >
            <span className="relative z-10 font-display font-bold flex items-center justify-center md:justify-end tracking-[-0.04em] select-none">
              {FIRST_LETTERS.map((l, i) => (
                <motion.span
                  key={`f-${i}`}
                  initial={{ y: 40, opacity: 0, rotate: -5 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, type: 'spring', stiffness: 220, damping: 18 }}
                  className="hero-letter"
                  style={{
                    color: l.color,
                    fontSize: 'clamp(3rem, 5.4vw, 5.4rem)',
                    textShadow: isDark ? '0 10px 28px rgba(0,0,0,0.65)' : '0 6px 18px rgba(15,23,42,0.14)',
                  }}
                >
                  {l.char}
                </motion.span>
              ))}
            </span>

            {/* Transparent center window for the live 3D mascot & sunburst */}
            <span className="hidden md:block h-[260px] lg:h-[320px]" aria-hidden="true" />

            {/* Mobile gap between words so mascot sits cleanly between */}
            <span className="block md:hidden h-[200px] sm:h-[240px]" aria-hidden="true" />

            {/* Right Word: GOYAL */}
            <span className="relative z-10 font-display font-bold flex items-center justify-center md:justify-start tracking-[-0.04em] select-none">
              {LAST_LETTERS.map((l, i) => (
                <motion.span
                  key={`l-${i}`}
                  initial={{ y: 40, opacity: 0, rotate: 5 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  transition={{ delay: 0.22 + i * 0.05, type: 'spring', stiffness: 220, damping: 18 }}
                  className="hero-letter"
                  style={{
                    color: l.color,
                    fontSize: 'clamp(3rem, 5.4vw, 5.4rem)',
                    textShadow: isDark ? '0 10px 28px rgba(0,0,0,0.65)' : '0 6px 18px rgba(15,23,42,0.14)',
                  }}
                >
                  {l.char}
                </motion.span>
              ))}
            </span>
          </h1>
        </div>

        {/* Supporting tagline + animated discipline cycler */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-6 sm:mt-8 text-center max-w-2xl"
        >
          <p className="text-sm sm:text-base md:text-lg font-medium" style={{ color: 'var(--ink-dim)' }}>
            {PROFILE.subheadline}
          </p>
          <div className="mt-1.5 h-6 flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em]">
            <span style={{ color: 'var(--ink-soft)' }}>I build as a</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={PROFILE.roles[roleIdx]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                style={{ color: '#38BDF8' }}
              >
                {PROFILE.roles[roleIdx]}
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Actions + Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="mt-6 flex flex-col items-center gap-4"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              className="pill-btn"
              style={{
                background: 'linear-gradient(135deg, #FACC15 0%, #F59E0B 100%)',
                color: '#0F172A',
                boxShadow: '0 10px 28px rgba(245, 158, 11, 0.35)',
              }}
            >
              <span>Explore my projects</span>
              <ArrowDown className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="pill-btn"
              style={{
                background: isDark ? 'rgba(18, 23, 38, 0.85)' : '#FFFFFF',
                color: 'var(--ink)',
                border: '1px solid var(--line)',
              }}
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            {[
              { icon: GithubIcon, href: PROFILE.socials.github.href, label: 'GitHub', color: '#E2E8F0' },
              { icon: LinkedinIcon, href: PROFILE.socials.linkedin.href, label: 'LinkedIn', color: '#38BDF8' },
              { icon: Code2, href: PROFILE.socials.leetcode.href, label: 'LeetCode', color: '#F59E0B' },
              { icon: Mail, href: `mailto:${PROFILE.email}`, label: 'Email', color: '#F43F5E' },
            ].map(({ icon: Icon, href, label, color }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={label}
                title={label}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-200 hover:-translate-y-1 hover:scale-105"
                style={{
                  background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)',
                  border: '1px solid var(--line)',
                  color: isDark ? color : '#0F172A',
                }}
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 flex justify-center pt-3">
        <a
          href="#about"
          className="inline-flex flex-col items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.22em]"
          style={{ color: 'var(--ink-soft)' }}
        >
          <span>Scroll to enter</span>
          <motion.span animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <ArrowDown className="w-3.5 h-3.5" style={{ color: '#F59E0B' }} />
          </motion.span>
        </a>
      </div>
    </section>
  )
}
