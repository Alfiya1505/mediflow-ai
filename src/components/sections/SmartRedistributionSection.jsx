import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ArrowUpRight, RotateCw } from 'lucide-react'
import { Button } from '../ui/Button'
import { Container } from '../ui/Layout'
import { Tag } from '../ui/Tag'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const TRANSFER_SCENARIOS = [
  {
    id: 'norepi-transfer',
    medicine: 'Norepinephrine 4mg/4mL',
    units: '120 vials',
    fromHospital: 'St. Jude Metro Vault',
    fromBefore: '340 vials',
    fromAfter: '220 vials',
    toHospital: 'East Pediatric ICU',
    toBefore: '34h runway',
    toAfter: '112h safe buffer',
    courier: '1h 45m · 3.6°C sealed',
  },
  {
    id: 'mero-transfer',
    medicine: 'Meropenem 1g IV',
    units: '95 units',
    fromHospital: 'Apex Heart Institute',
    fromBefore: '260 units',
    fromAfter: '165 units',
    toHospital: 'North Trauma Ward',
    toBefore: '68h runway',
    toAfter: '140h safe buffer',
    courier: '55m · ambient verified',
  },
  {
    id: 'propofol-transfer',
    medicine: 'Propofol 1% Emulsion',
    units: '180 vials',
    fromHospital: 'Central Regional Hub',
    fromBefore: '490 vials',
    fromAfter: '310 vials',
    toHospital: 'Harborview Surgical',
    toBefore: '48h runway',
    toAfter: '128h safe buffer',
    courier: '1h 15m · 4.0°C sealed',
  },
]

