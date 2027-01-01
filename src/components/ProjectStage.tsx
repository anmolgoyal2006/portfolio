import { useRef, type MouseEvent } from 'react'

interface ProjectStageProps {
  src: string
  alt: string
  accent: string
}

export default function ProjectStage({ src, alt, accent }: ProjectStageProps) {
  const frameRef = useRef<HTMLDivElement>(null)

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const node = frameRef.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = node.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    node.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`)
    node.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`)
  }

  const reset = () => {
    const node = frameRef.current
    if (!node) return
    node.style.setProperty('--ry', '0deg')
    node.style.setProperty('--rx', '0deg')
  }

  return (
    <div
      ref={frameRef}
      className="project-stage relative overflow-hidden rounded-card border border-white/10 bg-charcoal-2 shadow-lift"
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="stage-live h-2 w-2 rounded-full" style={{ background: accent }} />
        <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-ink/45">Live interface</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={src}
          alt={alt}
          className="stage-shot h-full w-full object-cover object-left-top"
          draggable={false}
        />
        <div className="stage-sheen pointer-events-none absolute inset-0" aria-hidden="true" />
      </div>
    </div>
  )
}
