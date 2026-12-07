import { business } from '@/content/site'

/** Link do WhatsApp com mensagem pronta. Único lugar que codifica as mensagens. */
export function whatsappUrl(message: string): string {
  const text = message.trim()
  if (!text) throw new Error('A mensagem do WhatsApp não pode ficar vazia.')
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(text)}`
}
