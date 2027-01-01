import type { IconSpec } from '@/types/favicon'
import { ICO_SIZES, ICON_SPECS } from './constants'
import { encodeIco } from './ico'
import { loadImage, renderPng } from './image'

export interface IconFile {
  fileName: string
  size: number
  blob: Blob
}

async function renderIco(image: HTMLImageElement): Promise<IconFile> {
  const images = await Promise.all(
    ICO_SIZES.map(async (size) => {
      const blob = await renderPng(image, { fileName: '', size })
      return { size, png: new Uint8Array(await blob.arrayBuffer()) }
    }),
  )

  return {
    fileName: 'favicon.ico',
    size: Math.max(...ICO_SIZES),
    blob: new Blob([encodeIco(images)], { type: 'image/x-icon' }),
  }
}

export async function generateIcons(
  file: File,
  specs: readonly IconSpec[] = ICON_SPECS,
): Promise<IconFile[]> {
  const image = await loadImage(file)
  const pngs = specs.map(async (spec) => ({
    fileName: spec.fileName,
    size: spec.size,
    blob: await renderPng(image, spec),
  }))

  return Promise.all([renderIco(image), ...pngs])
}
