import type { SectionIntro as SectionIntroContent } from '@/content/types'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

type SectionIntroProps = {
  intro: SectionIntroContent
  headingId: string
  tone?: 'dark' | 'light'
  align?: 'start' | 'center'
  className?: string
}

/** Selo + título (h2) + parágrafo de abertura de cada seção. */
export function SectionIntro({
  intro,
  headingId,
  tone = 'dark',
  align = 'start',
  className,
}: SectionIntroProps) {
  const isLight = tone === 'light'
  return (
    <Reveal
      className={cn(
        'flex max-w-2xl flex-col gap-5',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      <Eyebrow tone={tone}>{intro.eyebrow}</Eyebrow>
      <h2
        id={headingId}
        className={cn('text-title font-bold text-balance', isLight ? 'text-ink' : 'text-cream')}
      >
        {intro.title}
      </h2>
      {intro.lead && (
        <p className={cn('text-lead text-pretty', isLight ? 'text-ink-soft' : 'text-slate')}>{intro.lead}</p>
      )}
    </Reveal>
  )
}

/** Selo curto acima dos títulos, com o "+" da marca. */
export function Eyebrow({ children, tone = 'dark' }: { children: string; tone?: 'dark' | 'light' }) {
  return (
    <p
      className={cn(
        'inline-flex items-center gap-2.5 text-sm font-semibold tracking-[0.14em] uppercase',
        tone === 'light' ? 'text-gold-ink' : 'text-gold',
      )}
    >
      <img src="/images/plus.svg" alt="" width={12} height={12} className="size-3" />
      {children}
    </p>
  )
}
