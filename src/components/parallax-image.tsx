import { m, useScroll } from 'motion/react'
import { useRef } from 'react'
import { ResponsiveImage } from '@/components/responsive-image'
import type { Photo } from '@/content/types'
import { useScrollTransform } from '@/hooks/use-scroll-transform'
import { cn } from '@/lib/utils'

type ParallaxImageProps = {
  photo: Photo
  sizes: string
  /** Moldura: proporção, raio, posição. A foto sempre a cobre inteira. */
  className?: string
  imageClassName?: string
  /** Deslocamento máximo da foto dentro da moldura, em % da altura. */
  strength?: number
}

/** Foto que corre mais devagar que a página, dentro de uma moldura fixa. */
export function ParallaxImage({ photo, sizes, className, imageClassName, strength = 8 }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useScrollTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      <m.div style={{ y }} className="h-full w-full scale-120">
        <ResponsiveImage
          photo={photo}
          sizes={sizes}
          className={cn('h-full w-full object-cover', imageClassName)}
          draggable={false}
        />
      </m.div>
    </div>
  )
}
