import { describe, expect, it } from 'vitest'
import { cn } from './utils'

describe('cn', () => {
  it('mantém o tamanho do tema junto de uma cor de texto', () => {
    expect(cn('text-title font-bold', 'text-cream')).toBe('text-title font-bold text-cream')
  })

  it('resolve conflito entre dois tamanhos do tema', () => {
    expect(cn('text-lead', 'text-title')).toBe('text-title')
  })
})
