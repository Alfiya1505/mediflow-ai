export function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  )
}

export function Section({ id, children, className = '', ariaLabelledBy, ariaLabel }) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      aria-label={ariaLabel}
      className={`py-16 sm:py-24 lg:py-28 ${className}`}
    >
      {children}
    </section>
  )
}

