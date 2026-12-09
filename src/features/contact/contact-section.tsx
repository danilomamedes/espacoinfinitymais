import { ArrowUpRight, Camera, HeartHandshake, Mail, MapPin } from 'lucide-react'
import type { ComponentType, ReactNode, SVGProps } from 'react'
import { SectionIntro } from '@/components/section-intro'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { buttonVariants } from '@/components/ui/button'
import { business, contact, ui } from '@/content/site'
import { externalLinkProps, mapSearchUrl } from '@/lib/links'
import { cn } from '@/lib/utils'
import { whatsappUrl } from '@/lib/whatsapp'

const fullAddress = `${business.address.street}, ${business.address.district}, ${business.address.city}`

// min-h-11: área de toque de 44 px no celular.
const linkStyle =
  'inline-flex min-h-11 items-center self-start rounded-sm font-semibold text-ink underline decoration-ink/25 underline-offset-4 transition-colors duration-(--duration-fast) hover:decoration-gold-ink'

export function ContactSection() {
  const headingId = `${contact.id}-title`
  return (
    <section
      id={contact.id}
      aria-labelledby={headingId}
      className="relative z-10 -mt-10 rounded-t-[2.5rem] bg-cream py-24 text-ink sm:-mt-16 sm:rounded-t-[4rem] sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col items-start gap-8 lg:col-span-6">
          <SectionIntro intro={contact.intro} headingId={headingId} tone="light" />
          <a
            href={business.instagram.url}
            {...externalLinkProps}
            className={cn(buttonVariants({ variant: 'outline-dark', size: 'lg' }), 'w-full sm:w-auto')}
          >
            <Camera aria-hidden="true" />
            <span>{business.instagram.handle}</span>
            <span className="sr-only">
              {contact.labels.instagram} {ui.newTabSuffix}
            </span>
          </a>
        </div>

        <ul className="flex flex-col divide-y divide-ink/10 border-y border-ink/10 lg:col-span-6">
          <ContactRow icon={HeartHandshake} label={contact.labels.service}>
            <p className="font-semibold">{business.serviceMode}</p>
          </ContactRow>
          <ContactRow icon={WhatsAppIcon} label={contact.labels.whatsapp}>
            <a href={whatsappUrl(contact.whatsappCta.message)} {...externalLinkProps} className={linkStyle}>
              {contact.whatsappCta.label}
              <span className="sr-only"> {ui.newTabSuffix}</span>
            </a>
          </ContactRow>
          <ContactRow icon={Mail} label={contact.labels.email}>
            <a href={`mailto:${business.email}`} className={linkStyle}>
              {/* Quebra de linha permitida antes do @, para o e-mail não partir no meio no celular. */}
              <span>
                {business.email.split('@')[0]}
                <wbr />@{business.email.split('@')[1]}
              </span>
            </a>
          </ContactRow>
          <ContactRow icon={MapPin} label={contact.labels.address}>
            <address className="flex flex-col gap-2 not-italic">
              <span className="font-semibold">
                {business.address.street} · {business.address.district} · {business.address.city}
              </span>
              <a
                href={mapSearchUrl(fullAddress)}
                {...externalLinkProps}
                className="inline-flex min-h-11 items-center gap-1 self-start rounded-sm text-sm font-semibold text-gold-ink hover:underline"
              >
                {contact.labels.map}
                <ArrowUpRight aria-hidden="true" className="size-4" />
                <span className="sr-only"> {ui.newTabSuffix}</span>
              </a>
            </address>
          </ContactRow>
        </ul>
      </div>
    </section>
  )
}

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  label: string
  children: ReactNode
}) {
  return (
    <li className="flex gap-5 py-6 sm:py-7">
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-gold">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-sm text-ink-soft">{label}</p>
        {children}
      </div>
    </li>
  )
}
