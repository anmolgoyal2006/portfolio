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
      className={`btn btn-outline ${className}`}
      style={style}
    >
      {children}
    </Tag>
  )
}
