export type FitMode = 'contain' | 'cover'

export interface RenderOptions {
  /** Space around the artwork, as a percentage of the icon size. */
  padding: number
  /** Corner radius, as a percentage of the icon size (50 is a circle). */
  radius: number
  /** Solid fill behind the artwork; transparent when null. */
  background: string | null
  fit: FitMode
}

export interface IconSpec {
  readonly fileName: string
  readonly size: number
  /** Apple draws its own mask and paints transparency black. */
  readonly opaque?: boolean
}

export interface IconFile {
  fileName: string
  size: number
  blob: Blob
}

export interface GeneratedIcon extends IconFile {
  url: string
}

export interface IcoImage {
  size: number
  png: Uint8Array
}

export interface ZipEntry {
  name: string
  data: Uint8Array
}

export interface Rect {
  x: number
  y: number
  width: number
  height: number
}

export type GeneratorStatus = 'idle' | 'processing' | 'ready'
