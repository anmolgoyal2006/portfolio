import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useTheme } from '../context/useTheme'

const NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Journey', href: '#journey', id: 'journey' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

function PullCordLamp() {
  const { isDark, toggleTheme } = useTheme()
  const [pulling, setPulling] = useState(false)

  const handlePull = () => {
    setPulling(true)
    toggleTheme()
    setTimeout(() => setPulling(false), 320)
  }

  return (
    <button
      type="button"
      onClick={handlePull}
      className="lamp-cord group relative flex flex-col items-center cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-full"
      title={isDark ? 'Pull cord for light mode' : 'Pull cord for dark mode'}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <motion.div
        animate={{ y: pulling ? 12 : 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 16 }}
        className="flex flex-col items-center"
      >
        {/* Cord */}
        <span
          className="block w-[2px] h-10 md:h-12"
          style={{
            background: isDark ? 'rgba(226,232,240,0.45)' : 'rgba(15,23,42,0.35)',
          }}
        />
        {/* Glowing bulb handle */}
        <span
          className="relative flex items-center justify-center w-4 h-5 rounded-b-full rounded-t-sm transition-all duration-300"
          style={{
            background: isDark
              ? 'linear-gradient(180deg, #FDE047 0%, #F59E0B 100%)'
              : 'linear-gradient(180deg, #334155 0%, #0F172A 100%)',
            boxShadow: isDark
              ? '0 0 18px rgba(250, 204, 21, 0.85), 0 0 36px rgba(245, 158, 11, 0.45)'
              : '0 4px 10px rgba(15, 23, 42, 0.25)',
          }}
        >
          <span
            className="block w-1.5 h-1.5 rounded-full"
            style={{
              background: isDark ? '#FEF9C3' : '#94A3B8',
              opacity: isDark ? 0.95 : 0.6,
            }}
          />
        </span>
      </motion.div>
    </button>
  )
}

export default function Navbar() {
  const { isDark } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const scrollPos = window.scrollY + 220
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
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'var(--nav-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--nav-border)' : '1px solid transparent',
      }}
    >
      <nav
        className="max-w-[1400px] mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-4"
        aria-label="Primary navigation"
      >
        {/* Signature Name */}
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 group whitespace-nowrap"
          aria-label="Anmol Goyal home"
        >
          <span
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg font-display font-bold text-xs tracking-tight transition-transform duration-200 group-hover:rotate-6 group-hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #F59E0B 0%, #F97316 100%)',
              color: '#0F172A',
              boxShadow: '0 4px 14px rgba(245, 158, 11, 0.35)',
            }}
          >
            AG
          </span>
          <span
            className="font-display font-bold text-base tracking-tight"
            style={{ color: 'var(--ink)' }}
          >
            Anmol Goyal
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_LINKS.map((link) => {
            const active = activeId === link.id
            return (
              <a
                key={link.id}
                href={link.href}
                className="relative py-1 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200"
                style={{
                  color: active ? 'var(--ink)' : 'var(--ink-soft)',
                }}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full"
                    style={{ background: '#F59E0B' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            )
          })}
        </div>

        {/* Right: Pull-cord lamp + Mobile menu */}
        <div className="flex items-center gap-4">
          <div className="relative -mt-6 md:-mt-8 h-12 md:h-14 flex items-start">
            <PullCordLamp />
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg"
            style={{
              color: 'var(--ink)',
              border: '1px solid var(--line)',
              background: isDark ? 'rgba(18,23,38,0.75)' : 'rgba(255,255,255,0.8)',
            }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden overflow-hidden"
            style={{
              background: isDark ? 'rgba(11,14,23,0.97)' : 'rgba(248,250,252,0.97)',
              borderTop: '1px solid var(--nav-border)',
              borderBottom: '1px solid var(--nav-border)',
            }}
          >
            <ul className="px-6 py-4 flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-2.5 text-sm font-semibold uppercase tracking-[0.12em]"
                    style={{
                      color: activeId === link.id ? '#F59E0B' : 'var(--ink)',
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
