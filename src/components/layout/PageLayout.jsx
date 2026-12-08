import { useLenis } from '../../hooks/useLenis'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

export function PageLayout({ children }) {
  useLenis()

  return (
    <div id="top" className="flex min-h-dvh flex-col bg-[#F7F8F4] text-[#243B50]">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <SiteFooter />
    </div>
  )
}

