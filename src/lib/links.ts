/** Link de busca no Google Maps para um endereço em texto. */
export function mapSearchUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
}

/** Link de ligação a partir do número só com dígitos e DDI (ex.: 5562981209231). */
export function phoneUrl(digits: string): string {
  return `tel:+${digits}`
}

/** Props de um link externo que abre em nova aba sem expor a página de origem. */
export const externalLinkProps = { target: '_blank', rel: 'noopener noreferrer' } as const
