import { Reveal } from '@/components/reveal'
import { ResponsiveImage } from '@/components/responsive-image'
import { SectionIntro } from '@/components/section-intro'
import { WhatsAppLink } from '@/components/whatsapp-link'
import { business, prosaCta } from '@/content/site'
import { phoneUrl } from '@/lib/links'

/** Chamada final. Centralizada de propósito: é o fecho da página, uma única ação. */
export function ProsaCtaSection() {
  const headingId = `${prosaCta.id}-title`
  return (
    <section
      id={prosaCta.id}
      aria-labelledby={headingId}
      className="relative isolate flex min-h-[85dvh] items-center overflow-hidden py-24 sm:py-32"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <ResponsiveImage
          photo={prosaCta.background}
          sizes="100vw"
          className="h-full w-full object-cover opacity-45 grayscale"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(19_20_29/0.6),rgb(19_20_29/0.95)_75%)]" />
        <img
          src="/images/infinity-1600.webp"
          loading="lazy"
          alt=""
          width={1600}
          height={664}
          className="absolute top-1/2 left-1/2 w-[160%] max-w-none -translate-x-1/2 -translate-y-1/2 sm:w-[110%] lg:w-[72rem]"
        />
      </div>

      <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 px-5 text-center sm:px-8">
        <SectionIntro intro={prosaCta.intro} headingId={headingId} align="center" />
        <Reveal delay={0.1} className="flex w-full flex-col items-center gap-8">
          <div className="flex w-full flex-col items-center gap-2">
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
          </div>
          <p className="text-2xl font-semibold text-balance text-gold sm:text-3xl">{prosaCta.quote}</p>
        </Reveal>
      </div>
    </section>
  )
}
