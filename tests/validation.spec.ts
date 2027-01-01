import { describe, expect, it } from 'vitest'
import { MAX_FILE_SIZE } from '@/utils/constants'
import { validateImageFile } from '@/utils/validation'

const file = (type: string, size: number): File =>
  new File([new Uint8Array(size)], 'logo', { type })

describe('validateImageFile', () => {
  it.each(['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp'])('accepts %s', (type) => {
    expect(validateImageFile(file(type, 10))).toBeNull()
  })

  it('rejects unsupported types', () => {
    expect(validateImageFile(file('image/gif', 10))).toMatch('PNG, JPG, SVG or WebP')
  })

  it('rejects empty files', () => {
    expect(validateImageFile(file('image/png', 0))).toMatch('empty')
  })

  it('rejects files over the size limit', () => {
    expect(validateImageFile(file('image/png', MAX_FILE_SIZE + 1))).toMatch('10 MB')
  })
})
