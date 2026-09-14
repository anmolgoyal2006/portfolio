interface LiveProjectButtonProps {
  className?: string
  href?: string
}

export default function LiveProjectButton({
  className = '',
  href,
}: LiveProjectButtonProps) {
  const Tag = href ? 'a' : 'button'

  return (
    <Tag
      href={href}
      target={href ? '_blank' : undefined}
      rel={href ? 'noopener noreferrer' : undefined}
      className={`rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase
        tracking-widest cursor-pointer
        px-8 py-3 sm:px-10 sm:py-3.5
        text-sm sm:text-base
        transition-colors duration-200 hover:bg-[#D7E2EA]/10
        ${className}`}
    >
      Live Project
    </Tag>
  )
}
