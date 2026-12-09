import { type MotionStyle, type MotionValue, m, useScroll } from 'motion/react'
import { useRef } from 'react'
import { SectionIntro } from '@/components/section-intro'
import { WhatsAppLink } from '@/components/whatsapp-link'
import { programs } from '@/content/site'
import type { Program } from '@/content/types'
import { useScrollTransform } from '@/hooks/use-scroll-transform'
import { cn } from '@/lib/utils'

/**
 * Programas. A partir do tablet os cartões ficam presos e se empilham um sobre o outro com a
 * rolagem; o de baixo recua um pouco a cada novo cartão que chega.
 */
export function ProgramsSection() {
  const headingId = `${programs.id}-title`
  const listRef = useRef<HTMLUListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start start', 'end end'] })
  const total = programs.items.length

  return (
    <section
      id={programs.id}
      aria-labelledby={headingId}
      className="relative z-10 bg-ink-raised py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionIntro
            intro={programs.intro}
            headingId={headingId}
            className="lg:sticky lg:top-[calc(var(--header-height)+3rem)]"
          />
        </div>

        <ul ref={listRef} className="flex flex-col gap-6 lg:col-span-7">
          {programs.items.map((program, index) => (
            <ProgramCard
              key={program.id}
              program={program}
              index={index}
              total={total}
              progress={scrollYProgress}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}

type ProgramCardProps = {
  program: Program
  index: number
  total: number
  progress: MotionValue<number>
}

function ProgramCard({ program, index, total, progress }: ProgramCardProps) {
  const featured = Boolean(program.badge)
  const targetScale = 1 - (total - 1 - index) * 0.035
  const scale = useScrollTransform(progress, [index / total, 1], [1, targetScale])

  const cardStyle = {
    scale,
    '--card-top': `calc(var(--header-height) + 1.5rem + ${index * 1.25}rem)`,
  } as MotionStyle

  return (
    <m.li
      style={cardStyle}
      className={cn(
        'relative flex origin-top flex-col gap-5 overflow-hidden rounded-2xl border bg-ink p-7 shadow-card sm:p-9 md:sticky md:top-(--card-top)',
        featured ? 'border-gold/60' : 'border-cream/10',
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 -right-2 text-[8rem] leading-none font-bold text-cream/[0.04] select-none"
      >
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="flex items-start justify-between gap-4">
        <span className="grid size-14 place-items-center rounded-xl border border-gold/20 bg-gold/5">
          <img src={`/images/icons/${program.icon}.svg`} alt="" width={32} height={32} className="size-8" />
        </span>
        {program.badge && (
          <span className="relative rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">
            {program.badge}
          </span>
        )}
      </div>

      <div className="relative flex flex-col gap-3">
        {/* Nome do programa exatamente como no briefing, sem caixa alta forçada. */}
        <h3 className="font-semibold text-gold">{program.name}</h3>
        <p className="text-2xl leading-tight font-bold text-balance text-cream sm:text-3xl">
          {program.headline}
        </p>
        <p className="max-w-prose leading-relaxed text-slate">{program.text}</p>
      </div>

      <WhatsAppLink
        cta={program.cta}
        variant={featured ? 'primary' : 'outline'}
        size="md"
        className="relative mt-auto self-start"
      />
    </m.li>
  )
}
