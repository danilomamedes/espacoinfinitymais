import type { CSSProperties } from 'react'
import { HighlightedText } from '@/components/highlighted-text'
import { ResponsiveImage } from '@/components/responsive-image'
import { Eyebrow } from '@/components/section-intro'
import { WhatsAppLink } from '@/components/whatsapp-link'
import { hero } from '@/content/site'
import { stagger } from '@/lib/motion'

// Entrada da capa (CSS, ver --animate-rise em src/styles/index.css): o texto sobe em sequência;
// a foto (LCP) já nasce visível e só assenta.
const riseDelay = (index: number): CSSProperties => ({ animationDelay: `${0.05 + index * stagger}s` })

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-(--header-height) lg:min-h-[100dvh]"
    >
      <HeroBackdrop />

      <div className="mx-auto grid max-w-7xl items-end gap-10 px-5 sm:px-8 lg:min-h-[calc(100dvh-var(--header-height))] lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col items-start gap-6 pt-10 sm:pt-16 lg:col-span-7 lg:self-center lg:pt-0 lg:pb-16">
          <div className="animate-rise" style={riseDelay(0)}>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </div>
          <h1
            id="hero-title"
            style={riseDelay(1)}
            className="max-w-[14ch] animate-rise text-display font-bold text-balance"
          >
            <HighlightedText text={hero.title} highlight={hero.titleHighlight} />
          </h1>
          <p style={riseDelay(2)} className="max-w-xl animate-rise text-lead text-pretty text-mist">
            {hero.lead}
          </p>
          <div style={riseDelay(3)} className="flex w-full animate-rise flex-col items-start gap-3 pt-2">
            <WhatsAppLink cta={hero.cta} className="w-full sm:w-auto" />
            <p className="text-sm text-slate">{hero.note}</p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[22rem] origin-bottom animate-settle sm:max-w-md lg:col-span-5 lg:max-w-none">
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
        </div>
      </div>
    </section>
  )
}

/** Brilho dourado atrás do casal e o infinito da marca, bem sutil, como textura. */
function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute right-[-20%] bottom-[-10%] size-[44rem] animate-fade-in rounded-full bg-[radial-gradient(closest-side,rgb(249_210_97/0.22),transparent)] lg:right-[-6%] lg:size-[56rem]" />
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
