import { type MotionValue, m, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { HighlightedText } from '@/components/highlighted-text'
import { useHydrated } from '@/hooks/use-hydrated'
import { cn } from '@/lib/utils'

type ScrollRevealTextProps = {
  text: string
  /** Trecho do texto em destaque (precisa existir no texto). */
  highlight?: string
  className?: string
  highlightClassName?: string
}

type WordPart = { text: string; highlighted: boolean }
type WordToken = { parts: WordPart[]; trailingSpace: string }

function splitWords(text: string, highlight?: string): WordToken[] {
  const hlStart = highlight ? text.indexOf(highlight) : -1
  const hlEnd = hlStart >= 0 && highlight ? hlStart + highlight.length : -1
  const tokens: WordToken[] = []

  for (const match of text.matchAll(/(\S+)(\s*)/g)) {
    const word = match[1]
    const trailingSpace = match[2]
    const start = match.index ?? 0
    const end = start + word.length

    if (hlStart < 0 || end <= hlStart || start >= hlEnd) {
      tokens.push({ parts: [{ text: word, highlighted: false }], trailingSpace })
      continue
    }

    const parts: WordPart[] = []
    const overlapStart = Math.max(start, hlStart)
    const overlapEnd = Math.min(end, hlEnd)
    if (overlapStart > start) parts.push({ text: text.slice(start, overlapStart), highlighted: false })
    parts.push({ text: text.slice(overlapStart, overlapEnd), highlighted: true })
    if (overlapEnd < end) parts.push({ text: text.slice(overlapEnd, end), highlighted: false })
    tokens.push({ parts, trailingSpace })
  }

  return tokens
}

/**
 * Parágrafo que "acende" palavra por palavra conforme a rolagem. No HTML pré-renderizado, sem
 * JavaScript ou com movimento reduzido, é texto comum, inteiro e legível.
 */
export function ScrollRevealText({ text, highlight, className, highlightClassName }: ScrollRevealTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const hydrated = useHydrated()
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })

  if (!hydrated || reduce) {
    return (
      <p ref={ref} className={className}>
        <HighlightedText text={text} highlight={highlight} className={highlightClassName} />
      </p>
    )
  }

  const words = splitWords(text, highlight)
  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => (
        <RevealWord
          key={index}
          word={word}
          progress={scrollYProgress}
          range={[index / words.length, (index + 1) / words.length]}
          highlightClassName={highlightClassName}
        />
      ))}
    </p>
  )
}

function RevealWord({
  word,
  progress,
  range,
  highlightClassName,
}: {
  word: WordToken
  progress: MotionValue<number>
  range: [number, number]
  highlightClassName?: string
}) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return (
    <>
      <m.span style={{ opacity }}>
        {word.parts.map((part, idx) =>
          part.highlighted ? (
            <span key={idx} className={cn('text-gold', highlightClassName)}>
              {part.text}
            </span>
          ) : (
            part.text
          ),
        )}
      </m.span>
      {word.trailingSpace}
    </>
  )
}
