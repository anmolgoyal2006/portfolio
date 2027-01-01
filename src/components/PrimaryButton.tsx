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
      className={`btn btn-primary ${className}`}
      style={style}
    >
      {children}
    </Tag>
  )
}
