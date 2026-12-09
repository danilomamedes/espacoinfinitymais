import { m, useScroll, useTransform } from 'motion/react'
import type { CSSProperties } from 'react'
import { HighlightedText } from '@/components/highlighted-text'
import { ResponsiveImage } from '@/components/responsive-image'
import { Eyebrow } from '@/components/section-intro'
import { WhatsAppLink } from '@/components/whatsapp-link'
import { hero } from '@/content/site'
import { useScrollTransform } from '@/hooks/use-scroll-transform'
import { stagger } from '@/lib/motion'

// Entrada da capa (CSS, ver --animate-rise em src/styles/index.css): o texto sobe em sequência;
// a foto (LCP) já nasce visível e só assenta.
const riseDelay = (index: number): CSSProperties => ({ animationDelay: `${0.05 + index * stagger}s` })

/**
 * Capa. No desktop ela fica presa ao topo e a seção seguinte desliza por cima; enquanto isso,
 * texto, foto e o infinito do fundo correm em velocidades diferentes (profundidade).
 */
export function HeroSection() {
  // A capa abre a página e fica presa (sticky) no desktop, então o progresso vem da rolagem da
  // janela: 0 no topo, 1 depois de uma tela inteira.
  const { scrollY } = useScroll()
  const scrollYProgress = useTransform(scrollY, (value) =>
    typeof window === 'undefined' ? 0 : Math.min(1, value / window.innerHeight),
  )
  const textY = useScrollTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const textOpacity = useScrollTransform(scrollYProgress, [0, 0.7], [1, 0])
  const photoY = useScrollTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const photoScale = useScrollTransform(scrollYProgress, [0, 1], [1, 1.08])
  const backdropRotate = useScrollTransform(scrollYProgress, [0, 1], [0, -10])
  const backdropScale = useScrollTransform(scrollYProgress, [0, 1], [1, 1.25])

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-(--header-height) lg:sticky lg:top-0 lg:min-h-[100dvh]"
    >
      <m.div
        aria-hidden="true"
        style={{ rotate: backdropRotate, scale: backdropScale }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <HeroBackdrop />
      </m.div>

      <div className="mx-auto grid max-w-7xl items-end gap-10 px-5 sm:px-8 lg:min-h-[calc(100dvh-var(--header-height))] lg:grid-cols-12 lg:gap-6">
        <m.div
          style={{ y: textY, opacity: textOpacity }}
          className="flex flex-col items-start gap-6 pt-10 sm:pt-16 lg:col-span-6 lg:self-center lg:pt-0 lg:pb-16"
        >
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
        </m.div>

        <m.div
          style={{ y: photoY, scale: photoScale }}
          className="relative mx-auto w-full max-w-sm origin-bottom sm:max-w-lg lg:col-span-6 lg:mx-0 lg:max-w-none xl:-mr-10 xl:w-[110%]"
        >
          <div className="animate-settle">
            <ResponsiveImage
              photo={hero.photo}
              priority
              sizes="(min-width: 1280px) 680px, (min-width: 1024px) 52vw, (min-width: 640px) 512px, 384px"
              className="relative ml-auto h-auto w-full [mask-image:linear-gradient(to_bottom,black_84%,transparent)] lg:max-h-[calc(100dvh-var(--header-height)-1rem)] lg:w-auto"
            />
          </div>
        </m.div>
      </div>
    </section>
  )
}

const INFINITY_PATH =
  'M 495 205 C 610 75, 710 18, 795 18 C 915 18, 972 95, 972 205 C 972 315, 915 393, 795 393 C 710 393, 610 336, 495 205 C 380 75, 280 18, 195 18 C 75 18, 18 95, 18 205 C 18 315, 75 393, 195 393 C 280 393, 380 336, 495 205 Z'

/** Brilho dourado vivo atrás do casal e o infinito da marca com feixes de luz percorrendo o traço. */
function HeroBackdrop() {
  return (
    <>
      <div className="absolute right-[-20%] bottom-[-10%] size-[44rem] animate-breathe rounded-full bg-[radial-gradient(closest-side,var(--gold-glow),transparent)] motion-reduce:animate-none lg:right-[-6%] lg:size-[56rem]" />

      {/* Infinito da marca + feixes luminosos percorrendo continuamente a curva */}
      <div className="absolute top-[16%] right-[-10%] aspect-[990/411] w-[125%] sm:w-[110%] lg:right-[-20%] lg:w-[80%]">
        <div className="absolute inset-0 bg-contain bg-no-repeat opacity-65 max-sm:hidden sm:bg-[url(/images/infinity-1600.webp)]" />
        <svg viewBox="0 0 990 411" fill="none" className="h-full w-full overflow-visible" aria-hidden="true">
          {/* Traço base discreto (visível também no celular) */}
          <path d={INFINITY_PATH} stroke="var(--gold-deep)" strokeWidth="1.25" strokeOpacity="0.22" />
          {/* Halo suave que acompanha o feixe principal */}
          <path
            d={INFINITY_PATH}
            pathLength={100}
            stroke="var(--gold)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeOpacity="0.2"
            strokeDasharray="16 84"
            className="animate-infinity-trace motion-reduce:hidden"
          />
          {/* Feixe dourado principal correndo pelo infinito */}
          <path
            d={INFINITY_PATH}
            pathLength={100}
            stroke="var(--gold)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.85"
            strokeDasharray="16 84"
            className="animate-infinity-trace motion-reduce:hidden"
          />
          {/* Segundo feixe em sentido contrário, mais sutil */}
          <path
            d={INFINITY_PATH}
            pathLength={100}
            stroke="var(--cream-deep)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.45"
            strokeDasharray="8 92"
            className="animate-infinity-trace-slow motion-reduce:hidden"
          />
        </svg>
      </div>

      <img
        src="/images/plus.svg"
        alt=""
        width={35}
        height={35}
        className="absolute top-[22%] right-[8%] size-6 animate-float opacity-70 max-lg:hidden"
      />
      <img
        src="/images/plus.svg"
        alt=""
        width={35}
        height={35}
        className="absolute bottom-[18%] left-[52%] size-4 animate-float opacity-50 [animation-delay:-3s] max-lg:hidden"
      />
    </>
  )
}
