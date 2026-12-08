import { motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const VARIANTS = {
  primary:
    'bg-[#243B50] text-[#F7F8F4] border-[#243B50] hover:bg-[#1B2D3E] hover:border-[#1B2D3E]',
  secondary:
    'bg-[#FCFDFB] text-[#243B50] border-[#243B50]/20 hover:border-[#243B50] hover:bg-[#DDECE8]/45',
  sage:
    'bg-[#DDECE8] text-[#243B50] border-[#243B50]/15 hover:border-[#243B50]/45 hover:bg-[#CFE3DD]',
  powder:
    'bg-[#DCEAF2] text-[#243B50] border-[#243B50]/15 hover:border-[#243B50]/45 hover:bg-[#CEDFE9]',
  ghost:
    'bg-transparent text-[#243B50] border-transparent hover:bg-[#DDECE8]/50',
}

const SIZES = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3.5 text-sm sm:text-base',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  type = 'button',
  ...rest
}) {
  const prefersReduced = useReducedMotion()
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-[6px] border font-display font-semibold tracking-[-0.01em] transition-colors cursor-pointer select-none'
  const variantClasses = VARIANTS[variant] || VARIANTS.primary
  const sizeClasses = SIZES[size] || SIZES.md

  const MotionTag = href ? motion.a : motion.button

  return (
    <MotionTag
      href={href}
      type={href ? undefined : type}
      whileTap={prefersReduced ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.14, ease: 'easeOut' }}
      className={`${baseClasses} ${variantClasses} ${sizeClasses} ${className}`}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

