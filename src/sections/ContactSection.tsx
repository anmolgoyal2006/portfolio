import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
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
    description: 'Source code and repositories',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/anmol-goyal-015354383/',
    description: 'Professional profile',
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/u/Anmol19042006/',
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
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <>
      <section
        id="contact"
        className="page-section scroll-mt-20 py-24 md:py-32 px-6 md:px-10 relative border-t border-white/10"
        aria-labelledby="contact-heading"
      >
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <FadeIn delay={0} y={24}>
            <p
              className="uppercase font-medium mb-4"
              style={{ fontSize: '0.75rem', letterSpacing: '0.16em', color: '#60A5FA' }}
            >
              Contact
            </p>
            <h2
              id="contact-heading"
              className="font-display font-semibold tracking-tight"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 4rem)',
                lineHeight: 1.02,
                letterSpacing: '-0.03em',
                color: '#F1F5F9',
              }}
            >
              Let&apos;s build something useful.
            </h2>
          </FadeIn>

          <FadeIn delay={0.14} y={16}>
            <p className="text-ink-soft leading-relaxed max-w-lg mx-auto mt-6 mb-10 text-body">
              Always open to discussing software, backend systems, interesting technical problems, and engineering opportunities.
            </p>
          </FadeIn>

          <FadeIn delay={0.22} y={16}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14">
              <PrimaryButton href={`mailto:${EMAIL}`} aria-label="Send an email to Anmol Goyal">
                <Mail className="h-3.5 w-3.5" strokeWidth={1.85} />
                <span>Send Email</span>
              </PrimaryButton>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`btn btn-outline ${copied ? 'is-success' : ''}`}
                aria-label="Copy email address"
              >
                <AnimatePresence mode="wait">
                  {copied ? (
                    <motion.span
                      key="copied"
                      className="inline-flex items-center gap-2"
                      initial={{ opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -3 }}
                      transition={{ duration: 0.14 }}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                      <span>Copied</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      className="inline-flex items-center gap-2"
                      initial={{ opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -3 }}
                      transition={{ duration: 0.14 }}
                    >
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.85} />
                      <span>Copy Email</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </FadeIn>

          <FadeIn delay={0.3} y={14}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ix-card group p-5 flex flex-col items-center gap-1.5 text-center"
                  aria-label={`${link.label} — ${link.description}`}
                >
                  <span className="inline-flex items-center gap-1 text-sm font-medium uppercase tracking-[0.12em] text-ink group-hover:text-accent transition-colors duration-200">
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
                  </span>
                  <span className="text-xs text-ink-soft">
                    {link.description}
                  </span>
                </a>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <footer
        className="page-section px-6 md:px-10 py-10 border-t border-white/10"
        role="contentinfo"
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="font-display font-semibold tracking-tight text-ink text-base">
              Anmol Goyal<span className="text-accent">.</span>
            </p>
            <p className="text-xs text-ink-soft mt-0.5">
              Software Engineer · Full-Stack Developer
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-6">
              {['About', 'Skills', 'Projects', 'Contact'].map((label) => (
                <li key={label}>
                  <a
                    href={`#${label.toLowerCase()}`}
                    className="text-xs uppercase tracking-[0.14em] font-medium text-ink-soft
                               hover:text-ink transition-colors duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className="text-xs text-ink-mute">
            © {new Date().getFullYear()} Anmol Goyal
          </p>
        </div>
      </footer>
    </>
  )
}
