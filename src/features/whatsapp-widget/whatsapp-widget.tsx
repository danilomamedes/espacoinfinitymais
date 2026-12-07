import { AnimatePresence, m } from 'motion/react'
import { MessageCircle, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { ResponsiveImage } from '@/components/responsive-image'
import { WhatsAppLink } from '@/components/whatsapp-link'
import { whatsappWidget } from '@/content/site'
import { duration, easeOut } from '@/lib/motion'
import { cn } from '@/lib/utils'

/**
 * Botão flutuante do WhatsApp com o balão de boas-vindas. Feito no próprio código (sem plugin).
 * Não é modal: não trava a rolagem; fecha com Esc, com clique fora ou no X.
 */
export function WhatsAppWidget() {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const titleId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    // Leva o foco para o botão de conversar assim que o balão abre.
    panelRef.current?.querySelector<HTMLElement>('a')?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  return (
    <div
      ref={rootRef}
      data-slot="whatsapp-widget"
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-(--z-float) flex flex-col items-end gap-3 sm:right-6 sm:bottom-6"
    >
      <AnimatePresence>
        {open && (
          <m.div
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-modal="false"
            aria-labelledby={titleId}
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: duration.base, ease: easeOut } }}
            exit={{ opacity: 0, scale: 0.97, y: 4, transition: { duration: duration.fast, ease: easeOut } }}
            className="w-[min(20rem,calc(100vw-2rem))] origin-bottom-right overflow-hidden rounded-2xl border border-cream/10 bg-ink-raised shadow-card"
          >
            <div className="flex items-center gap-3 bg-ink px-4 py-3">
              <ResponsiveImage
                photo={whatsappWidget.avatar}
                sizes="40px"
                className="size-10 rounded-full object-cover"
              />
              <div className="min-w-0 flex-1">
                <p id={titleId} className="leading-tight font-bold text-cream">
                  {whatsappWidget.title}
                </p>
                <p className="text-sm text-slate">{whatsappWidget.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  toggleRef.current?.focus()
                }}
                aria-label={whatsappWidget.closeLabel}
                className="grid size-11 cursor-pointer place-items-center rounded-full text-mist transition-colors hover:bg-cream/10"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4 p-4">
              <div className="max-w-[85%] rounded-xl rounded-tl-sm bg-ink px-4 py-3">
                <p className="text-xs font-semibold text-gold">{whatsappWidget.senderName}</p>
                <p className="text-cream">{whatsappWidget.greeting}</p>
              </div>
              <WhatsAppLink cta={whatsappWidget.cta} variant="whatsapp" size="md" className="w-full" />
            </div>
          </m.div>
        )}
      </AnimatePresence>

      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={open ? whatsappWidget.closeLabel : whatsappWidget.openLabel}
        className={cn(
          'grid size-14 cursor-pointer place-items-center rounded-full bg-whatsapp text-ink shadow-card',
          'transition-transform duration-(--duration-fast) ease-brand hover:scale-105 active:scale-95',
        )}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <m.span
            key={open ? 'close' : 'open'}
            initial={{ opacity: 0, rotate: -45, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 45, scale: 0.6 }}
            transition={{ duration: duration.fast, ease: easeOut }}
            className="grid place-items-center"
          >
            {open ? (
              <X aria-hidden="true" className="size-6" />
            ) : (
              <MessageCircle aria-hidden="true" className="size-7" />
            )}
          </m.span>
        </AnimatePresence>
      </button>
    </div>
  )
}
