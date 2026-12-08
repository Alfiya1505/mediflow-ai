import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Button } from '../ui/Button'
import { Container } from '../ui/Layout'

const NAV_LINKS = [
  { href: '#hero', label: 'Overview' },
  { href: '#network', label: 'Supply Network' },
  { href: '#intelligence', label: 'Forecasting' },
  { href: '#expiry', label: 'Expiry' },
  { href: '#redistribution', label: 'Redistribution' },
]

function BrandMark() {
  return (
    <a
      href="#top"
      className="inline-flex items-center gap-3 font-display text-lg font-bold tracking-[-0.025em] text-[#243B50]"
    >
      <span
        aria-hidden="true"
        className="flex size-8 items-center justify-center rounded-[6px] border border-[#243B50]/20 bg-[#DDECE8]"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none">
          <path
            d="M3 13h4.5l2.5-6 4 10 2.5-4H21"
            stroke="#243B50"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20.5" cy="13" r="1.75" fill="#D9A98F" />
        </svg>
      </span>
      <span>
        MediFlow <span className="font-semibold text-[#243B50]/65">AI</span>
      </span>
    </a>
  )
}

export function SiteHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const drawerId = useId()
  const dialogRef = useRef(null)
  const scrollerRef = useRef(null)
  const sheetRef = useRef(null)

  const closeDrawer = useCallback(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' })
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    const scroller = scrollerRef.current
    const sheet = sheetRef.current
    if (!dialog || !scroller || !sheet) return undefined

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320)
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1)
        if (!entry) return
        if (entry.intersectionRatio < visibleThreshold && dialog.open) {
          dialog.close()
          setDrawerOpen(false)
        }
        if (entry.intersectionRatio >= 0.99) {
          setDrawerOpen(true)
        }
      },
      { root: dialog, threshold: [visibleThreshold, 0.99] },
    )
    observer.observe(sheet)

    let cleanupScroll = () => {}
    if (!CSS.supports('animation-timeline: scroll()')) {
      const handleScroll = () => {
        const width = sheet.offsetWidth || 1
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width))
        dialog.style.setProperty('--drawer-backdrop', String(ratio))
      }
      scroller.addEventListener('scroll', handleScroll, { passive: true })
      cleanupScroll = () => scroller.removeEventListener('scroll', handleScroll)
    }

    const handleCancel = (event) => {
      if (event.cancelable) {
        event.preventDefault()
        closeDrawer()
      } else {
        setDrawerOpen(false)
      }
    }

    dialog.addEventListener('cancel', handleCancel)

    return () => {
      observer.disconnect()
      cleanupScroll()
      dialog.removeEventListener('cancel', handleCancel)
    }
  }, [closeDrawer])

  useEffect(() => {
    const dialog = dialogRef.current
    const scroller = scrollerRef.current
    if (!dialog || !scroller) return

    let cancelled = false

    async function syncOpen() {
      if (drawerOpen && !dialog.open) {
        dialog.showModal()
        if (!CSS.supports('scroll-initial-target', 'nearest')) {
          scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' })
          await new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          )
        }
        if (!cancelled) {
          scroller.scrollTo({ left: 0, behavior: 'auto' })
        }
      } else if (!drawerOpen && dialog.open) {
        closeDrawer()
      }
    }

    syncOpen()

    return () => {
      cancelled = true
    }
  }, [drawerOpen, closeDrawer])

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[#243B50]/12 bg-[#F7F8F4]/95 backdrop-blur-sm">
        <Container className="flex min-h-[4.5rem] items-center justify-between gap-6">
          <BrandMark />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group relative py-1 font-sans text-sm font-medium text-[#243B50]/75 transition-colors hover:text-[#243B50]"
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#243B50] transition-transform duration-200 group-hover:scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Button
              href="#network"
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
            >
              <span>Explore Network</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls={drawerId}
              className="flex size-10 items-center justify-center rounded-[6px] border border-[#243B50]/20 bg-[#FCFDFB] text-[#243B50] transition-colors hover:border-[#243B50] lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <dialog
        ref={dialogRef}
        id={drawerId}
        aria-label="Navigation drawer"
        onClick={(event) => {
          if (sheetRef.current && !sheetRef.current.contains(event.target)) {
            closeDrawer()
          }
        }}
        className="mf-drawer lg:hidden"
      >
        <div ref={scrollerRef} className="mf-drawer-scroller">
          <div ref={sheetRef} className="mf-drawer-sheet p-5">
            <div className="flex items-center justify-between border-b border-[#243B50]/12 pb-4">
              <BrandMark />
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close menu"
                autoFocus
                className="flex size-9 items-center justify-center rounded-[6px] border border-[#243B50]/20 bg-[#FCFDFB] text-[#243B50]"
              >
                <X className="size-4.5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="py-6">
              <ul className="space-y-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={closeDrawer}
                      className="block rounded-[6px] px-3 py-3 font-display text-lg font-semibold text-[#243B50] transition-colors hover:bg-[#DDECE8]/65"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-[#243B50]/12 pt-4">
              <Button href="#network" onClick={closeDrawer} className="w-full">
                <span>Explore Network</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}
