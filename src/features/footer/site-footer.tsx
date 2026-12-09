import { m, useScroll } from 'motion/react'
import { useRef } from 'react'
import { footer, ui } from '@/content/site'
import { useScrollTransform } from '@/hooks/use-scroll-transform'

export function SiteFooter() {
  const year = new Date().getFullYear()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  // O "Infinity" gigante sobe e se assenta conforme o rodapé entra na tela.
  const brandY = useScrollTransform(scrollYProgress, [0, 1], ['45%', '0%'])
  const brandOpacity = useScrollTransform(scrollYProgress, [0, 0.8], [0.2, 1])

  return (
    <footer ref={ref} className="relative overflow-hidden bg-ink pt-16 pb-28 sm:pb-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-8">
        {/* "Infinity" gigante da marca (fundos/Branding.svg) como fecho tipográfico. */}
        <m.img
          src="/images/branding.svg"
          alt=""
          width={1376}
          height={389}
          loading="lazy"
          style={{ y: brandY, opacity: brandOpacity }}
          className="w-full"
        />

        <div className="relative flex flex-col gap-4 border-t border-cream/10 bg-ink pt-8 md:flex-row md:items-center md:justify-between">
          <img
            src="/images/logo.svg"
            alt={ui.logoAlt}
            width={600}
            height={100}
            loading="lazy"
            className="h-6 w-auto self-start"
          />
          {/* O HTML pré-renderizado leva o ano do build; no navegador vale o ano atual. */}
          <p suppressHydrationWarning className="text-sm text-slate">
            {footer.copyright(year)}
          </p>
        </div>
      </div>
    </footer>
  )
}
