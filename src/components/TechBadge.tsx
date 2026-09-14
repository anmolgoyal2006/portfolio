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
            ? 'border-accent/40 text-accent bg-accent/8 hover:bg-accent/15'
            : 'border-[#D7E2EA]/15 text-[#D7E2EA]/70 bg-[#D7E2EA]/5 hover:bg-[#D7E2EA]/10 hover:text-[#D7E2EA]'
        }`}
    >
      {label}
    </span>
  )
}
