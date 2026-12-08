import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { AnimatePresence, motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const SCREEN_STATES = [
  {
    id: 'sync',
    badge: 'Network Active',
    badgeBg: 'bg-[#DDECE8]',
    focusNode: 'central',
    corridorText: 'Cold-Chain Corridor',
    corridorStatus: 'Equilibrium Active',
    postureTitle: 'Balanced Stock',
    postureBar: '82%',
    fefoTitle: 'Surplus Match',
    fefoDesc: 'Near-expiry lots mapped ahead of ward deficit',
    footerTag: '14 Vaults Synced',
  },
  {
    id: 'alert',
    badge: 'Runway Watch',
    badgeBg: 'bg-[#D9A98F]/45',
    focusNode: 'east',
    corridorText: 'East Pediatric ICU',
    corridorStatus: '34h Norepinephrine Runway',
    postureTitle: 'Buffer Alert',
    postureBar: '48%',
    fefoTitle: '120 Vials Ready',
    fefoDesc: 'Surplus verified at Central Hub vault #02',
    footerTag: 'Depletion Signal',
  },
  {
    id: 'dispatch',
    badge: 'Transfer Active',
    badgeBg: 'bg-[#DCEAF2]',
    focusNode: 'west',
    corridorText: 'Central → East Corridor',
    corridorStatus: '+120 Vials Dispatched',
    postureTitle: 'Margin Restored',
    postureBar: '92%',
    fefoTitle: '3.6°C Verified',
    fefoDesc: 'Courier ETA 1h 45m · thermal seal intact',
    footerTag: 'FEFO Route Locked',
  },
]

/**
 * Cinematic 3D laptop hardware stage for the MediFlow AI hero.
 * Preserves the hardware silhouette and color identity while adding
 * camera-like entrance motion, gentle floating depth, pointer tilt,
 * and meaningful cycling telemetry inside the display.
 */
export function HeroLaptop3D() {
  const stageRef = useRef(null)
  const rigRef = useRef(null)
  const shadowRef = useRef(null)
  const sheenRef = useRef(null)
  const floatTweenRef = useRef(null)
  const shadowTweenRef = useRef(null)
  const [stateIdx, setStateIdx] = useState(0)
  const prefersReduced = useReducedMotion()

  const activeScreen = SCREEN_STATES[stateIdx]

  useEffect(() => {
    if (prefersReduced || !rigRef.current) return undefined

    const ctx = gsap.context(() => {
      const rig = rigRef.current
      const shadow = shadowRef.current

      const entrance = gsap.timeline()
      entrance.fromTo(
        rig,
        {
          y: 34,
          opacity: 0,
          scale: 0.92,
          rotateX: 22,
          rotateY: -26,
          rotateZ: -2.8,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          rotateX: 11,
          rotateY: -14,
          rotateZ: -1,
          duration: 1.1,
          ease: 'power3.out',
        },
      )

      if (shadow) {
        entrance.fromTo(
          shadow,
          { scaleX: 0.72, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 1.0, ease: 'power3.out' },
          0,
        )
      }

      entrance.add(() => {
        floatTweenRef.current = gsap.to(rig, {
          y: -6,
          rotateX: 12.2,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
        if (shadow) {
          shadowTweenRef.current = gsap.to(shadow, {
            scaleX: 0.93,
            opacity: 0.78,
            duration: 3.6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })
        }
      })

      // Subtle packet pulse animation along network corridors
      gsap.to('.js-hero-pulse-1', {
        motionPath: false,
        attr: { cx: 256, cy: 68 },
        duration: 2.4,
        repeat: -1,
        ease: 'power1.inOut',
        yoyo: true,
      })
      gsap.to('.js-hero-pulse-2', {
        attr: { cx: 224, cy: 44 },
        duration: 2.8,
        repeat: -1,
        ease: 'sine.inOut',
        yoyo: true,
      })
    }, stageRef)

    return () => {
      floatTweenRef.current = null
      shadowTweenRef.current = null
      ctx.revert()
    }
  }, [prefersReduced])

  useEffect(() => {
    if (prefersReduced) return undefined
    const timer = window.setInterval(() => {
      setStateIdx((prev) => (prev + 1) % SCREEN_STATES.length)
    }, 4000)
    return () => window.clearInterval(timer)
  }, [prefersReduced])

  const handlePointerMove = (event) => {
    if (prefersReduced || !stageRef.current || !rigRef.current) return
    floatTweenRef.current?.pause()
    shadowTweenRef.current?.pause()

    const rect = stageRef.current.getBoundingClientRect()
    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5

    gsap.to(rigRef.current, {
      rotateY: -14 + nx * 11,
      rotateX: 11 - ny * 7.5,
      y: -3,
      duration: 0.5,
      ease: 'power2.out',
    })

    if (shadowRef.current) {
      gsap.to(shadowRef.current, {
        x: nx * -16,
        scaleX: 0.97,
        duration: 0.5,
        ease: 'power2.out',
      })
    }

    if (sheenRef.current) {
      gsap.to(sheenRef.current, {
        x: nx * 24,
        opacity: 0.85 + ny * 0.25,
        duration: 0.5,
        ease: 'power2.out',
      })
    }
  }

  const handlePointerLeave = () => {
    if (prefersReduced || !rigRef.current) return
    gsap.to(rigRef.current, {
      rotateY: -14,
      rotateX: 11,
      y: 0,
      duration: 0.7,
      ease: 'power3.out',
      onComplete: () => {
        floatTweenRef.current?.play()
        shadowTweenRef.current?.play()
      },
    })
    if (shadowRef.current) {
      gsap.to(shadowRef.current, {
        x: 0,
        scaleX: 1,
        duration: 0.7,
        ease: 'power3.out',
      })
    }
    if (sheenRef.current) {
      gsap.to(sheenRef.current, {
        x: 0,
        opacity: 1,
        duration: 0.7,
        ease: 'power3.out',
      })
    }
  }

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="mf-laptop-perspective relative flex w-full items-center justify-center py-4 sm:py-8"
    >
      {/* Natural Studio Floor Contact Shadow */}
      <div
        ref={shadowRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 left-1/2 h-10 w-[78%] -translate-x-1/2 rounded-full blur-xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(36, 59, 80, 0.28) 0%, rgba(36, 59, 80, 0.08) 58%, transparent 80%)',
        }}
      />

      {/* 3D Laptop Camera Rig */}
      <div
        ref={rigRef}
        className="mf-preserve-3d relative w-full max-w-[36rem] will-change-transform"
        style={{
          transform: 'rotateX(11deg) rotateY(-14deg) rotateZ(-1deg)',
        }}
      >
        {/* Display Lid */}
        <div className="mf-preserve-3d relative rounded-t-[14px] border border-[#243B50]/25 bg-[#E6E8E3] p-[9px] shadow-[0_26px_48px_-22px_rgba(36,59,80,0.34),inset_0_1px_0_rgba(255,255,255,0.85)] sm:p-[11px]">
          {/* Rear thickness lip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-t-[14px] border border-[#243B50]/20 bg-[#CFD3CC]"
            style={{ transform: 'translateZ(-5px)' }}
          />

          {/* Matte Deep Navy-Charcoal Bezel */}
          <div className="relative overflow-hidden rounded-[8px] border border-[#1B2D3E] bg-[#1E3144] p-[7px] sm:p-[9px]">
            <div className="mb-1.5 flex justify-center" aria-hidden="true">
              <span className="size-1.5 rounded-full bg-[#354E66]" />
            </div>

            {/* 16:10 MediFlow Screen Surface */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#F7F8F4] text-[#243B50]">
              {/* Screen Header */}
              <div className="flex items-center justify-between border-b border-[#243B50]/12 bg-[#FCFDFB] px-3.5 py-2">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-[#D9A98F]" aria-hidden="true" />
                  <span className="font-display text-[11px] font-bold tracking-tight text-[#243B50]">
                    MediFlow AI
                  </span>
                  <span className="hidden text-[10px] text-[#243B50]/50 sm:inline">
                    · {activeScreen.footerTag}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {SCREEN_STATES.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setStateIdx(idx)}
                      aria-label={`Preview ${item.badge} state`}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === stateIdx ? 'w-4 bg-[#243B50]' : 'w-1.5 bg-[#243B50]/25'
                      }`}
                    />
                  ))}
                  <span
                    className={`ml-1 rounded-[3px] border border-[#243B50]/12 px-2 py-0.5 font-display text-[9px] font-semibold uppercase tracking-wider text-[#243B50] transition-colors ${activeScreen.badgeBg}`}
                  >
                    {activeScreen.badge}
                  </span>
                </div>
              </div>

              {/* Screen Split Visual Composition */}
              <div className="grid h-[calc(100%-2.15rem)] grid-cols-12 gap-2.5 p-3 sm:p-3.5">
                {/* Custom SVG Connected Hospital Topology */}
                <div className="col-span-8 flex flex-col justify-between rounded-[4px] border border-[#243B50]/10 bg-[#FCFDFB] p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[10px] font-semibold uppercase tracking-wider text-[#243B50]/70">
                      Regional Hospital Connections
                    </span>
                    <span className="font-sans text-[9px] text-[#243B50]/55">
                      Corridor Sync
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 320 145"
                    className="my-1 h-auto w-full"
                    role="img"
                    aria-label="Animated illustration of interconnected hospital pharmacies sharing medicine supply routes"
                  >
                    {/* Subtle architectural grid lines */}
                    <line x1="20" y1="36" x2="300" y2="36" stroke="#243B50" strokeOpacity="0.06" />
                    <line x1="20" y1="76" x2="300" y2="76" stroke="#243B50" strokeOpacity="0.06" />
                    <line x1="20" y1="116" x2="300" y2="116" stroke="#243B50" strokeOpacity="0.06" />

                    {/* Transfer Arcs */}
                    <path
                      d="M 68 48 Q 145 14 224 44"
                      fill="none"
                      stroke="#243B50"
                      strokeOpacity={activeScreen.focusNode === 'central' ? 0.55 : 0.25}
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />
                    <path
                      d="M 68 48 Q 112 96 164 106"
                      fill="none"
                      stroke="#243B50"
                      strokeWidth={activeScreen.focusNode === 'west' ? 2.2 : 1.6}
                    />
                    <path
                      d="M 164 106 Q 224 98 256 68"
                      fill="none"
                      stroke="#D9A98F"
                      strokeWidth={activeScreen.focusNode === 'east' ? 2.6 : 1.9}
                    />
                    <path
                      d="M 224 44 L 256 68"
                      fill="none"
                      stroke="#243B50"
                      strokeOpacity="0.3"
                      strokeWidth="1.4"
                    />

                    {/* Animated dispatch pulse tokens */}
                    <circle
                      className="js-hero-pulse-1"
                      cx="164"
                      cy="106"
                      r="3.2"
                      fill="#243B50"
                    />
                    <circle
                      className="js-hero-pulse-2"
                      cx="68"
                      cy="48"
                      r="2.8"
                      fill="#D9A98F"
                    />

                    {/* Hospital Nodes */}
                    <g>
                      <circle
                        cx="68"
                        cy="48"
                        r={activeScreen.focusNode === 'central' ? 17 : 15}
                        fill="#DDECE8"
                        stroke="#243B50"
                        strokeWidth={activeScreen.focusNode === 'central' ? 2 : 1.3}
                      />
                      <circle cx="68" cy="48" r="4" fill="#243B50" />
                      <text x="68" y="75" textAnchor="middle" className="fill-[#243B50] font-sans text-[8.5px] font-medium">
                        Central Hub
                      </text>
                    </g>

                    <g>
                      <circle cx="224" cy="44" r="13" fill="#DCEAF2" stroke="#243B50" strokeWidth="1.3" />
                      <circle cx="224" cy="44" r="3.5" fill="#243B50" />
                      <text x="224" y="24" textAnchor="middle" className="fill-[#243B50] font-sans text-[8.5px] font-medium">
                        North ICU
                      </text>
                    </g>

                    <g>
                      <circle
                        cx="164"
                        cy="106"
                        r={activeScreen.focusNode === 'west' ? 16 : 14}
                        fill="#E9E3F2"
                        stroke="#243B50"
                        strokeWidth={activeScreen.focusNode === 'west' ? 2 : 1.3}
                      />
                      <circle cx="164" cy="106" r="3.5" fill="#243B50" />
                      <text x="164" y="131" textAnchor="middle" className="fill-[#243B50] font-sans text-[8.5px] font-medium">
                        West Trauma
                      </text>
                    </g>

                    <g>
                      <circle
                        cx="256"
                        cy="68"
                        r={activeScreen.focusNode === 'east' ? 16.5 : 14}
                        fill="#D9A98F"
                        fillOpacity="0.45"
                        stroke="#243B50"
                        strokeWidth={activeScreen.focusNode === 'east' ? 2 : 1.3}
                      />
                      <circle cx="256" cy="68" r="4" fill="#243B50" />
                      <text x="266" y="93" textAnchor="middle" className="fill-[#243B50] font-sans text-[8.5px] font-medium">
                        East Pediatric
                      </text>
                    </g>
                  </svg>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScreen.id}
                      initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.22 }}
                      className="flex items-center justify-between border-t border-[#243B50]/10 pt-1.5 font-sans text-[9px] text-[#243B50]/70"
                    >
                      <span>{activeScreen.corridorText}</span>
                      <span className="font-medium text-[#243B50]">
                        {activeScreen.corridorStatus}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Right Mini Panel: Supply Balance & Expiry Window */}
                <div className="col-span-4 flex flex-col gap-2">
                  <div className="flex-1 rounded-[4px] border border-[#243B50]/10 bg-[#DDECE8]/75 p-2.5">
                    <p className="font-display text-[9px] font-semibold uppercase tracking-wider text-[#243B50]/70">
                      Supply Posture
                    </p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={activeScreen.postureTitle}
                        initial={prefersReduced ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={prefersReduced ? undefined : { opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-1 font-display text-sm font-bold leading-tight text-[#243B50]"
                      >
                        {activeScreen.postureTitle}
                      </motion.p>
                    </AnimatePresence>
                    <div className="mt-2 h-1.5 w-full rounded-full bg-[#FCFDFB]">
                      <div
                        className="h-full rounded-full bg-[#243B50] transition-[width] duration-500 ease-out"
                        style={{ width: activeScreen.postureBar }}
                      />
                    </div>
                  </div>

                  <div className="flex-1 rounded-[4px] border border-[#243B50]/10 bg-[#DCEAF2]/85 p-2.5">
                    <p className="font-display text-[9px] font-semibold uppercase tracking-wider text-[#243B50]/70">
                      FEFO Window
                    </p>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeScreen.fefoTitle}
                        initial={prefersReduced ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={prefersReduced ? undefined : { opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className="mt-1 font-display text-sm font-bold leading-tight text-[#243B50]">
                          {activeScreen.fefoTitle}
                        </p>
                        <p className="mt-1 font-sans text-[9px] leading-snug text-[#243B50]/75">
                          {activeScreen.fefoDesc}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="rounded-[4px] border border-[#243B50]/10 bg-[#E9E3F2]/85 p-2">
                    <p className="font-display text-[9px] font-semibold text-[#243B50]">
                      AI Decision Layer
                    </p>
                  </div>
                </div>
              </div>

              {/* Subtle Studio Glass Sheen */}
              <div
                ref={sheenRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(118deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.04) 28%, transparent 50%)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Machined Hinge */}
        <div
          aria-hidden="true"
          className="mx-auto h-[7px] w-[96%] rounded-b-sm bg-[#243B50]"
        />

        {/* Angled Keyboard Deck */}
        <div
          aria-hidden="true"
          className="mf-preserve-3d relative mx-auto w-[103%] -translate-x-[1.5%] origin-top rounded-b-[12px] border border-[#243B50]/20 bg-[#E1E4DE] px-6 pt-3 pb-4 shadow-[0_20px_30px_-14px_rgba(36,59,80,0.28)]"
          style={{
            transform: 'rotateX(75deg)',
          }}
        >
          <div className="mx-auto grid max-w-[84%] grid-cols-12 gap-1 rounded-[4px] border border-[#243B50]/12 bg-[#CFD4CD] p-1.5">
            {Array.from({ length: 36 }).map((_, idx) => (
              <div
                key={idx}
                className="h-2.5 rounded-[1.5px] bg-[#243B50]/85"
              />
            ))}
          </div>

          <div className="mx-auto mt-2.5 h-10 w-[34%] rounded-[4px] border border-[#243B50]/15 bg-[#D7DBD4]" />
          <div className="absolute inset-x-4 bottom-0 h-1 rounded-b-full bg-[#B9BFB7]" />
        </div>
      </div>
    </div>
  )
}
