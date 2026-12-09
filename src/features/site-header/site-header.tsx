import { useEffect, useState } from 'react'
import { WhatsAppLink } from '@/components/whatsapp-link'
import { nav, ui } from '@/content/site'
import { MobileMenu } from '@/features/site-header/mobile-menu'
import { cn } from '@/lib/utils'

/** Barra fixa: logo, âncoras das seções (a partir do tablet) e o botão principal. */
export function SiteHeader() {
  const scrolled = useScrolledPast(24)

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-(--z-header) h-(--header-height) border-b transition-[background-color,border-color] duration-(--duration-base)',
        scrolled ? 'border-cream/10 bg-ink/85 backdrop-blur-md' : 'border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#inicio"
          aria-label={ui.homeLabel}
          className="inline-flex min-h-11 shrink-0 items-center rounded-md"
        >
          <img src="/images/logo.svg" alt="" width={600} height={100} className="h-6 w-auto sm:h-7" />
        </a>

        <nav aria-label={ui.mainNavLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex h-11 items-center rounded-full px-4 text-sm font-semibold text-mist transition-colors duration-(--duration-fast) hover:text-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppLink cta={nav.cta} size="md" className="hidden sm:inline-flex" />
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}

function useScrolledPast(offset: number) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > offset)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [offset])
  return scrolled
}
