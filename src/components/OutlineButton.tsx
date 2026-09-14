import type { ReactNode, CSSProperties } from 'react'

interface OutlineButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  className?: string
  style?: CSSProperties
  target?: string
  rel?: string
  'aria-label'?: string
}

export default function OutlineButton({
  children,
  href,
  onClick,
  className = '',
  style,
  target,
  rel,
  'aria-label': ariaLabel,
}: OutlineButtonProps) {
  const Tag = href ? 'a' : 'button'

  return (
    <Tag
      href={href}
      onClick={onClick}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center rounded-full border border-[#D7E2EA]/30
        text-[#D7E2EA] font-medium uppercase tracking-widest cursor-pointer select-none
        px-7 py-2.5 sm:px-9 sm:py-3
        text-xs sm:text-sm
        transition-all duration-200 hover:bg-[#D7E2EA]/8 hover:border-[#D7E2EA]/60
        active:scale-[0.97]
        ${className}`}
      style={style}
    >
      {children}
    </Tag>
  )
}
