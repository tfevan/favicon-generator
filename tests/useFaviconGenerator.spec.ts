import { effectScope } from 'vue'
import { describe, expect, it } from 'vitest'
import { useFaviconGenerator } from '@/composables/useFaviconGenerator'

describe('useFaviconGenerator', () => {
  it('reports an unsupported file and stays idle', async () => {
    const scope = effectScope()
    const generator = scope.run(useFaviconGenerator)
    if (!generator) throw new Error('Scope is inactive')

    await generator.load(new File(['x'], 'notes.txt', { type: 'text/plain' }))

    expect(generator.error.value).toMatch('PNG, JPG, SVG or WebP')
    expect(generator.status.value).toBe('idle')
    scope.stop()
  })
})
