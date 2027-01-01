import FadeIn from './FadeIn'

interface SectionHeadingProps {
  children: string
  eyebrow?: string
  className?: string
  delay?: number
  id?: string
}

export default function SectionHeading({
  children,
  eyebrow,
  className = '',
  delay = 0,
  id,
}: SectionHeadingProps) {
  return (
    <FadeIn delay={delay} y={24} className="text-center">
      {eyebrow && (
        <p
          className="uppercase font-medium mb-3"
          style={{
            fontSize: '0.75rem',
            letterSpacing: '0.16em',
            color: '#60A5FA',
          }}
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`font-display font-semibold tracking-tight ${className}`}
        style={{
          fontSize: 'clamp(2.25rem, 4.2vw, 4rem)',
          lineHeight: 1.02,
          letterSpacing: '-0.03em',
          color: '#F1F5F9',
        }}
      >
        {children}
      </h2>
    </FadeIn>
  )
}
