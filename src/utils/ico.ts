import type { IcoImage } from '@/types/favicon'

const HEADER_SIZE = 6
const ENTRY_SIZE = 16
const ICON_TYPE = 1
const MAX_DIMENSION = 256

/**
 * Packs PNG images into a multi-resolution ICO container.
 *
 * @see https://learn.microsoft.com/en-us/previous-versions/ms997538(v=msdn.10)
 */
export function encodeIco(images: readonly IcoImage[]): Uint8Array<ArrayBuffer> {
  if (images.length === 0) {
    throw new Error('At least one image is required to build an ICO file.')
  }

  if (images.some(({ size }) => !Number.isInteger(size) || size < 1 || size > MAX_DIMENSION)) {
    throw new RangeError(`ICO images must be between 1 and ${MAX_DIMENSION} pixels.`)
  }

  const directorySize = HEADER_SIZE + ENTRY_SIZE * images.length
  const totalSize = images.reduce((sum, { png }) => sum + png.length, directorySize)
  const output = new Uint8Array(totalSize)
  const view = new DataView(output.buffer)

  view.setUint16(2, ICON_TYPE, true)
  view.setUint16(4, images.length, true)

  let offset = directorySize

  images.forEach(({ size, png }, index) => {
    const entry = HEADER_SIZE + ENTRY_SIZE * index
    // The format stores 256 as 0 because each dimension is a single byte.
    const dimension = size === MAX_DIMENSION ? 0 : size

    view.setUint8(entry, dimension)
    view.setUint8(entry + 1, dimension)
    view.setUint16(entry + 4, 1, true) // color planes
    view.setUint16(entry + 6, 32, true) // bits per pixel
    view.setUint32(entry + 8, png.length, true)
    view.setUint32(entry + 12, offset, true)
    output.set(png, offset)
    offset += png.length
  })

  return output
}
