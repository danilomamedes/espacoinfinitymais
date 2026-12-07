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
} from '@/components/ui/carousel'
import { WhatsAppLink } from '@/components/whatsapp-link'
import { moments } from '@/content/site'

export function MomentsSection() {
  const headingId = `${moments.id}-title`
  const reduceMotion = useReducedMotion()
  const total = moments.photos.length

  return (
    <section id={moments.id} aria-labelledby={headingId} className="overflow-hidden bg-ink py-24 sm:py-32">
      <Carousel
        // Com reduced motion, a troca de foto é praticamente instantânea.
        opts={{ align: 'start', duration: reduceMotion ? 1 : 28 }}
        aria-label={moments.carouselLabel}
        className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-8"
      >
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionIntro intro={moments.intro} headingId={headingId} />
          <div className="flex shrink-0 gap-3 max-md:hidden">
            <CarouselPrevious label={moments.previousLabel} />
            <CarouselNext label={moments.nextLabel} />
          </div>
        </div>

        <CarouselContent>
          {moments.photos.map((photo, index) => (
            <CarouselItem
              key={photo.name}
              aria-label={moments.slideLabel(index + 1, total)}
              className="basis-[88%] sm:basis-[70%] lg:basis-1/2"
            >
              <div className="group overflow-hidden rounded-xl bg-ink-raised">
                <ResponsiveImage
                  photo={photo}
                  sizes="(min-width: 1280px) 624px, (min-width: 1024px) 48vw, (min-width: 640px) 68vw, 86vw"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-brand group-hover:scale-[1.03]"
                  draggable={false}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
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
