import { describe, expect, it } from 'vitest'
import { buildIconBundle } from '@/utils/bundle'

describe('buildIconBundle', () => {
  it('adds the icons and the manifest to a ZIP file', async () => {
    const icon = { fileName: 'favicon.ico', size: 48, blob: new Blob(['ico']) }

    const bundle = await buildIconBundle([icon], '{}')
    const text = await bundle.text()

    expect(bundle.type).toBe('application/zip')
    expect(text).toContain('favicon.ico')
    expect(text).toContain('site.webmanifest')
  })
})
