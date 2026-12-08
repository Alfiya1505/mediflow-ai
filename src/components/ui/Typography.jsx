/**
 * Reusable editorial typography primitives.
 * Headings use Manrope; body copy uses Inter.
 */

export function Eyebrow({ children, accent = 'peach', className = '' }) {
  const dotColors = {
    peach: 'bg-[#D9A98F]',
    sage: 'bg-[#243B50]',
    powder: 'bg-[#243B50]',
    lavender: 'bg-[#243B50]',
  }

  return (
    <p
      className={`inline-flex items-center gap-2.5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#243B50]/75 ${className}`}
    >
      <span
        aria-hidden="true"
        className={`inline-block size-2 rounded-full ${dotColors[accent] || dotColors.peach}`}
      />
      <span>{children}</span>
    </p>
  )
}

export function DisplayHeading({ children, className = '', as: Component = 'h1' }) {
  return (
    <Component
      className={`font-display text-[clamp(2.35rem,1.4rem+3.4vw,4.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#243B50] ${className}`}
    >
      {children}
    </Component>
  )
}

export function SectionHeading({ children, className = '', as: Component = 'h2' }) {
  return (
    <Component
      className={`font-display text-[clamp(1.75rem,1.25rem+1.8vw,2.85rem)] font-semibold leading-[1.14] tracking-[-0.025em] text-[#243B50] ${className}`}
    >
      {children}
    </Component>
  )
}

export function SubHeading({ children, className = '', as: Component = 'h3' }) {
  return (
    <Component
      className={`font-display text-lg font-semibold leading-[1.3] tracking-[-0.015em] text-[#243B50] sm:text-xl ${className}`}
    >
      {children}
    </Component>
  )
}

export function LeadText({ children, className = '' }) {
  return (
    <p
      className={`max-w-[58ch] font-sans text-base leading-[1.7] text-[#243B50]/80 sm:text-[1.125rem] ${className}`}
    >
      {children}
    </p>
  )
}

export function BodyText({ children, className = '' }) {
  return (
    <p className={`max-w-[64ch] font-sans text-sm leading-[1.68] text-[#243B50]/75 sm:text-base ${className}`}>
      {children}
    </p>
  )
}

