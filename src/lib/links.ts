/** Link de busca no Google Maps para um endereço em texto. */
export function mapSearchUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
}

/** Props de um link externo que abre em nova aba sem expor a página de origem. */
export const externalLinkProps = { target: '_blank', rel: 'noopener noreferrer' } as const
