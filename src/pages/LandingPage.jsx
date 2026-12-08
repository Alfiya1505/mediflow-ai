import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { HeroLaptop3D } from '../components/showcase/HeroLaptop3D'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Layout'
import { Tag } from '../components/ui/Tag'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function LandingPage() {
  const rootRef = useRef(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (prefersReduced || !rootRef.current) return undefined

    const ctx = gsap.context(() => {
      gsap.from('.js-hero-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })

      gsap.utils.toArray('.js-scroll-band').forEach((band) => {
        gsap.from(band, {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: band,
            start: 'top 86%',
            once: true,
          },
        })
      })
    }, rootRef)

    return () => ctx.revert()
  }, [prefersReduced])

  return (
    <div ref={rootRef}>
      {/* =====================================================================
          SECTION 1 — HERO: Warm Off-White (#F7F8F4) + Powder Blue (#DCEAF2)
          ===================================================================== */}
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className="relative overflow-hidden bg-[#F7F8F4] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
      >
        {/* Asymmetrical Powder Blue & Sage Architectural Framing */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] border-l border-[#243B50]/10 bg-[#DCEAF2]/70 lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 hidden h-28 w-[34%] border-t border-l border-[#243B50]/10 bg-[#DDECE8]/85 lg:block"
        />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Editorial Narrative (Cols 1-6) */}
            <div className="space-y-6 lg:col-span-6">
              <div className="js-hero-reveal flex flex-wrap items-center gap-3">
                <Tag tone="peach">Clinical Supply Intelligence</Tag>
                <span className="font-sans text-xs font-medium text-[#243B50]/65">
                  Regional Hospital Pharmacy Mesh
                </span>
              </div>

              <h1
                id="hero-heading"
                className="js-hero-reveal font-display text-[clamp(2.5rem,1.45rem+3.8vw,4.9rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#243B50]"
              >
                Every hospital connected.{' '}
                <span className="font-medium text-[#243B50]/75">
                  Zero critical shortages.
                </span>
              </h1>

              <p className="js-hero-reveal max-w-[52ch] font-sans text-base leading-[1.68] text-[#243B50]/80 sm:text-lg">
                MediFlow AI unifies regional hospital pharmacies into one predictive supply
                network—spotting depletion risk early, preventing batch expiry waste, and routing
                essential medicines before wards run low.
              </p>

              <div className="js-hero-reveal flex flex-wrap items-center gap-3.5 pt-1">
                <Button href="#network" variant="primary" size="lg">
                  <span>Explore Supply Network</span>
                  <ArrowDown className="size-4" aria-hidden="true" />
                </Button>
                <Button href="#intelligence" variant="secondary" size="lg">
                  <span>How Forecasting Works</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </div>

              {/* Compact Typographic Anchor Strip */}
              <div className="js-hero-reveal grid grid-cols-3 gap-4 border-t border-[#243B50]/14 pt-6">
                <div>
                  <p className="font-display text-xl font-bold tracking-tight text-[#243B50] sm:text-2xl">
                    Multi-Site
                  </p>
                  <p className="mt-0.5 font-sans text-xs text-[#243B50]/70">
                    Connected hospital vaults
                  </p>
                </div>
                <div className="border-l border-[#243B50]/14 pl-4">
                  <p className="font-display text-xl font-bold tracking-tight text-[#243B50] sm:text-2xl">
                    Predictive
                  </p>
                  <p className="mt-0.5 font-sans text-xs text-[#243B50]/70">
                    Early depletion signals
                  </p>
                </div>
                <div className="border-l border-[#243B50]/14 pl-4">
                  <p className="font-display text-xl font-bold tracking-tight text-[#243B50] sm:text-2xl">
                    FEFO-First
                  </p>
                  <p className="mt-0.5 font-sans text-xs text-[#243B50]/70">
                    Zero-waste redistribution
                  </p>
                </div>
              </div>
            </div>

            {/* Right Cinematic 3D Laptop Showcase (Cols 7-12) */}
            <div className="js-hero-reveal lg:col-span-6">
              <div className="relative rounded-[10px] border border-[#243B50]/12 bg-[#DCEAF2]/65 p-3 sm:p-5 lg:border-0 lg:bg-transparent lg:p-0">
                <HeroLaptop3D />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          SECTION 2 — SUPPLY NETWORK: Muted Sage (#DDECE8)
          ===================================================================== */}
      <section
        id="network"
        aria-labelledby="network-heading"
        className="border-y border-[#243B50]/12 bg-[#DDECE8] py-16 sm:py-24"
      >
        <Container className="js-scroll-band">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Custom Hospital Network Graphic (Cols 1-6) */}
            <div className="lg:col-span-6">
              <div className="rounded-[8px] border border-[#243B50]/15 bg-[#F7F8F4] p-6 shadow-[0_18px_40px_-24px_rgba(36,59,80,0.2)] sm:p-8">
                <div className="flex items-center justify-between border-b border-[#243B50]/10 pb-3">
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#243B50]/70">
                    Inter-Hospital Topology
                  </span>
                  <Tag tone="powder">Live Mesh Concept</Tag>
                </div>

                <svg
                  viewBox="0 0 440 240"
                  className="mt-5 h-auto w-full"
                  role="img"
                  aria-label="Diagram of connected hospitals exchanging critical medicine inventory"
                >
                  {/* Structural concentric hospital range rings */}
                  <circle cx="220" cy="120" r="92" fill="none" stroke="#243B50" strokeOpacity="0.1" strokeDasharray="4 4" />
                  <circle cx="220" cy="120" r="52" fill="none" stroke="#243B50" strokeOpacity="0.12" />

                  {/* Connection routes */}
                  <path d="M 96 76 L 220 120 L 352 64" fill="none" stroke="#243B50" strokeWidth="1.75" />
                  <path d="M 110 184 L 220 120 L 338 182" fill="none" stroke="#D9A98F" strokeWidth="2.2" />
                  <path d="M 96 76 Q 94 132 110 184" fill="none" stroke="#243B50" strokeOpacity="0.35" strokeDasharray="3 4" />
                  <path d="M 352 64 Q 354 124 338 182" fill="none" stroke="#243B50" strokeOpacity="0.35" strokeDasharray="3 4" />

                  {/* Central Regional Hub */}
                  <circle cx="220" cy="120" r="26" fill="#DCEAF2" stroke="#243B50" strokeWidth="1.75" />
                  <text x="220" y="123" textAnchor="middle" className="fill-[#243B50] font-display text-[10px] font-bold">
                    CENTRAL
                  </text>

                  {/* Satellite Hospital Nodes */}
                  <g>
                    <rect x="44" y="54" width="104" height="36" rx="5" fill="#FCFDFB" stroke="#243B50" strokeWidth="1.3" />
                    <text x="96" y="76" textAnchor="middle" className="fill-[#243B50] font-sans text-[10px] font-medium">
                      Trauma &amp; ICU
                    </text>
                  </g>

                  <g>
                    <rect x="298" y="46" width="108" height="36" rx="5" fill="#E9E3F2" stroke="#243B50" strokeWidth="1.3" />
                    <text x="352" y="68" textAnchor="middle" className="fill-[#243B50] font-sans text-[10px] font-medium">
                      Cold-Chain Depot
                    </text>
                  </g>

                  <g>
                    <rect x="52" y="166" width="116" height="36" rx="5" fill="#DDECE8" stroke="#243B50" strokeWidth="1.3" />
                    <text x="110" y="188" textAnchor="middle" className="fill-[#243B50] font-sans text-[10px] font-medium">
                      Community Wing
                    </text>
                  </g>

                  <g>
                    <rect x="282" y="164" width="114" height="36" rx="5" fill="#D9A98F" fillOpacity="0.38" stroke="#243B50" strokeWidth="1.3" />
                    <text x="339" y="186" textAnchor="middle" className="fill-[#243B50] font-sans text-[10px] font-medium">
                      Pediatric Deficit
                    </text>
                  </g>
                </svg>
              </div>
            </div>

            {/* Editorial Copy (Cols 7-12) */}
            <div className="space-y-5 lg:col-span-6 lg:pl-6">
              <Tag tone="neutral">01 · Connected Pharmacy Network</Tag>

              <h2
                id="network-heading"
                className="font-display text-[clamp(2rem,1.35rem+2.3vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#243B50]"
              >
                Isolated hospital silos become one resilient clinical mesh.
              </h2>

              <p className="max-w-[54ch] font-sans text-base leading-[1.7] text-[#243B50]/80">
                When one pharmacy carries surplus stock while another faces an ICU shortage two
                districts away, manual phone calls cost hours. MediFlow AI links central vaults,
                cold-chain storage, and ward dispensaries into a continuous shared view.
              </p>

              <div className="grid grid-cols-1 gap-4 border-t border-[#243B50]/15 pt-5 sm:grid-cols-2">
                <div>
                  <h3 className="font-display text-sm font-bold text-[#243B50]">
                    Vault-to-Ward Visibility
                  </h3>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-[#243B50]/75">
                    Track refrigerated biologics, antibiotics, and emergency vials across every
                    participating facility.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#243B50]">
                    Corridor-Aware Routing
                  </h3>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-[#243B50]/75">
                    Pair surplus nodes with deficit wards based on courier distance and thermal
                    handling constraints.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          SECTION 3 — PREDICTIVE INTELLIGENCE: Deep Charcoal Navy (#243B50)
          ===================================================================== */}
      <section
        id="intelligence"
        aria-labelledby="intelligence-heading"
        className="bg-[#243B50] py-16 text-[#F7F8F4] sm:py-24"
      >
        <Container className="js-scroll-band">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#D9A98F]">
                <span className="size-2 rounded-full bg-[#D9A98F]" aria-hidden="true" />
                02 · Intelligent Inventory &amp; Forecasting
              </span>

              <h2
                id="intelligence-heading"
                className="font-display text-[clamp(2.1rem,1.4rem+2.6vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F7F8F4]"
              >
                Anticipate depletion{' '}
                <span className="text-[#DCEAF2]">before emergency orders begin.</span>
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="font-sans text-base leading-[1.68] text-[#DCEAF2]/85">
                By reading ward burn velocity alongside supplier lead times, MediFlow AI surfaces
                runway pressure days in advance—giving pharmacy directors calm time to act.
              </p>
            </div>
          </div>

          {/* Structured Horizon Graphic + 3-Column Editorial Strip */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-[8px] border border-[#F7F8F4]/15 bg-[#1B2E40] p-6 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[#F7F8F4]/12 pb-3">
                <span className="font-display text-xs font-semibold uppercase tracking-wider text-[#DDECE8]">
                  Supply Runway Horizon
                </span>
                <span className="font-sans text-xs text-[#D9A98F]">
                  Intervention Threshold
                </span>
              </div>

              <svg
                viewBox="0 0 460 160"
                className="mt-5 h-auto w-full"
                role="img"
                aria-label="Predictive supply curve showing early intervention before crossing safety floor"
              >
                <line x1="20" y1="36" x2="440" y2="36" stroke="#F7F8F4" strokeOpacity="0.1" />
                <line x1="20" y1="98" x2="440" y2="98" stroke="#D9A98F" strokeWidth="1.5" strokeDasharray="5 4" />
                <line x1="20" y1="136" x2="440" y2="136" stroke="#F7F8F4" strokeOpacity="0.1" />

                <path
                  d="M 24 44 C 110 42, 165 68, 225 88 C 280 105, 345 52, 436 42"
                  fill="none"
                  stroke="#DDECE8"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M 24 88 C 115 84, 175 78, 235 64 C 300 50, 365 72, 436 74"
                  fill="none"
                  stroke="#DCEAF2"
                  strokeOpacity="0.65"
                  strokeWidth="2"
                />

                <circle cx="225" cy="88" r="5" fill="#D9A98F" />
                <text x="236" y="91" className="fill-[#D9A98F] font-sans text-[10px] font-medium">
                  Early Transfer Triggered
                </text>
                <text x="436" y="114" textAnchor="end" className="fill-[#D9A98F] font-sans text-[9.5px]">
                  Clinical Safety Floor
                </text>
              </svg>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="rounded-[8px] border border-[#F7F8F4]/14 bg-[#2C465E] p-5">
                <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#DDECE8]">
                  Runway Detection
                </p>
                <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#F7F8F4]/85">
                  Continuous burn-rate modeling highlights critical ICU medicines approaching safety
                  thresholds.
                </p>
              </div>
              <div className="rounded-[8px] border border-[#F7F8F4]/14 bg-[#2C465E] p-5">
                <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#E9E3F2]">
                  Expiry Surveillance
                </p>
                <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#F7F8F4]/85">
                  Flags slow-moving batches weeks ahead of expiration so stock is consumed, not
                  discarded.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          SECTION 4 — REDISTRIBUTION & ACTION: Soft Lavender (#E9E3F2) + Off-White
          ===================================================================== */}
      <section
        id="redistribution"
        aria-labelledby="redistribution-heading"
        className="bg-[#E9E3F2] py-16 sm:py-24"
      >
        <Container className="js-scroll-band">
          <div className="grid grid-cols-1 items-center gap-10 rounded-[10px] border border-[#243B50]/14 bg-[#F7F8F4] p-7 shadow-[0_20px_50px_-28px_rgba(36,59,80,0.22)] sm:p-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <Tag tone="lavender">03 · Smart Medicine Redistribution</Tag>
              <h2
                id="redistribution-heading"
                className="font-display text-[clamp(1.85rem,1.3rem+2vw,3rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#243B50]"
              >
                Surplus in one clinic becomes resilience across the region.
              </h2>
              <p className="max-w-[54ch] font-sans text-base leading-[1.68] text-[#243B50]/78">
                Every redistribution recommendation balances expiry urgency, cold-chain integrity,
                and procurement lead time—structured for pharmacy teams to review and dispatch with
                confidence.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <div className="w-full rounded-[6px] border border-[#243B50]/12 bg-[#DDECE8]/65 p-5">
                <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#243B50]/70">
                  Next Build Stage
                </p>
                <p className="mt-1.5 font-sans text-sm text-[#243B50]/85">
                  Full GSAP ScrollTrigger camera choreography and interactive MediFlow modules plug
                  directly into this foundation.
                </p>
                <div className="mt-4">
                  <Button href="#hero" variant="primary" size="md">
                    <span>Back to Hero Showcase</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
