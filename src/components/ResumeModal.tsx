import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Download, ExternalLink, X } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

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
      style={{ background: 'rgba(2, 6, 17, 0.86)', backdropFilter: 'blur(10px)' }}
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full h-[90dvh] flex flex-col rounded-2xl overflow-hidden shadow-2xl"
        style={{ background: '#0F141E', border: '1px solid rgba(148,163,184,0.22)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 flex-none"
          style={{ background: '#0B0E17', borderBottom: '1px solid rgba(148,163,184,0.16)' }}
        >
          <div>
            <p className="font-display font-bold text-sm text-white">
              {PROFILE.name} — Resume
            </p>
            <p className="text-xs text-slate-400">
              Anmol_Goyal_Resume.pdf
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PROFILE.resumePath}
              download="Anmol_Goyal_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </a>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-200 border border-white/15 hover:bg-white/10 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Open Tab
            </a>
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

        {/* Embedded Actual PDF */}
        <div className="flex-1 bg-slate-900 relative overflow-hidden">
          <iframe
            src={`${PROFILE.resumePath}#view=FitH`}
            title="Anmol Goyal Resume PDF"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>,
    document.body,
  )
}
