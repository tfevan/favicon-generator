import type { IconSpec, RenderOptions } from '@/types/favicon'
import { fitRect } from './geometry'

/** Used for SVG files that declare no intrinsic dimensions. */
const FALLBACK_DIMENSION = 512

export async function loadImage(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file)
  const image = new Image()
  image.src = url

  try {
    await image.decode()
    return image
  } catch {
    throw new Error('The image could not be read. It may be corrupted.')
  } finally {
    URL.revokeObjectURL(url)
  }
}

export function renderPng(
  image: HTMLImageElement,
  { size, opaque }: Pick<IconSpec, 'size' | 'opaque'>,
  { padding, radius, background, fit }: RenderOptions,
): Promise<Blob> {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size

  const context = canvas.getContext('2d')

  if (!context) {
    return Promise.reject(new Error('Canvas is not supported in this browser.'))
  }

  context.imageSmoothingEnabled = true
  context.imageSmoothingQuality = 'high'

  if (!opaque && radius > 0) {
    context.beginPath()
    context.roundRect(0, 0, size, size, (size * radius) / 100)
    context.clip()
  }

  const fill = background ?? (opaque ? '#ffffff' : null)

  if (fill) {
    context.fillStyle = fill
    context.fillRect(0, 0, size, size)
  }

  // Keeps a cropped ("cover") image inside the padded area.
  const inset = (size * padding) / 100
  context.beginPath()
  context.rect(inset, inset, size - inset * 2, size - inset * 2)
  context.clip()

  const { x, y, width, height } = fitRect(
    image.naturalWidth || FALLBACK_DIMENSION,
    image.naturalHeight || FALLBACK_DIMENSION,
    size,
    fit,
    padding,
  )
  context.drawImage(image, x, y, width, height)

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob)
      } else {
        reject(new Error('Failed to export the icon.'))
      }
    }, 'image/png')
  })
}
