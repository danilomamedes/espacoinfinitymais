import { m, useScroll, useSpring } from 'motion/react'

/** Fio dourado no topo da tela que acompanha o quanto da página já foi lido. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 })
  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-(--z-float) h-0.5 origin-left bg-gold"
    />
  )
}
