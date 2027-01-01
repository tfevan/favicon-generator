import { ACCEPTED_MIME_TYPES, MAX_FILE_SIZE } from './constants'

/** Returns a user-facing error message, or null when the file is usable. */
export function validateImageFile(file: File): string | null {
  if (!ACCEPTED_MIME_TYPES.includes(file.type)) {
    return 'Please choose a PNG, JPG, SVG or WebP image.'
  }

  if (file.size === 0) {
    return 'The selected file is empty.'
  }

  if (file.size > MAX_FILE_SIZE) {
    return 'The image must be 10 MB or smaller.'
  }

  return null
}
