import type { Rect } from '@/types/favicon'

/** Centers a source inside a square canvas without distorting its aspect ratio. */
export function containRect(sourceWidth: number, sourceHeight: number, size: number): Rect {
  const scale = Math.min(size / sourceWidth, size / sourceHeight)
  const width = sourceWidth * scale
  const height = sourceHeight * scale

  return { x: (size - width) / 2, y: (size - height) / 2, width, height }
}
