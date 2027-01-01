import FadeIn from './FadeIn'

interface SectionHeadingProps {
  children: string
  variant?: 'gradient' | 'dark' | 'light'
  className?: string
  delay?: number
  id?: string
}

export default function SectionHeading({
  children,
  variant = 'gradient',
  className = '',
  delay = 0,
  id,
}: SectionHeadingProps) {
  const colorClass =
    variant === 'dark'
      ? 'text-charcoal'
      : 'text-ink'

  return (
    <FadeIn delay={delay} y={32}>
      <h2
        id={id}
        className={`font-display font-semibold leading-none tracking-tight text-center text-section ${colorClass} ${className}`}
      >
        {children}
      </h2>
    </FadeIn>
  )
}
