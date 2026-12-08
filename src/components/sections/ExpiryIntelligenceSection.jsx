import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Container } from '../ui/Layout'
import { Tag } from '../ui/Tag'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const EXPIRY_BATCHES = [
  {
    batch: 'Batch #M482',
    medicine: 'Meropenem 1g IV',
    facility: 'Apex Heart Institute',
    daysRemaining: 14,
    unitsAtRisk: 140,
    fillPct: 86,
    toneClass: 'bg-[#D9A98F]',
    action: 'Flagged for North Trauma high-burn ICU consumption',
  },
  {
    batch: 'Batch #B219',
    medicine: 'Adalimumab Biologic',
    facility: 'St. Jude Metro Vault',
    daysRemaining: 21,
    unitsAtRisk: 95,
    fillPct: 68,
    toneClass: 'bg-[#E9E3F2]',
    action: 'Cold-chain verified · matched to outpatient infusion schedule',
  },
  {
    batch: 'Batch #V104',
    medicine: 'Varicella Cold-Chain Lot',
    facility: 'Harborview Community',
    daysRemaining: 28,
    unitsAtRisk: 210,
    fillPct: 52,
    toneClass: 'bg-[#DCEAF2]',
    action: 'Scheduled FEFO transfer ahead of seasonal pediatric clinic',
  },
]

export function ExpiryIntelligenceSection() {
  const sectionRef = useRef(null)
  const [hoveredIdx, setHoveredIdx] = useState(0)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return undefined

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      })

      tl.from('.js-exp-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }).from(
        '.js-exp-bar',
        {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.85,
          stagger: 0.12,
          ease: 'power2.out',
          clearProps: 'transform',
        },
        0.25,
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReduced])

  const inspected = EXPIRY_BATCHES[hoveredIdx]

  return (
    <section
      id="expiry"
      ref={sectionRef}
      aria-labelledby="expiry-heading"
      className="border-y border-[#243B50]/12 bg-[#F7F8F4] py-16 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial Narrative (Cols 1-5) */}
          <div className="js-exp-reveal space-y-5 lg:col-span-5">
            <Tag tone="lavender">03 · Expiry Intelligence</Tag>

            <h2
              id="expiry-heading"
              className="font-display text-[clamp(2rem,1.35rem+2.3vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#243B50]"
            >
              Prevent viable medicine from expiring unused on the shelf.
            </h2>

            <p className="max-w-[50ch] font-sans text-base leading-[1.7] text-[#243B50]/78">
              Near-expiry lots represent both clinical waste and lost hospital budget. MediFlow AI
              monitors First-Expired-First-Out (FEFO) windows across every site and pairs aging
              inventory with wards actively consuming those exact SKUs.
            </p>

            {/* Focused Lavender Insight Strip */}
            <div className="rounded-[6px] border border-[#243B50]/12 bg-[#E9E3F2]/75 p-4">
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#243B50]/70">
                Active FEFO Recommendation · {inspected.batch}
              </p>
              <p className="mt-1.5 font-sans text-sm font-medium text-[#243B50]">
                {inspected.action}
              </p>
            </div>
          </div>

          {/* Right Custom Batch Expiry Timeline Matrix (Cols 6-12) */}
          <div className="js-exp-reveal lg:col-span-7">
            <div className="rounded-[8px] border border-[#243B50]/15 bg-[#FCFDFB] p-6 shadow-[0_18px_40px_-24px_rgba(36,59,80,0.16)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#243B50]/10 pb-4">
                <div>
                  <h3 className="font-display text-base font-bold text-[#243B50]">
                    Batches Approaching 30-Day Window
                  </h3>
                  <p className="font-sans text-xs text-[#243B50]/65">
                    Hover or select a batch row to inspect wastage-prevention routing
                  </p>
                </div>
                <Tag tone="peach">FEFO Priority</Tag>
              </div>

              <div className="mt-6 space-y-4">
                {EXPIRY_BATCHES.map((item, idx) => {
                  const isActive = idx === hoveredIdx
                  return (
                    <button
                      key={item.batch}
                      type="button"
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onClick={() => setHoveredIdx(idx)}
                      className={`w-full rounded-[6px] border p-4 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#243B50]/45 bg-[#F7F8F4]'
                          : 'border-[#243B50]/10 bg-[#FCFDFB] hover:border-[#243B50]/25'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-display text-xs font-bold text-[#243B50]/60">
                            {item.batch}
                          </span>
                          <span className="font-display text-sm font-bold text-[#243B50]">
                            {item.medicine}
                          </span>
                        </div>
                        <span className="font-sans text-xs font-semibold text-[#243B50]">
                          {item.daysRemaining}d remaining · {item.unitsAtRisk} units
                        </span>
                      </div>

                      <p className="mt-1 font-sans text-xs text-[#243B50]/65">
                        {item.facility}
                      </p>

                      {/* Proportional Expiry Urgency Bar */}
                      <div className="mt-3 h-2.5 w-full overflow-hidden rounded-[2px] bg-[#243B50]/8">
                        <div
                          className={`js-exp-bar h-full border-r-2 border-[#243B50] ${item.toneClass}`}
                          style={{ width: `${item.fillPct}%` }}
                        />
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
