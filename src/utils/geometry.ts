import type { FitMode, Rect } from '@/types/favicon'

/** Centers a source inside a padded square without distorting its aspect ratio. */
export function fitRect(
  sourceWidth: number,
  sourceHeight: number,
  size: number,
  fit: FitMode = 'contain',
  padding = 0,
): Rect {
  const box = size * (1 - (padding * 2) / 100)
  const pick = fit === 'cover' ? Math.max : Math.min
  const scale = pick(box / sourceWidth, box / sourceHeight)
  const width = sourceWidth * scale
  const height = sourceHeight * scale

  return { x: (size - width) / 2, y: (size - height) / 2, width, height }
}
