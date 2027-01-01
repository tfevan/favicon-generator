import type { IconFile, RenderOptions } from '@/types/favicon'
import { ICO_SIZES, ICON_SPECS } from './constants'
import { encodeIco } from './ico'
import { renderPng } from './image'

async function renderIco(image: HTMLImageElement, options: RenderOptions): Promise<IconFile> {
  const images = await Promise.all(
    ICO_SIZES.map(async (size) => {
      const blob = await renderPng(image, { size }, options)
      return { size, png: new Uint8Array(await blob.arrayBuffer()) }
    }),
  )

  return {
    fileName: 'favicon.ico',
    size: Math.max(...ICO_SIZES),
    blob: new Blob([encodeIco(images)], { type: 'image/x-icon' }),
  }
}

export function generateIcons(
  image: HTMLImageElement,
  options: RenderOptions,
): Promise<IconFile[]> {
  const pngs = ICON_SPECS.map(async (spec) => ({
    fileName: spec.fileName,
    size: spec.size,
    blob: await renderPng(image, spec, options),
  }))

  return Promise.all([renderIco(image, options), ...pngs])
}
