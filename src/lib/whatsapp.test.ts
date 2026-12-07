import { describe, expect, it } from 'vitest'
import * as site from '@/content/site'
import type { WhatsAppCta } from '@/content/types'
import { whatsappUrl } from './whatsapp'

const NUMBER = '5562981209231'

describe('whatsappUrl', () => {
  it('monta o link do wa.me com a mensagem codificada', () => {
    expect(whatsappUrl('Olá! Vi o site.')).toBe(`https://wa.me/${NUMBER}?text=Ol%C3%A1!%20Vi%20o%20site.`)
  })

  it('codifica caracteres que quebrariam a query string', () => {
    const url = new URL(whatsappUrl('PS & MIS? 100% #sim'))
    expect(url.searchParams.get('text')).toBe('PS & MIS? 100% #sim')
    expect(url.hash).toBe('')
  })

  it('recusa mensagem vazia', () => {
    expect(() => whatsappUrl('   ')).toThrow()
  })
})

// Confere o conteúdo real: todo botão aponta para o número do briefing e leva uma mensagem.
function collectCtas(value: unknown, found: WhatsAppCta[] = []): WhatsAppCta[] {
  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>
    if (typeof record.label === 'string' && typeof record.message === 'string') {
      found.push(record as WhatsAppCta)
    }
    Object.values(record).forEach((child) => collectCtas(child, found))
  }
  return found
}

describe('conteúdo do site', () => {
  const ctas = collectCtas(site)

  it('tem um botão de WhatsApp em cada ponto da página', () => {
    // nav, capa, quem somos, momentos, 6 programas, chamada final, contato, balão
    expect(ctas).toHaveLength(13)
  })

  it('cada botão gera um link válido para o número oficial', () => {
    for (const cta of ctas) {
      const url = new URL(whatsappUrl(cta.message))
      expect(url.origin + url.pathname).toBe(`https://wa.me/${NUMBER}`)
      expect(url.searchParams.get('text')).toBe(cta.message)
    }
  })

  it('a mensagem de cada programa cita o programa', () => {
    for (const program of site.programs.items) {
      const acronym = program.name.split(' - ')[0]
      expect(program.cta.message).toContain(acronym)
    }
  })

  it('usa o número do briefing', () => {
    expect(site.business.whatsappNumber).toBe(NUMBER)
  })
})
