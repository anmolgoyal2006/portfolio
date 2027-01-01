interface TechBadgeProps {
  label: string
  variant?: 'default' | 'accent'
}

export default function TechBadge({ label, variant = 'default' }: TechBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium tracking-wide
        border transition-colors duration-200
        ${
          variant === 'accent'
            ? 'border-blue/40 text-blue bg-blue/10 hover:bg-blue/20'
            : 'border-ink/15 text-ink/70 bg-ink/5 hover:bg-ink/10 hover:text-ink hover:border-blue/40'
        }`}
    >
      {label}
    </span>
  )
}
