import type { VariantProps } from 'class-variance-authority'
import { buttonVariants } from '@/components/ui/button'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { ui } from '@/content/site'
import type { WhatsAppCta } from '@/content/types'
import { externalLinkProps } from '@/lib/links'
import { cn } from '@/lib/utils'
import { whatsappUrl } from '@/lib/whatsapp'

type WhatsAppLinkProps = VariantProps<typeof buttonVariants> & {
  cta: WhatsAppCta
  className?: string
  /** Mostra o ícone do WhatsApp antes do texto. */
  withIcon?: boolean
}

/** Botão que abre o WhatsApp em nova aba com a mensagem pronta do ponto da página. */
export function WhatsAppLink({ cta, variant, size, className, withIcon = true }: WhatsAppLinkProps) {
  const accessibleName = cta.ariaLabel ? `${cta.label}: ${cta.ariaLabel} ${ui.newTabSuffix}` : undefined
  return (
    <a
      href={whatsappUrl(cta.message)}
      {...externalLinkProps}
      aria-label={accessibleName}
      className={cn(buttonVariants({ variant, size }), className)}
    >
      {withIcon && <WhatsAppIcon />}
      <span>{cta.label}</span>
      {!cta.ariaLabel && <span className="sr-only">{ui.newTabSuffix}</span>}
    </a>
  )
}
