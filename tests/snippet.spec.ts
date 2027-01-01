import { describe, expect, it } from 'vitest'
import { buildManifest } from '@/utils/snippet'

describe('buildManifest', () => {
  it('uses the given name and theme color', () => {
    const manifest = JSON.parse(buildManifest('  Acme  ', '#000000'))

    expect(manifest.name).toBe('Acme')
    expect(manifest.theme_color).toBe('#000000')
    expect(manifest.icons).toHaveLength(2)
  })

  it('falls back to a default name', () => {
    expect(JSON.parse(buildManifest(' ', '#ffffff')).name).toBe('My App')
  })
})
