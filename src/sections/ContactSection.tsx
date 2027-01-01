import { lazy, Suspense, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Code2, Copy, FileText, Mail, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import { PROFILE } from '../data/portfolioData'

const ContactScene = lazy(() => import('../three/ContactScene'))

interface ContactSectionProps {
  onOpenResume: () => void
}

export default function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <>
      <section
        id="contact"
        className="relative scroll-mt-16 pt-28 pb-24 md:pt-32 md:pb-32 px-5 sm:px-8 overflow-hidden"
        style={{
          background: 'radial-gradient(65% 60% at 50% 45%, #172038 0%, #070A12 76%)',
          color: '#F8FAFC',
        }}
        aria-labelledby="contact-heading"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Headline + Interactive Links */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-400 mb-3">
                Let&apos;s Connect
              </p>
              <h2
                id="contact-heading"
                className="font-expressive font-extrabold leading-[0.98] tracking-[-0.04em]"
                style={{ fontSize: 'clamp(2.5rem, 5.6vw, 4.8rem)' }}
              >
                HAVE AN IDEA?
                <br />
                <span style={{ color: '#FACC15' }}>LET&apos;S BUILD IT.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-xl mx-auto lg:mx-0">
                Open to software engineering internships, collaborations, full-stack & AI/CV discussions, and ambitious product builds.
              </p>
            </motion.div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="pill-btn"
                style={{
                  background: 'linear-gradient(135deg, #FACC15 0%, #F59E0B 100%)',
                  color: '#0F172A',
                  boxShadow: '0 10px 28px rgba(245, 158, 11, 0.35)',
                }}
              >
                <Mail className="w-4 h-4" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="pill-btn bg-white/10 hover:bg-white/20 text-white border border-white/15"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="pill-btn bg-blue-600/25 hover:bg-blue-600/35 text-blue-100 border border-blue-400/40"
              >
                <FileText className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Direct contact cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-xl mx-auto lg:mx-0">
              <div className="rounded-xl px-4 py-3 bg-white/5 border border-white/10 flex items-center gap-3 text-left">
                <Mail className="w-4 h-4 text-amber-400 flex-none" />
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">Email</p>
                  <p className="text-xs sm:text-sm font-medium text-white truncate">{PROFILE.email}</p>
                </div>
              </div>
              <div className="rounded-xl px-4 py-3 bg-white/5 border border-white/10 flex items-center gap-3 text-left">
                <Phone className="w-4 h-4 text-emerald-400 flex-none" />
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">Phone</p>
                  <p className="text-xs sm:text-sm font-medium text-white">{PROFILE.phone}</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              {[
                { icon: GithubIcon, ...PROFILE.socials.github, accent: '#E2E8F0' },
                { icon: LinkedinIcon, ...PROFILE.socials.linkedin, accent: '#38BDF8' },
                { icon: Code2, ...PROFILE.socials.leetcode, accent: '#F59E0B' },
              ].map(({ icon: Icon, label, href, handle, accent }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/15 transition-colors"
                >
                  <Icon className="w-4 h-4" style={{ color: accent }} />
                  <span className="text-white">{label}</span>
                  <span className="hidden sm:inline text-slate-400">({handle})</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: 3D Closing Beacon & Mascot */}
          <div className="lg:col-span-5 h-[340px] sm:h-[400px] w-full">
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
                  Loading 3D scene...
                </div>
              }
            >
              <ContactScene />
            </Suspense>
          </div>
        </div>
      </section>

      <footer
        className="px-5 sm:px-8 py-8 border-t border-white/10"
        style={{ background: '#05070D', color: '#94A3B8' }}
      >
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-md font-display font-bold text-[10px] bg-amber-400 text-slate-950">
              AG
            </span>
            <span className="font-semibold text-white">Anmol Goyal</span>
            <span>· PEC Chandigarh</span>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5">
            {['About', 'Projects', 'Skills', 'Journey', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="uppercase tracking-[0.12em] font-semibold hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
          <p>© {new Date().getFullYear()} Anmol Goyal</p>
        </div>
      </footer>
    </>
  )
}
