import { useReducedMotion } from 'motion/react'
import { ResponsiveImage } from '@/components/responsive-image'
import { SectionIntro } from '@/components/section-intro'
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
} from '@/components/ui/carousel'
import { WhatsAppLink } from '@/components/whatsapp-link'
import { moments } from '@/content/site'
import { cn } from '@/lib/utils'

/** Momentos: faixa de texto correndo ao fundo e um carrossel em que a foto atual vem à frente. */
export function MomentsSection() {
  const headingId = `${moments.id}-title`
  const reduceMotion = useReducedMotion()

  return (
    <section
      id={moments.id}
      aria-labelledby={headingId}
      className="relative z-10 overflow-hidden bg-ink py-24 sm:py-32"
    >
      <Marquee text={moments.intro.eyebrow} />

      <Carousel
        // Com reduced motion, a troca de foto é praticamente instantânea.
        // Foto atual centralizada; containScroll desligado para cada foto ter sua posição (e seu ponto).
        opts={{ align: 'center', containScroll: false, duration: reduceMotion ? 1 : 28 }}
        aria-label={moments.carouselLabel}
        className="flex flex-col gap-10"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-end md:justify-between">
          <SectionIntro intro={moments.intro} headingId={headingId} />
          <div className="flex shrink-0 items-center gap-6 max-md:hidden">
            <SlideCounter />
            <div className="flex gap-3">
              <CarouselPrevious label={moments.previousLabel} />
              <CarouselNext label={moments.nextLabel} />
            </div>
          </div>
        </div>

        <MomentSlides />

        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center justify-between gap-4">
            <CarouselDots goToLabel={moments.goToLabel} className="-ml-3.5" />
            <div className="flex gap-3 md:hidden">
              <CarouselPrevious label={moments.previousLabel} />
              <CarouselNext label={moments.nextLabel} />
            </div>
          </div>
          <div className="flex flex-col items-start gap-5 md:flex-row md:items-center md:gap-8">
            <p className="max-w-xs text-mist">{moments.closing}</p>
            <WhatsAppLink cta={moments.cta} className="w-full sm:w-auto" />
          </div>
        </div>
      </Carousel>
    </section>
  )
}

function MomentSlides() {
  const { selectedIndex } = useCarousel()
  const total = moments.photos.length
  return (
    <CarouselContent>
      {moments.photos.map((photo, index) => {
        const active = index === selectedIndex
        return (
          <CarouselItem
            key={photo.name}
            aria-label={moments.slideLabel(index + 1, total)}
            className="basis-[86%] sm:basis-[70%] lg:basis-[58%]"
          >
            <div
              className={cn(
                'overflow-hidden rounded-2xl bg-ink-raised transition-[scale,opacity] duration-700 ease-brand',
                active ? 'scale-100 opacity-100' : 'scale-[0.9] opacity-40',
              )}
            >
              <ResponsiveImage
                photo={photo}
                sizes="(min-width: 1280px) 740px, (min-width: 1024px) 58vw, (min-width: 640px) 68vw, 84vw"
                className="aspect-[4/3] w-full object-cover"
                draggable={false}
              />
            </div>
          </CarouselItem>
        )
      })}
    </CarouselContent>
  )
}

/** "01 / 05": a foto atual em destaque, o total discreto. */
function SlideCounter() {
  const { selectedIndex } = useCarousel()
  const pad = (value: number) => String(value).padStart(2, '0')
  return (
    <p aria-hidden="true" className="font-bold tabular-nums">
      <span className="text-3xl text-gold">{pad(selectedIndex + 1)}</span>
      <span className="text-slate"> / {pad(moments.photos.length)}</span>
    </p>
  )
}

/** Faixa decorativa com o selo da seção, enorme e vazada, correndo ao fundo. */
function Marquee({ text }: { text: string }) {
  const items = Array.from({ length: 4 }, (_, index) => index)
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-6 z-0 flex overflow-hidden opacity-[0.07] select-none sm:top-10"
    >
      <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10 whitespace-nowrap">
        {[...items, ...items].map((key, index) => (
          <span
            key={`${key}-${index}`}
            className="flex items-center gap-10 text-[clamp(4rem,10vw,9rem)] font-bold text-cream"
          >
            {text}
            <img src="/images/plus.svg" alt="" width={35} height={35} className="size-[0.5em]" />
          </span>
        ))}
      </div>
    </div>
  )
}
