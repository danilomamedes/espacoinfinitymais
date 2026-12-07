import type { ComponentProps } from 'react'
import type { Photo } from '@/content/types'

type ResponsiveImageProps = Omit<ComponentProps<'img'>, 'src' | 'srcSet' | 'alt' | 'width' | 'height'> & {
  photo: Photo
  /** Atributo sizes: a largura com que a imagem aparece em cada tela. */
  sizes: string
  /** Só para a imagem principal da capa (LCP). */
  priority?: boolean
}

const srcSet = (photo: Photo, format: 'avif' | 'webp') =>
  photo.widths.map((w) => `/images/${photo.name}-${w}.${format} ${w}w`).join(', ')

/** Foto em AVIF com WebP de reserva, nos tamanhos gerados por scripts/optimize-images.mjs. */
export function ResponsiveImage({ photo, sizes, priority = false, ...imgProps }: ResponsiveImageProps) {
  const largest = photo.widths[photo.widths.length - 1]
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(photo, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(photo, 'webp')} sizes={sizes} />
      <img
        src={`/images/${photo.name}-${largest}.webp`}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
        {...imgProps}
      />
    </picture>
  )
}
