import type { IconSpec } from '@/types/favicon'
import { containRect } from './geometry'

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

export function renderPng(image: HTMLImageElement, spec: IconSpec): Promise<Blob> {
  const canvas = document.createElement('canvas')
  canvas.width = spec.size
  canvas.height = spec.size

  const context = canvas.getContext('2d')

  if (!context) {
    return Promise.reject(new Error('Canvas is not supported in this browser.'))
  }

  context.imageSmoothingEnabled = true
  context.imageSmoothingQuality = 'high'

  if (spec.background) {
    context.fillStyle = spec.background
    context.fillRect(0, 0, spec.size, spec.size)
  }

  const { x, y, width, height } = containRect(
    image.naturalWidth || FALLBACK_DIMENSION,
    image.naturalHeight || FALLBACK_DIMENSION,
    spec.size,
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
