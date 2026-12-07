import { m } from 'motion/react'
import { SectionIntro } from '@/components/section-intro'
import { WhatsAppLink } from '@/components/whatsapp-link'
import { programs } from '@/content/site'
import type { Program } from '@/content/types'
import { duration, easeOut, stagger } from '@/lib/motion'
import { cn } from '@/lib/utils'

export function ProgramsSection() {
  const headingId = `${programs.id}-title`
  return (
    <section id={programs.id} aria-labelledby={headingId} className="bg-ink-raised py-24 sm:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 sm:px-8">
        <SectionIntro intro={programs.intro} headingId={headingId} />

        <m.ul
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ staggerChildren: stagger }}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {programs.items.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </m.ul>
      </div>
    </section>
  )
}

function ProgramCard({ program }: { program: Program }) {
  const featured = Boolean(program.badge)
  return (
    <m.li
      data-reveal
      variants={{
        hidden: { opacity: 0, y: 16 },
        shown: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: easeOut } },
      }}
      className={cn(
        'relative flex flex-col gap-5 rounded-2xl border bg-ink p-7 transition-[border-color,transform] duration-(--duration-base) ease-brand hover:-translate-y-0.5 sm:p-8',
        featured ? 'border-gold/60 shadow-glow' : 'border-cream/10 hover:border-cream/25',
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-14 place-items-center rounded-xl border border-gold/20 bg-gold/5">
          <img src={`/images/icons/${program.icon}.svg`} alt="" width={32} height={32} className="size-8" />
        </span>
        {program.badge && (
          <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold tracking-[0.12em] text-ink uppercase">
            {program.badge}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-3">
        {/* Nome do programa exatamente como no briefing, sem caixa alta forçada. */}
        <h3 className="font-semibold text-gold">{program.name}</h3>
        <p className="text-2xl leading-tight font-bold text-balance text-cream">{program.headline}</p>
        <p className="leading-relaxed text-slate">{program.text}</p>
      </div>

      <WhatsAppLink
        cta={program.cta}
        variant={featured ? 'primary' : 'outline'}
        size="md"
        className="mt-auto self-start"
      />
    </m.li>
  )
}
