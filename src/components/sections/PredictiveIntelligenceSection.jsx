import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Container } from '../ui/Layout'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const RISK_PROFILES = [
  {
    id: 'norepi',
    medicine: 'Norepinephrine 4mg/4mL',
    ward: 'Pediatric ICU',
    runway: '34h runway',
    severity: 'Immediate Watch',
    curve: 'M 24 38 C 110 42, 165 76, 225 102 C 285 124, 345 122, 436 118',
    marker: { x: 225, y: 102 },
    consumption: 'High ICU Burn (+28%)',
  },
  {
    id: 'mero',
    medicine: 'Meropenem 1g IV',
    ward: 'North Trauma Ward',
    runway: '68h runway',
    severity: '72h Horizon',
    curve: 'M 24 44 C 115 44, 175 64, 240 86 C 305 106, 360 72, 436 52',
    marker: { x: 240, y: 86 },
    consumption: 'Elevated Post-Op Demand',
  },
  {
    id: 'insulin',
    medicine: 'Insulin Glargine 100U',
    ward: 'Central Endocrinology',
    runway: '96h buffer',
    severity: 'Stable Margin',
    curve: 'M 24 52 C 115 48, 175 56, 250 64 C 315 70, 375 52, 436 46',
    marker: { x: 250, y: 64 },
    consumption: 'Steady Baseline',
  },
]

export function PredictiveIntelligenceSection() {
  const sectionRef = useRef(null)
  const [selectedIdx, setSelectedIdx] = useState(0)
  const prefersReduced = useReducedMotion()
  const activeProfile = RISK_PROFILES[selectedIdx]

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return undefined

    const ctx = gsap.context(() => {
      const curve = sectionRef.current.querySelector('.js-pred-curve')
      const len = curve?.getTotalLength ? curve.getTotalLength() : 420
      if (curve) {
        gsap.set(curve, { strokeDasharray: len, strokeDashoffset: len })
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      })

      tl.from('.js-pred-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })

      if (curve) {
        tl.to(
          curve,
          {
            strokeDashoffset: 0,
            duration: 1.1,
            ease: 'power2.out',
          },
          0.25,
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReduced])

  return (
    <section
      id="intelligence"
      ref={sectionRef}
      aria-labelledby="intelligence-heading"
      className="bg-[#243B50] py-16 text-[#F7F8F4] sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="js-pred-reveal space-y-4 lg:col-span-7">
            <span className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#D9A98F]">
              <span className="size-2 rounded-full bg-[#D9A98F]" aria-hidden="true" />
              02 · Predictive Intelligence
            </span>

            <h2
              id="intelligence-heading"
              className="font-display text-[clamp(2.1rem,1.4rem+2.6vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F7F8F4]"
            >
              Anticipate stockout risk{' '}
              <span className="text-[#DCEAF2]">days before emergency orders begin.</span>
            </h2>
          </div>

          <div className="js-pred-reveal lg:col-span-5">
            <p className="font-sans text-base leading-[1.68] text-[#DCEAF2]/85">
              MediFlow AI models ward consumption velocity against supplier lead times, surfacing
              depletion horizons while pharmacy teams still have clean room to redistribute.
            </p>
          </div>
        </div>

        {/* Custom Runway Visualization + Interactive Risk Profiles */}
        <div className="js-pred-reveal mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-[8px] border border-[#F7F8F4]/15 bg-[#1B2E40] p-6 sm:p-7 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F7F8F4]/12 pb-3">
              <div>
                <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#DDECE8]">
                  {activeProfile.medicine}
                </p>
                <p className="mt-0.5 font-sans text-xs text-[#DCEAF2]/70">
                  {activeProfile.ward} · {activeProfile.consumption}
                </p>
              </div>
              <span className="rounded-[4px] border border-[#D9A98F]/40 bg-[#D9A98F]/15 px-2.5 py-1 font-display text-xs font-semibold text-[#D9A98F]">
                {activeProfile.runway}
              </span>
            </div>

            <svg
              viewBox="0 0 460 168"
              className="mt-5 h-auto w-full"
              role="img"
              aria-label={`Supply consumption trajectory for ${activeProfile.medicine}`}
            >
              <line x1="20" y1="34" x2="440" y2="34" stroke="#F7F8F4" strokeOpacity="0.1" />
              <line
                x1="20"
                y1="96"
                x2="440"
                y2="96"
                stroke="#D9A98F"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />
              <line x1="20" y1="138" x2="440" y2="138" stroke="#F7F8F4" strokeOpacity="0.1" />

              {/* Consumption baseline */}
              <path
                d="M 24 88 C 115 84, 175 78, 235 64 C 300 50, 365 72, 436 74"
                fill="none"
                stroke="#DCEAF2"
                strokeOpacity="0.45"
                strokeWidth="2"
              />

              {/* Projected stock runway */}
              <path
                className="js-pred-curve"
                d={activeProfile.curve}
                fill="none"
                stroke="#DDECE8"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Threshold detection point */}
              <circle
                cx={activeProfile.marker.x}
                cy={activeProfile.marker.y}
                r="6"
                fill="#D9A98F"
              />
              <circle
                cx={activeProfile.marker.x}
                cy={activeProfile.marker.y}
                r="11"
                fill="none"
                stroke="#D9A98F"
                strokeOpacity="0.4"
                strokeWidth="1.5"
              />
              <text
                x={activeProfile.marker.x + 14}
                y={activeProfile.marker.y + 3}
                className="fill-[#D9A98F] font-sans text-[10px] font-medium"
              >
                {activeProfile.severity}
              </text>

              <text
                x="436"
                y="112"
                textAnchor="end"
                className="fill-[#D9A98F]/85 font-sans text-[9.5px]"
              >
                Clinical Safety Floor
              </text>
            </svg>
          </div>

          {/* Interactive Risk Selector Rows */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-5">
            {RISK_PROFILES.map((profile, idx) => {
              const selected = idx === selectedIdx
              return (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-pressed={selected}
                  className={`w-full rounded-[8px] border p-5 text-left transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#D9A98F] bg-[#2C465E]'
                      : 'border-[#F7F8F4]/14 bg-[#1F3448] hover:border-[#DCEAF2]/45 hover:bg-[#274057]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-xs font-semibold uppercase tracking-wider text-[#DDECE8]">
                      {profile.ward}
                    </span>
                    <span className="font-display text-xs font-semibold text-[#D9A98F]">
                      {profile.runway}
                    </span>
                  </div>
                  <p className="mt-1.5 font-display text-base font-bold text-[#F7F8F4]">
                    {profile.medicine}
                  </p>
                  <p className="mt-1 font-sans text-xs text-[#DCEAF2]/75">
                    {profile.consumption}
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
