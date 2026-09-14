import FadeIn from './FadeIn'

interface SectionHeadingProps {
  children: string
  /** 'gradient' = hero-heading gradient; 'dark' = on white bg; 'light' = plain #D7E2EA */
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
      ? 'text-[#0c0c0c]'
      : variant === 'light'
        ? 'text-[#D7E2EA]'
        : 'hero-heading'

  return (
    <FadeIn delay={delay} y={40}>
      <h2
        id={id}
        className={`font-black uppercase leading-none tracking-tight text-center ${colorClass} ${className}`}
        style={{ fontSize: 'clamp(3rem, 11vw, 140px)' }}
      >
        {children}
      </h2>
    </FadeIn>
  )
}
