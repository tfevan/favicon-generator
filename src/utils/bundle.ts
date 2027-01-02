import type { IconFile } from '@/types/favicon'
import { createZip } from './zip'

/** Packs every icon together with its web manifest into one ZIP download. */
export async function buildIconBundle(icons: readonly IconFile[], manifest: string): Promise<Blob> {
  const files = await Promise.all(
    icons.map(async ({ fileName, blob }) => ({
      name: fileName,
      data: new Uint8Array(await blob.arrayBuffer()),
    })),
  )
  const data = new TextEncoder().encode(manifest)
  const zip = createZip([...files, { name: 'site.webmanifest', data }])

  return new Blob([zip], { type: 'application/zip' })
}
