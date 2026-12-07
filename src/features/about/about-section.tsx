import { HighlightedText } from '@/components/highlighted-text'
import { Reveal } from '@/components/reveal'
import { ResponsiveImage } from '@/components/responsive-image'
import { SectionIntro } from '@/components/section-intro'
import { WhatsAppLink } from '@/components/whatsapp-link'
import { about, business } from '@/content/site'
import type { Founder } from '@/content/types'

export function AboutSection() {
  const headingId = `${about.id}-title`
  return (
    <section id={about.id} aria-labelledby={headingId} className="bg-cream py-24 text-ink sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <ResponsiveImage
              photo={about.photo}
              sizes="(min-width: 1280px) 480px, (min-width: 1024px) 38vw, (min-width: 640px) 576px, 92vw"
              className="aspect-square w-full rounded-2xl object-cover shadow-card"
            />
            <img
              src="/images/plus.svg"
              alt=""
              width={35}
              height={35}
              className="absolute -top-4 -right-4 size-9 sm:-top-5 sm:-right-5 sm:size-11"
            />
          </div>
        </Reveal>

        <div className="flex flex-col gap-8 lg:col-span-7 lg:pt-4">
          <SectionIntro intro={about.intro} headingId={headingId} tone="light" />

          <div className="flex max-w-2xl flex-col gap-4 text-lg leading-relaxed text-ink-soft">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>
                <HighlightedText
                  text={paragraph}
                  highlight={business.name}
                  className="font-semibold text-ink"
                />
              </p>
            ))}
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {about.founders.map((founder) => (
              <FounderCard key={founder.name} founder={founder} />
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

function FounderCard({ founder }: { founder: Founder }) {
  return (
    <li className="flex flex-col gap-2 rounded-xl border border-ink/10 bg-white p-6">
      <p className="flex items-center gap-2 text-lg font-bold text-ink">
        <img src="/images/plus.svg" alt="" width={35} height={35} className="size-3.5" />
        {founder.name}
      </p>
      <p className="leading-relaxed text-ink-soft">{founder.specialties}</p>
    </li>
  )
}
