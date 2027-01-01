import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { Maximize2, X } from 'lucide-react'

interface ProjectStageProps {
  src: string
  alt: string
  title: string
  label?: string
  accent?: string
}

export default function ProjectStage({
  src,
  alt,
  title,
  label = 'Preview',
  accent = '#3B82F6',
}: ProjectStageProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const node = frameRef.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = node.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    node.style.setProperty('--ry', `${(x * 4).toFixed(2)}deg`)
    node.style.setProperty('--rx', `${(-y * 3).toFixed(2)}deg`)
  }

  const reset = () => {
    const node = frameRef.current
    if (!node) return
    node.style.setProperty('--ry', '0deg')
    node.style.setProperty('--rx', '0deg')
  }

  useEffect(() => {
    if (!expanded) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [expanded])

  return (
    <>
      <div
        ref={frameRef}
        className="project-stage group relative overflow-hidden rounded-card border border-white/10 bg-surface-2 shadow-lift"
        onMouseMove={onMove}
        onMouseLeave={reset}
      >
        {/* Minimal browser chrome */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#0B0F17] px-4 py-2.5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5 flex-none" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            </div>
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="h-1.5 w-1.5 rounded-full flex-none"
                style={{ backgroundColor: accent }}
                aria-hidden="true"
              />
              <span className="truncate font-sans text-[11px] font-medium tracking-wide text-ink-soft">
                {label}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="flex-none inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium text-ink-soft hover:text-ink hover:bg-white/10 transition-colors"
            aria-label={`Inspect ${title} screenshot full size`}
          >
            <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span className="hidden sm:inline">Expand</span>
          </button>
        </div>

        {/* Full uncropped screenshot matching natural aspect ratio */}
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="relative block w-full overflow-hidden bg-[#0A0E16] cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label={`View larger preview of ${title}`}
        >
          <img
            src={src}
            alt={alt}
            className="block w-full h-auto object-contain select-none"
            loading="lazy"
            draggable={false}
          />
          <div className="stage-sheen pointer-events-none absolute inset-0" aria-hidden="true" />
        </button>
      </div>

      {/* Fullscreen Lightbox */}
      {expanded &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} full screenshot preview`}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#04060A]/90 backdrop-blur-md p-4 sm:p-8"
            onClick={() => setExpanded(false)}
          >
            <div
              className="relative max-w-6xl w-full rounded-card border border-white/15 bg-surface shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 sm:px-5 py-3 bg-[#0B0F17]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="h-2 w-2 rounded-full flex-none"
                    style={{ backgroundColor: accent }}
                    aria-hidden="true"
                  />
                  <span className="font-display font-medium text-sm text-ink truncate">
                    {title}
                  </span>
                  <span className="hidden sm:inline text-xs text-ink-soft truncate">
                    {label}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-ink-dim hover:text-white hover:border-accent hover:bg-accent/15 transition-colors"
                  aria-label="Close preview"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={2} />
                  <span>Close</span>
                </button>
              </div>
              <div className="bg-[#080B11] max-h-[80dvh] overflow-auto">
                <img
                  src={src}
                  alt={alt}
                  className="block w-full h-auto object-contain"
                  draggable={false}
                />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
