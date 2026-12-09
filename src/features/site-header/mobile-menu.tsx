import { AnimatePresence, m } from 'motion/react'
import { useState } from 'react'
import { ArrowUpRight, Camera, X } from 'lucide-react'
import { WhatsAppLink } from '@/components/whatsapp-link'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { business, contact, nav, ui } from '@/content/site'
import { externalLinkProps } from '@/lib/links'
import { duration, easeOut } from '@/lib/motion'

const panelTransition = { duration: 0.45, ease: easeOut } as const

/** Menu hambúrguer animado: botão que se transforma e gaveta editorial com entrada em cascata. */
export function MobileMenu() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="group relative border border-cream/15 bg-ink-raised/60 backdrop-blur-sm hover:border-gold/40 hover:bg-ink-raised lg:hidden"
          aria-label={open ? ui.closeMenuLabel : ui.openMenuLabel}
        >
          <span aria-hidden="true" className="relative flex h-3.5 w-5 flex-col justify-between">
            <m.span
              animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
              transition={{ duration: duration.base, ease: easeOut }}
              className="block h-0.5 w-full origin-center rounded-full bg-cream"
            />
            <m.span
              animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: duration.fast, ease: easeOut }}
              className="block h-0.5 w-3.5 self-end rounded-full bg-gold"
            />
            <m.span
              animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }}
              transition={{ duration: duration.base, ease: easeOut }}
              className="block h-0.5 w-full origin-center rounded-full bg-cream"
            />
          </span>
        </Button>
      </SheetTrigger>

      <AnimatePresence>
        {open && (
          <SheetPortal forceMount>
            <SheetOverlay asChild forceMount>
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: duration.base, ease: easeOut }}
              />
            </SheetOverlay>

            <SheetContent asChild forceMount className="rounded-l-[2rem] sm:rounded-l-[2.5rem]">
              <m.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={panelTransition}
              >
                {/* Brilho e marca d'água sutis ao fundo da gaveta */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
                >
                  <div className="absolute -right-24 -bottom-24 size-80 rounded-full bg-[radial-gradient(closest-side,var(--gold-glow),transparent)]" />
                  <m.img
                    src="/images/infinity-1600.webp"
                    alt=""
                    width={1600}
                    height={664}
                    initial={{ opacity: 0, rotate: -14, scale: 0.9 }}
                    animate={{ opacity: 0.35, rotate: -4, scale: 1 }}
                    exit={{ opacity: 0, rotate: 4 }}
                    transition={{ duration: 0.7, ease: easeOut }}
                    className="absolute right-[-35%] bottom-16 w-[140%] max-w-none"
                  />
                </div>

                <div className="flex items-center justify-between gap-4 border-b border-cream/10 pb-5">
                  <img src="/images/logo.svg" alt="" width={600} height={100} className="h-6 w-auto" />
                  <SheetTitle className="sr-only">{ui.menuTitle}</SheetTitle>
                  <SheetDescription className="sr-only">{ui.menuDescription}</SheetDescription>
                  <SheetClose asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={ui.closeMenuLabel}
                      className="border border-cream/15 bg-ink-raised/60 transition-transform duration-(--duration-base) hover:rotate-90 hover:border-gold/40 hover:text-gold"
                    >
                      <X aria-hidden="true" />
                    </Button>
                  </SheetClose>
                </div>

                <nav aria-label={ui.mainNavLabel} className="my-auto py-8">
                  <ul className="flex flex-col">
                    {nav.links.map((link, index) => (
                      <li key={link.href} className="overflow-hidden border-b border-cream/10">
                        <m.a
                          href={link.href}
                          onClick={() => setOpen(false)}
                          initial={{ y: 28, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: 12, opacity: 0 }}
                          transition={{
                            duration: 0.45,
                            ease: easeOut,
                            delay: 0.08 + index * 0.055,
                          }}
                          className="group flex min-h-16 items-center justify-between gap-4 py-3 text-2xl font-bold text-cream transition-colors duration-(--duration-fast) hover:text-gold sm:text-3xl"
                        >
                          <span className="flex items-baseline gap-4">
                            <span className="text-xs font-semibold text-gold/80 tabular-nums">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="transition-transform duration-(--duration-base) ease-brand group-hover:translate-x-1.5">
                              {link.label}
                            </span>
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-5 text-slate transition-[transform,color] duration-(--duration-base) ease-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold"
                          />
                        </m.a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <m.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 10, opacity: 0 }}
                  transition={{ duration: 0.45, ease: easeOut, delay: 0.28 }}
                  className="mt-auto flex flex-col gap-4 border-t border-cream/10 pt-6"
                >
                  <WhatsAppLink cta={nav.cta} size="lg" className="w-full" />
                  <a
                    href={business.instagram.url}
                    {...externalLinkProps}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold text-mist transition-colors duration-(--duration-fast) hover:text-gold"
                  >
                    <Camera aria-hidden="true" className="size-4" />
                    <span>{business.instagram.handle}</span>
                    <span className="sr-only">
                      {contact.labels.instagram} {ui.newTabSuffix}
                    </span>
                  </a>
                </m.div>
              </m.div>
            </SheetContent>
          </SheetPortal>
        )}
      </AnimatePresence>
    </Sheet>
  )
}