export function SmartRedistributionSection() {
  const sectionRef = useRef(null)
  const capsuleRef = useRef(null)
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [transferred, setTransferred] = useState(false)
  const [replayNonce, setReplayNonce] = useState(0)
  const prefersReduced = useReducedMotion()

  const scenario = TRANSFER_SCENARIOS[scenarioIdx]

  useEffect(() => {
    if (!sectionRef.current) return undefined

    if (prefersReduced) {
      setTransferred(true)
      return undefined
    }

    const ctx = gsap.context(() => {
      const triggerConfig = {
        trigger: sectionRef.current,
        start: 'top 72%',
        once: true,
      }

      gsap.from('.js-red-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: triggerConfig,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReduced])

  useEffect(() => {
    if (prefersReduced || !capsuleRef.current) {
      setTransferred(true)
      return undefined
    }

    setTransferred(false)
    const tween = gsap.fromTo(
      capsuleRef.current,
      { xPercent: -42, opacity: 0.35 },
      {
        xPercent: 42,
        opacity: 1,
        duration: 1.45,
        ease: 'power2.inOut',
        onComplete: () => setTransferred(true),
      },
    )

    return () => tween.kill()
  }, [scenarioIdx, replayNonce, prefersReduced])

  return (
    <section
      id="redistribution"
      ref={sectionRef}
      aria-labelledby="redistribution-heading"
      className="bg-[#DCEAF2] py-16 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="js-red-reveal rounded-[10px] border border-[#243B50]/15 bg-[#F7F8F4] p-6 shadow-[0_22px_52px_-28px_rgba(36,59,80,0.22)] sm:p-10 lg:p-12">
          {/* Header & Scenario Tabs */}
          <div className="grid grid-cols-1 gap-8 border-b border-[#243B50]/12 pb-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-7">
              <Tag tone="powder">04 · Smart Redistribution</Tag>
              <h2
                id="redistribution-heading"
                className="font-display text-[clamp(1.9rem,1.35rem+2.1vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#243B50]"
              >
                Surplus in one hospital restores readiness across the region.
              </h2>
              <p className="max-w-[54ch] font-sans text-base leading-[1.68] text-[#243B50]/78">
                Select a clinical dispatch scenario below to watch how MediFlow AI balances surplus
                inventory from a donor vault directly into a deficit ICU.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
              {TRANSFER_SCENARIOS.map((item, idx) => {
                const active = idx === scenarioIdx
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setScenarioIdx(idx)}
                    aria-pressed={active}
                    className={`rounded-[5px] border px-3 py-2 font-display text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#243B50] bg-[#243B50] text-[#F7F8F4]'
                        : 'border-[#243B50]/20 bg-[#FCFDFB] text-[#243B50] hover:border-[#243B50]'
                    }`}
                  >
                    {item.medicine.split(' ')[0]} · {item.units}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Surplus -> Corridor -> Deficit Visual Flow */}
          <div className="mt-8 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Origin: Surplus Hospital */}
            <div className="rounded-[8px] border border-[#243B50]/15 bg-[#DDECE8] p-6 lg:col-span-4">
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-semibold uppercase tracking-wider text-[#243B50]/70">
                  Surplus Origin
                </span>
                <Tag tone="neutral">Donor Vault</Tag>
              </div>
              <p className="mt-3 font-display text-xl font-bold text-[#243B50]">
                {scenario.fromHospital}
              </p>
              <div className="mt-4 flex items-baseline justify-between border-t border-[#243B50]/12 pt-3">
                <span className="font-sans text-xs text-[#243B50]/75">Available Stock</span>
                <span className="font-display text-lg font-bold text-[#243B50]">
                  {transferred ? scenario.fromAfter : scenario.fromBefore}
                </span>
              </div>
            </div>

            {/* Animated Dispatch Corridor */}
            <div className="flex flex-col items-center justify-center py-3 lg:col-span-4">
              <div className="relative flex w-full items-center justify-center px-4">
                <div className="h-[2px] w-full bg-[#243B50]/20" />
                <div
                  ref={capsuleRef}
                  className="absolute flex items-center gap-1.5 rounded-full border border-[#243B50] bg-[#FCFDFB] px-3 py-1 shadow-[0_6px_16px_-6px_rgba(36,59,80,0.3)]"
                >
                  <span className="size-2 rounded-full bg-[#D9A98F]" aria-hidden="true" />
                  <span className="font-display text-xs font-bold text-[#243B50]">
                    {scenario.units}
                  </span>
                  <ArrowRight className="size-3.5 text-[#243B50]" aria-hidden="true" />
                </div>
              </div>
              <p className="mt-5 font-sans text-xs font-medium text-[#243B50]/75">
                {scenario.courier}
              </p>
              <button
                type="button"
                onClick={() => setReplayNonce((n) => n + 1)}
                className="mt-2 inline-flex items-center gap-1.5 font-display text-xs font-semibold text-[#243B50]/75 transition-colors hover:text-[#243B50] cursor-pointer"
              >
                <RotateCw className="size-3.5" aria-hidden="true" />
                <span>Replay Dispatch</span>
              </button>
            </div>

            {/* Destination: Shortage Hospital */}
            <div
              className={`rounded-[8px] border border-[#243B50]/15 p-6 transition-colors duration-500 lg:col-span-4 ${
                transferred ? 'bg-[#DCEAF2]' : 'bg-[#D9A98F]/35'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-semibold uppercase tracking-wider text-[#243B50]/70">
                  Receiving Ward
                </span>
                <Tag tone={transferred ? 'sage' : 'peach'}>
                  {transferred ? 'Buffer Restored' : 'Shortage Risk'}
                </Tag>
              </div>
              <p className="mt-3 font-display text-xl font-bold text-[#243B50]">
                {scenario.toHospital}
              </p>
              <div className="mt-4 flex items-baseline justify-between border-t border-[#243B50]/12 pt-3">
                <span className="font-sans text-xs text-[#243B50]/75">Projected Runway</span>
                <span className="font-display text-lg font-bold text-[#243B50]">
                  {transferred ? scenario.toAfter : scenario.toBefore}
                </span>
              </div>
            </div>
          </div>

          {/* Closing Story Action */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#243B50]/12 pt-6">
            <p className="font-sans text-sm text-[#243B50]/75">
              MediFlow AI · Connected Hospital Pharmacy Intelligence
            </p>
            <Button href="#hero" variant="primary" size="md">
              <span>Return to Overview</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
