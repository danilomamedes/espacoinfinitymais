import { m } from 'motion/react'
import type { ReactNode } from 'react'
import { duration, easeOut } from '@/lib/motion'

type RevealProps = { children: ReactNode; className?: string; delay?: number }

/**
 * Entrada curta (uma vez) ao chegar na tela. Só nos títulos de seção, para não
 * deixar a página inteira se mexendo. Com reduced motion, o MotionConfig da raiz
 * tira o deslocamento.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: duration.reveal, ease: easeOut, delay }}
    >
      {children}
    </m.div>
  )
}
