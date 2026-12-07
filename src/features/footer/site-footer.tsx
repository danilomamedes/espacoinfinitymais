import { business, contact, footer, ui } from '@/content/site'
import { externalLinkProps } from '@/lib/links'

const linkStyle =
  'inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-mist transition-colors duration-(--duration-fast) hover:text-gold'

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden bg-ink pt-16 pb-28 sm:pb-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-8">
        {/* "Infinity" gigante da marca (fundos/Branding.svg) como fecho tipográfico. */}
        <img src="/images/branding.svg" alt="" width={1376} height={389} loading="lazy" className="w-full" />

        <div className="flex flex-col gap-6 border-t border-cream/10 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-4">
            <img
              src="/images/logo.svg"
              alt={ui.logoAlt}
              width={600}
              height={100}
              loading="lazy"
              className="h-6 w-auto self-start"
            />
            {/* O HTML pré-renderizado leva o ano do build; no navegador vale o ano atual. */}
            <p suppressHydrationWarning className="max-w-md text-sm text-slate">
              {footer.copyright(year)}
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-6">
            <li>
              <a href={business.instagram.url} {...externalLinkProps} className={linkStyle}>
                {contact.labels.instagram}
                <span className="sr-only"> {ui.newTabSuffix}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email}`} className={linkStyle}>
                {contact.labels.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
