import type { IconSpec } from '@/types/favicon'

export const ACCEPTED_MIME_TYPES: readonly string[] = [
  'image/png',
  'image/jpeg',
  'image/svg+xml',
  'image/webp',
]

export const MAX_FILE_SIZE = 10 * 1024 * 1024

export const ICO_SIZES: readonly number[] = [16, 32, 48]

export const ICON_SPECS: readonly IconSpec[] = [
  { fileName: 'favicon-16x16.png', size: 16 },
  { fileName: 'favicon-32x32.png', size: 32 },
  { fileName: 'favicon-48x48.png', size: 48 },
  // iOS paints transparent pixels black, so this icon gets a solid background.
  { fileName: 'apple-touch-icon.png', size: 180, background: '#ffffff' },
  { fileName: 'android-chrome-192x192.png', size: 192 },
  { fileName: 'android-chrome-512x512.png', size: 512 },
]
