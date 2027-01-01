import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X, Printer, ExternalLink, Mail, Phone } from 'lucide-react'
import { PROFILE, PROJECT_ROOMS } from '../data/portfolioData'

interface ResumeModalProps {
  open: boolean
  onClose: () => void
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Anmol Goyal resume preview"
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
      style={{ background: 'rgba(2, 6, 17, 0.85)', backdropFilter: 'blur(10px)' }}
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full max-h-[88dvh] flex flex-col rounded-2xl overflow-hidden shadow-2xl"
        style={{ background: '#0F141E', border: '1px solid rgba(148,163,184,0.22)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
          style={{ background: '#0B0E17', borderBottom: '1px solid rgba(148,163,184,0.16)' }}
        >
          <div>
            <p className="font-display font-bold text-sm text-white">Anmol Goyal — Resume</p>
            <p className="text-xs text-slate-400">
              Verified summary · Drop <code className="text-amber-400">public/Anmol_Goyal_Resume.pdf</code> for direct PDF download
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-900 bg-amber-400 hover:bg-amber-300 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-slate-200 border border-white/15 hover:bg-white/10 transition-colors"
              aria-label="Close resume preview"
            >
              <X className="w-3.5 h-3.5" />
              Close
            </button>
          </div>
        </div>

        {/* Printable Document */}
        <div className="overflow-y-auto bg-white text-slate-900 p-6 sm:p-10 space-y-6">
          <div className="text-center border-b border-slate-200 pb-4">
            <h2 className="font-display font-bold text-3xl tracking-tight text-slate-900">
              {PROFILE.name}
            </h2>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1">
                <Mail className="w-3 h-3" /> {PROFILE.email}
              </span>
              <span className="inline-flex items-center gap-1">
                <Phone className="w-3 h-3" /> {PROFILE.phone}
              </span>
              <a href={PROFILE.socials.linkedin.href} target="_blank" rel="noreferrer" className="text-blue-700 hover:underline inline-flex items-center gap-0.5">
                LinkedIn <ExternalLink className="w-2.5 h-2.5" />
              </a>
              <a href={PROFILE.socials.github.href} target="_blank" rel="noreferrer" className="text-blue-700 hover:underline inline-flex items-center gap-0.5">
                GitHub <ExternalLink className="w-2.5 h-2.5" />
              </a>
              <a href={PROFILE.socials.leetcode.href} target="_blank" rel="noreferrer" className="text-blue-700 hover:underline inline-flex items-center gap-0.5">
                LeetCode <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500 border-b border-slate-200 pb-1 mb-2">
              Education
            </h3>
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <div>
                <p className="font-semibold text-slate-900">{PROFILE.college}</p>
                <p className="text-slate-600">{PROFILE.degree} ({PROFILE.duration})</p>
              </div>
              <p className="font-semibold text-slate-900">CGPA: {PROFILE.cgpa}</p>
            </div>
          </div>

          {/* Projects */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500 border-b border-slate-200 pb-1 mb-3">
              Projects
            </h3>
            <div className="space-y-4">
              {PROJECT_ROOMS.map((p) => (
                <div key={p.id}>
                  <div className="flex flex-wrap justify-between gap-2 items-baseline">
                    <p className="font-semibold text-sm text-slate-900">
                      {p.name} <span className="font-normal text-slate-500">— {p.shortTag}</span>
                    </p>
                    <span className="text-xs text-slate-500">{p.period}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 italic mt-0.5">{p.tech.join(', ')}</p>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1 text-xs text-slate-700">
                    {p.highlights.slice(0, 4).map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500 border-b border-slate-200 pb-1 mb-2">
              Achievements & Leadership
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700">
              <li>LeetCode: Solved {PROFILE.leetcodeCount} problems (DP, graphs, trees, heaps) using 15+ paradigms in C++.</li>
              <li>98.81 percentile in JEE Mains | 95.2% in Class X.</li>
              {PROFILE.positions.map((pos) => (
                <li key={pos.role}>
                  <strong>{pos.role}</strong> — {pos.org}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
