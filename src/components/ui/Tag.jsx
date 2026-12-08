const TONES = {
  sage: 'bg-[#DDECE8] text-[#243B50] border-[#243B50]/12',
  powder: 'bg-[#DCEAF2] text-[#243B50] border-[#243B50]/12',
  lavender: 'bg-[#E9E3F2] text-[#243B50] border-[#243B50]/12',
  peach: 'bg-[#D9A98F]/35 text-[#243B50] border-[#D9A98F]',
  neutral: 'bg-[#FCFDFB] text-[#243B50]/80 border-[#243B50]/15',
}

export function Tag({ children, tone = 'sage', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2.5 py-1 font-display text-xs font-medium tracking-tight ${
        TONES[tone] || TONES.sage
      } ${className}`}
    >
      {children}
    </span>
  )
}

