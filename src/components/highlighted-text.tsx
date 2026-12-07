import { cn } from '@/lib/utils'

type HighlightedTextProps = { text: string; highlight?: string; className?: string }

/** Escreve o texto com um trecho destacado na cor da marca (o trecho precisa existir no texto). */
export function HighlightedText({ text, highlight, className }: HighlightedTextProps) {
  const start = highlight ? text.indexOf(highlight) : -1
  if (!highlight || start < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, start)}
      <span className={cn('text-gold', className)}>{highlight}</span>
      {text.slice(start + highlight.length)}
    </>
  )
}
