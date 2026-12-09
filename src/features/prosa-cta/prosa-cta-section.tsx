import { m, useScroll } from 'motion/react'
import { useRef } from 'react'
import { ParallaxImage } from '@/components/parallax-image'
import { Reveal } from '@/components/reveal'
import { ScrollRevealText } from '@/components/scroll-reveal-text'
import { SectionIntro } from '@/components/section-intro'
import { WhatsAppLink } from '@/components/whatsapp-link'
import { business, prosaCta } from '@/content/site'
import { useScrollTransform } from '@/hooks/use-scroll-transform'
import { phoneUrl } from '@/lib/links'

/**
 * Chamada final. Centralizada de propósito: é o fecho da página, uma única ação. O infinito da
 * marca gira e cresce com a rolagem, como um portal atrás do convite.
 */
export function ProsaCtaSection() {
  const headingId = `${prosaCta.id}-title`
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const infinityRotate = useScrollTransform(scrollYProgress, [0, 1], [-12, 12])
  const infinityScale = useScrollTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.05, 1.3])
  const infinityOpacity = useScrollTransform(scrollYProgress, [0, 0.4, 0.6, 1], [1, 1, 1, 0.4])

  return (
    <section
      ref={ref}
      id={prosaCta.id}
      aria-labelledby={headingId}
      className="relative isolate z-10 flex min-h-[100dvh] items-center overflow-hidden bg-ink py-24 sm:py-32"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <ParallaxImage
          photo={prosaCta.background}
          sizes="100vw"
          strength={12}
          className="h-full w-full"
          imageClassName="opacity-45 grayscale"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--ink-scrim),var(--ink-scrim-strong)_75%)]" />
        <m.img
          src="/images/infinity-1600.webp"
          loading="lazy"
          alt=""
          width={1600}
          height={664}
          style={{
            rotate: infinityRotate,
            scale: infinityScale,
            opacity: infinityOpacity,
            x: '-50%',
            y: '-50%',
          }}
          className="absolute top-1/2 left-1/2 w-[160%] max-w-none sm:w-[110%] lg:w-[72rem]"
        />
      </div>

      <div className="mx-auto flex max-w-3xl flex-col items-center gap-10 px-5 text-center sm:px-8">
        <SectionIntro intro={prosaCta.intro} headingId={headingId} align="center" />
        <Reveal delay={0.1} className="flex w-full flex-col items-center gap-2">
          <WhatsAppLink cta={prosaCta.cta} className="w-full sm:w-auto" />
          <p className="text-sm text-slate">
            {prosaCta.fallback}{' '}
            <a
              href={phoneUrl(business.whatsappNumber)}
              className="inline-flex min-h-11 items-center rounded-sm font-semibold text-mist underline decoration-mist/30 underline-offset-4 hover:decoration-gold"
            >
              {business.whatsappDisplay}
            </a>
          </p>
        </Reveal>
        <ScrollRevealText
          text={prosaCta.quote}
          className="text-3xl font-semibold text-balance text-gold sm:text-5xl"
        />
      </div>
    </section>
  )
}
