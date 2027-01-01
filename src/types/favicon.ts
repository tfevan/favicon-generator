export interface IconSpec {
  readonly fileName: string
  readonly size: number
  /** Solid fill behind the artwork; transparent when omitted. */
  readonly background?: string
}

export interface GeneratedIcon {
  fileName: string
  size: number
  blob: Blob
  url: string
}

export interface IcoImage {
  size: number
  png: Uint8Array
}

export interface Rect {
  x: number
  y: number
  width: number
  height: number
}

export type GeneratorStatus = 'idle' | 'processing' | 'ready' | 'error'
