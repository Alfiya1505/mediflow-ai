import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Container } from '../ui/Layout'
import { Tag } from '../ui/Tag'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const CORRIDORS = [
  {
    id: 'trauma',
    label: 'Trauma Corridor',
    route: 'Central Vault → West Trauma',
    detail: '18-minute courier span · 3.8°C monitored',
    path: 'M 96 76 L 220 120',
    from: { x: 96, y: 76 },
    to: { x: 220, y: 120 },
  },
  {
    id: 'cold',
    label: 'Cold-Chain Route',
    route: 'Cold-Chain Depot → Central Vault',
    detail: 'Biologics & vaccines · continuous thermal log',
    path: 'M 352 64 L 220 120',
    from: { x: 352, y: 64 },
    to: { x: 220, y: 120 },
  },
  {
    id: 'pediatric',
    label: 'Pediatric Dispatch',
    route: 'Central Vault → Pediatric Wing',
    detail: 'Priority ICU replenishment · active transit',
    path: 'M 220 120 L 338 182',
    from: { x: 220, y: 120 },
    to: { x: 338, y: 182 },
  },
]

export function SupplyNetworkSection() {
  const sectionRef = useRef(null)
  const packetRef = useRef(null)
  const [activeCorridorIdx, setActiveCorridorIdx] = useState(2)
  const prefersReduced = useReducedMotion()

  const activeCorridor = CORRIDORS[activeCorridorIdx]

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return undefined

    const ctx = gsap.context(() => {
      const paths = gsap.utils.toArray('.js-net-route')
      paths.forEach((p) => {
        const len = p.getTotalLength ? p.getTotalLength() : 200
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
      })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      })

      tl.from('.js-net-copy', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
        .to(
          paths,
          {
            strokeDashoffset: 0,
            duration: 1.0,
            stagger: 0.14,
            ease: 'power2.out',
          },
          0.15,
        )
        .from(
          '.js-net-node',
          {
            scale: 0.86,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            transformOrigin: 'center center',
            ease: 'back.out(1.4)',
            clearProps: 'transform,opacity',
          },
          0.3,
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReduced])

  useEffect(() => {
    if (prefersReduced || !packetRef.current) return undefined
    const { from, to } = activeCorridor

    const tween = gsap.fromTo(
      packetRef.current,
      { attr: { cx: from.x, cy: from.y }, opacity: 0 },
      {
        attr: { cx: to.x, cy: to.y },
        opacity: 1,
        duration: 1.8,
        repeat: -1,
        ease: 'power1.inOut',
      },
    )

    return () => tween.kill()
  }, [activeCorridor, prefersReduced])

  return (
    <section
      id="network"
      ref={sectionRef}
      aria-labelledby="network-heading"
      className="border-y border-[#243B50]/12 bg-[#DDECE8] py-16 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Animated Hospital Mesh Diagram */}
          <div className="lg:col-span-6">
            <div className="rounded-[8px] border border-[#243B50]/15 bg-[#F7F8F4] p-6 shadow-[0_18px_40px_-24px_rgba(36,59,80,0.2)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#243B50]/10 pb-3">
                <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#243B50]/70">
                  Regional Supply Network
                </span>
                <Tag tone="powder">{activeCorridor.route}</Tag>
              </div>

              <svg
                viewBox="0 0 440 245"
                className="mt-5 h-auto w-full"
                role="img"
                aria-label="Animated hospital network showing active medicine movement corridors"
              >
                <circle
                  cx="220"
                  cy="120"
                  r="94"
                  fill="none"
                  stroke="#243B50"
                  strokeOpacity="0.1"
                  strokeDasharray="4 4"
                />
                <circle
                  cx="220"
                  cy="120"
                  r="54"
                  fill="none"
                  stroke="#243B50"
                  strokeOpacity="0.12"
                />

                {/* Hospital Connection Routes */}
                <path
                  className="js-net-route"
                  d="M 96 76 L 220 120"
                  fill="none"
                  stroke={activeCorridor.id === 'trauma' ? '#243B50' : '#243B50'}
                  strokeOpacity={activeCorridor.id === 'trauma' ? 0.95 : 0.35}
                  strokeWidth={activeCorridor.id === 'trauma' ? 2.4 : 1.5}
                />
                <path
                  className="js-net-route"
                  d="M 352 64 L 220 120"
                  fill="none"
                  stroke="#243B50"
                  strokeOpacity={activeCorridor.id === 'cold' ? 0.95 : 0.35}
                  strokeWidth={activeCorridor.id === 'cold' ? 2.4 : 1.5}
                />
                <path
                  className="js-net-route"
                  d="M 110 184 L 220 120"
                  fill="none"
                  stroke="#243B50"
                  strokeOpacity="0.3"
                  strokeWidth="1.4"
                />
                <path
                  className="js-net-route"
                  d="M 220 120 L 338 182"
                  fill="none"
                  stroke="#D9A98F"
                  strokeWidth={activeCorridor.id === 'pediatric' ? 2.8 : 2}
                />
                <path
                  className="js-net-route"
                  d="M 96 76 Q 94 132 110 184"
                  fill="none"
                  stroke="#243B50"
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                />
                <path
                  className="js-net-route"
                  d="M 352 64 Q 354 124 338 182"
                  fill="none"
                  stroke="#243B50"
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                />

                {/* Animated Medicine Dispatch Pulse */}
                <circle
                  ref={packetRef}
                  cx={activeCorridor.from.x}
                  cy={activeCorridor.from.y}
                  r="5.5"
                  fill="#D9A98F"
                  stroke="#243B50"
                  strokeWidth="1.5"
                />

                {/* Central Regional Hub */}
                <g className="js-net-node">
                  <circle cx="220" cy="120" r="27" fill="#DCEAF2" stroke="#243B50" strokeWidth="1.75" />
                  <text x="220" y="123" textAnchor="middle" className="fill-[#243B50] font-display text-[10px] font-bold">
                    CENTRAL
                  </text>
                </g>

                {/* Satellite Nodes */}
                <g className="js-net-node">
                  <rect
                    x="44"
                    y="54"
                    width="104"
                    height="36"
                    rx="5"
                    fill="#FCFDFB"
                    stroke="#243B50"
                    strokeWidth={activeCorridor.id === 'trauma' ? 2 : 1.3}
                  />
                  <text x="96" y="76" textAnchor="middle" className="fill-[#243B50] font-sans text-[10px] font-medium">
                    West Trauma
                  </text>
                </g>

                <g className="js-net-node">
                  <rect
                    x="298"
                    y="46"
                    width="108"
                    height="36"
                    rx="5"
                    fill="#E9E3F2"
                    stroke="#243B50"
                    strokeWidth={activeCorridor.id === 'cold' ? 2 : 1.3}
                  />
                  <text x="352" y="68" textAnchor="middle" className="fill-[#243B50] font-sans text-[10px] font-medium">
                    Cold-Chain Depot
                  </text>
                </g>

                <g className="js-net-node">
                  <rect x="52" y="166" width="116" height="36" rx="5" fill="#DDECE8" stroke="#243B50" strokeWidth="1.3" />
                  <text x="110" y="188" textAnchor="middle" className="fill-[#243B50] font-sans text-[10px] font-medium">
                    Community Wing
                  </text>
                </g>

                <g className="js-net-node">
                  <rect
                    x="282"
                    y="164"
                    width="114"
                    height="36"
                    rx="5"
                    fill="#D9A98F"
                    fillOpacity="0.4"
                    stroke="#243B50"
                    strokeWidth={activeCorridor.id === 'pediatric' ? 2 : 1.3}
                  />
                  <text x="339" y="186" textAnchor="middle" className="fill-[#243B50] font-sans text-[10px] font-medium">
                    Pediatric Wing
                  </text>
                </g>
              </svg>

              <p className="mt-3 border-t border-[#243B50]/10 pt-3 font-sans text-xs text-[#243B50]/75">
                {activeCorridor.detail}
              </p>
            </div>
          </div>

          {/* Right Editorial Narrative + Corridor Selector */}
          <div className="space-y-6 lg:col-span-6 lg:pl-6">
            <div className="js-net-copy">
              <Tag tone="neutral">01 · Regional Supply Network</Tag>
            </div>

            <h2
              id="network-heading"
              className="js-net-copy font-display text-[clamp(2rem,1.35rem+2.4vw,3.45rem)] font-bold leading-[1.07] tracking-[-0.03em] text-[#243B50]"
            >
              Isolated hospital silos become one living clinical mesh.
            </h2>

            <p className="js-net-copy max-w-[54ch] font-sans text-base leading-[1.7] text-[#243B50]/80">
              When one pharmacy carries surplus vials while an ICU two districts away runs thin,
              manual spreadsheets cost critical hours. MediFlow AI links central vaults, cold-chain
              depots, and ward dispensaries into synchronized corridors.
            </p>

            {/* Interactive Corridor Inspector */}
            <div className="js-net-copy space-y-2 border-t border-[#243B50]/15 pt-5">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#243B50]/65">
                Inspect Active Corridors
              </p>
              <div className="flex flex-wrap gap-2 pt-1" role="tablist" aria-label="Supply corridors">
                {CORRIDORS.map((corridor, idx) => {
                  const selected = idx === activeCorridorIdx
                  return (
                    <button
                      key={corridor.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveCorridorIdx(idx)}
                      className={`rounded-[5px] border px-3.5 py-2 font-display text-xs font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#243B50] bg-[#243B50] text-[#F7F8F4]'
                          : 'border-[#243B50]/20 bg-[#F7F8F4] text-[#243B50] hover:border-[#243B50]'
                      }`}
                    >
                      {corridor.label}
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
