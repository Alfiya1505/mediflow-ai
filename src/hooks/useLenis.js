import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { useReducedMotion } from './useReducedMotion'

/**
 * Smooth scrolling via Lenis, automatically disabled when the user
 * requests reduced motion.
 */
export function useLenis(wrapperRef) {
  const prefersReduced = useReducedMotion()
  const lenisRef = useRef(null)

  useEffect(() => {
    if (prefersReduced) return undefined

    const wrapper = wrapperRef?.current
    const lenis = new Lenis(
      wrapper
        ? {
            wrapper,
            content: wrapper.firstElementChild || wrapper,
            duration: 1.05,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
          }
        : {
            duration: 1.05,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
          },
    )

    lenisRef.current = lenis
    let rafId = 0

    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [prefersReduced, wrapperRef])

  return lenisRef
}

