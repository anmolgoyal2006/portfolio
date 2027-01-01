import type { ReactNode, CSSProperties } from 'react'

interface PrimaryButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  className?: string
  style?: CSSProperties
  as?: 'button' | 'a'
  target?: string
  rel?: string
  'aria-label'?: string
}

export default function PrimaryButton({
  children,
  href,
  onClick,
  className = '',
  style,
  as,
  target,
  rel,
  'aria-label': ariaLabel,
}: PrimaryButtonProps) {
  const Tag = as ?? (href ? 'a' : 'button')

  return (
    <Tag
      href={href}
      onClick={onClick}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center rounded-full font-medium uppercase
        tracking-widest text-white cursor-pointer select-none
        px-7 py-2.5 sm:px-9 sm:py-3 md:px-11 md:py-3.5
        text-xs sm:text-sm
        transition-all duration-200 hover:opacity-90 active:scale-[0.97]
        focus-visible:outline-2 focus-visible:outline-white/60 focus-visible:outline-offset-3
        ${className}`}
      style={{
        background: 'linear-gradient(123deg, #273f87 7%, #4e67c8 48%, #7446ba 100%)',
        boxShadow: '0 6px 24px rgba(68,136,255,0.2), inset 0 1px 0 rgba(255,255,255,0.2)',
        outline: '1.5px solid rgba(255,255,255,0.25)',
        outlineOffset: '-2px',
        ...style,
      }}
    >
      {children}
    </Tag>
  )
}
