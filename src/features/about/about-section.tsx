import { m, useScroll } from 'motion/react'
import { useRef } from 'react'
import { HighlightedText } from '@/components/highlighted-text'
import { ResponsiveImage } from '@/components/responsive-image'
import { Reveal } from '@/components/reveal'
import { ScrollRevealText } from '@/components/scroll-reveal-text'
import { SectionIntro } from '@/components/section-intro'
import { WhatsAppLink } from '@/components/whatsapp-link'
import { about, business } from '@/content/site'
import type { Founder } from '@/content/types'
import { useScrollTransform } from '@/hooks/use-scroll-transform'

/**
 * Quem somos. Desliza por cima da capa com o topo arredondado; a foto em arco fica presa ao lado
 * enquanto o texto "acende" com a rolagem.
 */
export function AboutSection() {
  const headingId = `${about.id}-title`
  const [lead, ...paragraphs] = about.paragraphs
  return (
    <section
      id={about.id}
      aria-labelledby={headingId}
      className="relative z-10 rounded-t-[2.5rem] bg-cream py-24 text-ink sm:rounded-t-[4rem] sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal className="relative lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
            <ArchPopoutPortrait />
            <img
              src="/images/plus.svg"
              alt=""
              width={35}
              height={35}
              className="absolute -right-2 bottom-10 z-20 size-10 animate-float sm:-right-4 sm:size-14"
            />
          </Reveal>
        </div>

        <div className="flex flex-col gap-10 lg:col-span-7 lg:pt-4">
          <SectionIntro intro={about.intro} headingId={headingId} tone="light" />

          <ScrollRevealText
            text={lead}
            highlight={business.name}
            className="max-w-2xl text-2xl leading-snug font-semibold text-pretty text-ink sm:text-3xl"
            highlightClassName="text-gold-ink"
          />

          <div className="flex max-w-2xl flex-col gap-4 text-lg leading-relaxed text-ink-soft">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>
                <HighlightedText
                  text={paragraph}
                  highlight={business.name}
                  className="font-semibold text-ink"
                />
              </p>
            ))}
          </div>

          <ul className="grid gap-8 sm:grid-cols-2">
            {about.founders.map((founder, index) => (
              <FounderEntry key={founder.name} founder={founder} delay={index * 0.08} />
            ))}
          </ul>

          <div className="flex flex-col items-start gap-3">
            <WhatsAppLink cta={about.cta} className="w-full sm:w-auto" />
            <p className="text-sm text-ink-soft">{about.note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function FounderEntry({ founder, delay }: { founder: Founder; delay: number }) {
  return (
    <li>
      <Reveal delay={delay} className="flex flex-col gap-3 border-t-2 border-gold-deep/40 pt-5">
        <p className="flex items-center gap-2.5 text-2xl font-bold text-ink">
          <img src="/images/plus.svg" alt="" width={35} height={35} className="size-4" />
          {founder.name}
        </p>
        <p className="leading-relaxed text-ink-soft">{founder.specialties}</p>
      </Reveal>
    </li>
  )
}

/** Retrato em arco com efeito de profundidade: o casal sai para fora do arco sem cortes laterais ou no topo. */
function ArchPopoutPortrait() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const glowY = useScrollTransform(scrollYProgress, [0, 1], ['-10%', '12%'])

  return (
    <div ref={ref} className="relative aspect-[4/5] w-full">
      {/* Arco escuro atrás do casal, mais baixo no topo para cabeças e ombros saírem livremente */}
      <div
        aria-hidden="true"
        className="absolute inset-x-2 top-14 bottom-0 overflow-hidden rounded-t-full rounded-b-2xl bg-ink shadow-card sm:inset-x-3 sm:top-16"
      >
        <m.div
          style={{ y: glowY }}
          className="absolute top-[24%] left-1/2 size-[110%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--gold-glow),transparent)]"
        />
      </div>

      {/* Recorte transparente do casal à frente do arco, rente à base e sem cortar topo nem laterais */}
      <div className="relative z-10 flex h-full w-full items-end justify-center">
        <ResponsiveImage
          photo={about.photo}
          sizes="(min-width: 1280px) 480px, (min-width: 1024px) 38vw, (min-width: 640px) 576px, 92vw"
          className="h-auto max-h-full w-full object-contain object-bottom drop-shadow-xl"
          draggable={false}
        />
      </div>
    </div>
  )
}
