import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import PrimaryButton from '../components/PrimaryButton'

interface SocialLink {
  label: string
  href: string
  description: string
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/anmolgoyal2006',
    description: 'Source code and projects',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/anmolxgoyal',
    description: 'Professional profile',
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/anmolxgoyal',
    description: '600+ problems solved',
  },
]

const EMAIL = 'anmolgoyal1974@gmail.com'

export default function ContactSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback: open mail client
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <>
      {/* ── Contact section ──────────────────────────────── */}
      <section
        id="contact"
        className="page-section py-24 md:py-32 px-6 md:px-8 relative overflow-hidden"
        aria-labelledby="contact-heading"
      >
        {/* Ambient glow */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse at 50% 100%, rgba(108,77,255,0.06) 0%, transparent 65%)',
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Heading */}
          <FadeIn delay={0} y={40}>
            <h2
              id="contact-heading"
              className="font-display font-semibold leading-none tracking-tight text-ink text-section"
            >
              Let&apos;s build
              <br />
              something useful.
            </h2>
          </FadeIn>

          {/* Subtext */}
          <FadeIn delay={0.2} y={20}>
            <p
              className="text-[#ECEAF4]/45 font-light leading-relaxed max-w-lg mx-auto mt-7 mb-10 sm:mb-12"
              style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.1rem)' }}
            >
              I&apos;m always interested in discussing software, systems, interesting
              technical problems, and opportunities to build useful products.
            </p>
          </FadeIn>

          {/* Primary CTA — email */}
          <FadeIn delay={0.3} y={20}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12 sm:mb-14">
              <PrimaryButton
                href={`mailto:${EMAIL}`}
                aria-label="Send me an email"
              >
                Send an Email
              </PrimaryButton>

              <button
                onClick={handleCopyEmail}
                className={`btn btn-outline ${copied ? 'is-success' : ''}`}
                aria-label="Copy email address"
              >
                <AnimatePresence mode="wait">
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                    >
                      Copied ✓
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                    >
                      Copy Email
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </FadeIn>

          {/* Social links */}
          <FadeIn delay={0.45} y={16}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center gap-1 transition-opacity duration-200
                             hover:opacity-100 opacity-50"
                  aria-label={`${link.label} — ${link.description}`}
                >
                  <span className="text-sm font-medium uppercase tracking-widest text-[#ECEAF4]
                                   group-hover:text-white transition-colors duration-200">
                    {link.label} ↗
                  </span>
                  <span className="text-xs text-[#ECEAF4]/40 font-light">
                    {link.description}
                  </span>
                </a>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer
        className="page-section px-6 md:px-8 py-10 border-t border-ink/10"
        role="contentinfo"
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Name + role */}
          <div className="text-center sm:text-left">
            <p className="font-display font-semibold uppercase tracking-tight text-[#ECEAF4] text-base">
              Anmol Goyal
            </p>
            <p className="text-xs text-[#ECEAF4]/35 font-light mt-0.5 tracking-wide">
              Software Engineer · Full-Stack Developer
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-5 sm:gap-7">
              {['About', 'Skills', 'Projects', 'Contact'].map((label) => (
                <li key={label}>
                  <a
                    href={`#${label.toLowerCase()}`}
                    className="text-xs uppercase tracking-widest font-medium text-[#ECEAF4]/35
                               hover:text-[#ECEAF4]/70 transition-colors duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social + copyright */}
          <div className="flex flex-col items-center sm:items-end gap-2">
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-widest font-medium text-[#ECEAF4]/30
                             hover:text-[#ECEAF4]/60 transition-colors duration-200"
                  aria-label={link.label}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <p className="text-[10px] text-[#ECEAF4]/20 font-light">
              © {new Date().getFullYear()} Anmol Goyal
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
