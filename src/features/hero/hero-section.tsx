import { m, type Variants } from 'motion/react'
import { HighlightedText } from '@/components/highlighted-text'
import { ResponsiveImage } from '@/components/responsive-image'
import { Eyebrow } from '@/components/section-intro'
import { WhatsAppLink } from '@/components/whatsapp-link'
import { hero } from '@/content/site'
import { duration, easeOut, stagger } from '@/lib/motion'

// Entrada da capa: o texto sobe em sequência; a foto (LCP) já nasce visível e só assenta.
const textGroup: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: stagger, delayChildren: 0.05 } },
}
const textItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.reveal, ease: easeOut } },
}

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-(--header-height) lg:min-h-[100dvh]"
    >
      <HeroBackdrop />

      <div className="mx-auto grid max-w-7xl items-end gap-10 px-5 sm:px-8 lg:min-h-[calc(100dvh-var(--header-height))] lg:grid-cols-12 lg:gap-6">
        <m.div
          variants={textGroup}
          initial="hidden"
          animate="shown"
          className="flex flex-col items-start gap-6 pt-10 sm:pt-16 lg:col-span-7 lg:self-center lg:pt-0 lg:pb-16"
        >
          <m.div variants={textItem}>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </m.div>
          <m.h1
            id="hero-title"
            variants={textItem}
            className="max-w-[14ch] text-display font-bold text-balance"
          >
            <HighlightedText text={hero.title} highlight={hero.titleHighlight} />
          </m.h1>
          <m.p variants={textItem} className="max-w-xl text-lead text-pretty text-mist">
            {hero.lead}
          </m.p>
          <m.div variants={textItem} className="flex w-full flex-col items-start gap-3 pt-2">
            <WhatsAppLink cta={hero.cta} className="w-full sm:w-auto" />
            <p className="text-sm text-slate">{hero.note}</p>
          </m.div>
        </m.div>

        <m.div
          initial={{ scale: 0.96, y: 24 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ duration: 1.1, ease: easeOut }}
          className="relative mx-auto w-full max-w-[22rem] origin-bottom sm:max-w-md lg:col-span-5 lg:max-w-none"
        >
          <ResponsiveImage
            photo={hero.photo}
            priority
            sizes="(min-width: 1280px) 520px, (min-width: 1024px) 40vw, (min-width: 640px) 448px, 352px"
            className="relative h-auto w-full"
          />
          {/* Esfuma a base do recorte para a foto "sair" do fundo, sem corte seco. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-ink to-transparent"
          />
        </m.div>
      </div>
    </section>
  )
}

/** Brilho dourado atrás do casal e o infinito da marca, bem sutil, como textura. */
function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: easeOut }}
        className="absolute right-[-20%] bottom-[-10%] size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(249_210_97/0.22),transparent)] lg:right-[-6%] lg:size-[56rem]"
      />
      {/* Fundo em CSS: no celular não é baixado nem disputa o LCP com a foto. */}
      <div className="absolute top-[16%] right-[-10%] aspect-[1600/664] w-[110%] bg-contain bg-no-repeat opacity-70 max-sm:hidden sm:bg-[url(/images/infinity-1600.webp)] lg:right-[-20%] lg:w-[80%]" />
      <img
        src="/images/plus.svg"
        alt=""
        width={35}
        height={35}
        className="absolute top-[22%] right-[8%] size-6 opacity-70 max-lg:hidden"
      />
      <img
        src="/images/plus.svg"
        alt=""
        width={35}
        height={35}
        className="absolute bottom-[18%] left-[52%] size-4 opacity-50 max-lg:hidden"
      />
    </div>
  )
}
