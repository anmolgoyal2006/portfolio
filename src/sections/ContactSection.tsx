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
        className="py-24 sm:py-32 md:py-40 px-6 md:px-10 relative overflow-hidden"
        style={{ backgroundColor: 'rgba(12,12,12,0.5)', backdropFilter: 'blur(6px)' }}
        aria-labelledby="contact-heading"
      >
        {/* Ambient glow */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse at 50% 100%, rgba(139,167,184,0.06) 0%, transparent 65%)',
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Heading */}
          <FadeIn delay={0} y={40}>
            <h2
              id="contact-heading"
              className="font-black uppercase leading-none tracking-tight hero-heading"
              style={{ fontSize: 'clamp(3rem, 11vw, 130px)' }}
            >
              Let&apos;s build
              <br />
              something useful.
            </h2>
          </FadeIn>

          {/* Subtext */}
          <FadeIn delay={0.2} y={20}>
            <p
              className="text-[#D7E2EA]/45 font-light leading-relaxed max-w-lg mx-auto mt-7 mb-10 sm:mb-12"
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
                className="relative px-7 py-2.5 sm:px-9 sm:py-3 rounded-full border text-xs sm:text-sm
                           font-medium uppercase tracking-widest text-[#D7E2EA]/60
                           border-[#D7E2EA]/20 hover:border-[#D7E2EA]/40 hover:text-[#D7E2EA]/80
                           transition-all duration-200 active:scale-[0.97] cursor-pointer"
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
                  <span className="text-sm font-medium uppercase tracking-widest text-[#D7E2EA]
                                   group-hover:text-white transition-colors duration-200">
                    {link.label} ↗
                  </span>
                  <span className="text-xs text-[#D7E2EA]/40 font-light">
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
        className="px-6 md:px-10 py-10 sm:py-12"
        style={{
          backgroundColor: 'rgba(12,12,12,0.5)',
          backdropFilter: 'blur(6px)',
          borderTop: '1px solid rgba(215,226,234,0.07)',
        }}
        role="contentinfo"
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Name + role */}
          <div className="text-center sm:text-left">
            <p className="font-black uppercase tracking-tight text-[#D7E2EA] text-base">
              Anmol Goyal
            </p>
            <p className="text-xs text-[#D7E2EA]/35 font-light mt-0.5 tracking-wide">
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
                    className="text-xs uppercase tracking-widest font-medium text-[#D7E2EA]/35
                               hover:text-[#D7E2EA]/70 transition-colors duration-200"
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
                  className="text-xs uppercase tracking-widest font-medium text-[#D7E2EA]/30
                             hover:text-[#D7E2EA]/60 transition-colors duration-200"
                  aria-label={link.label}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <p className="text-[10px] text-[#D7E2EA]/20 font-light">
              © {new Date().getFullYear()} Anmol Goyal
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
