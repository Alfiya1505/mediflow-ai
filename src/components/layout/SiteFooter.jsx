import { Container } from '../ui/Layout'

export function SiteFooter() {
  return (
    <footer className="border-t border-[#243B50]/15 bg-[#243B50] py-14 text-[#F7F8F4] sm:py-16">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
          <div className="space-y-3 md:col-span-6">
            <p className="font-display text-xl font-bold tracking-[-0.025em] text-[#F7F8F4]">
              MediFlow <span className="font-medium text-[#D9A98F]">AI</span>
            </p>
            <p className="max-w-[46ch] font-sans text-sm leading-relaxed text-[#DCEAF2]/80">
              AI-powered medicine supply intelligence for connected hospital pharmacies—anticipating
              shortages, reducing expiry waste, and coordinating clinical redistribution.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 md:col-span-6 md:justify-end">
            <a
              href="#hero"
              className="font-sans text-sm font-medium text-[#DDECE8]/85 transition-colors hover:text-[#F7F8F4]"
            >
              Overview
            </a>
            <a
              href="#network"
              className="font-sans text-sm font-medium text-[#DDECE8]/85 transition-colors hover:text-[#F7F8F4]"
            >
              Supply Network
            </a>
            <a
              href="#intelligence"
              className="font-sans text-sm font-medium text-[#DDECE8]/85 transition-colors hover:text-[#F7F8F4]"
            >
              Forecasting
            </a>
            <a
              href="#expiry"
              className="font-sans text-sm font-medium text-[#DDECE8]/85 transition-colors hover:text-[#F7F8F4]"
            >
              Expiry
            </a>
            <a
              href="#redistribution"
              className="font-sans text-sm font-medium text-[#DDECE8]/85 transition-colors hover:text-[#F7F8F4]"
            >
              Redistribution
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
