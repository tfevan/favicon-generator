import type { ZipEntry } from '@/types/favicon'

const LOCAL_HEADER_SIZE = 30
const CENTRAL_HEADER_SIZE = 46
const END_RECORD_SIZE = 22
const VERSION = 20
/** 1 January 1980, the earliest date the format can express. */
const DOS_DATE = 0x21

const CRC_TABLE = Uint32Array.from({ length: 256 }, (_, index) => {
  let value = index
  for (let bit = 0; bit < 8; bit += 1) {
    value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1
  }
  return value >>> 0
})

export function crc32(data: Uint8Array): number {
  let crc = 0xffffffff
  for (const byte of data) {
    crc = (CRC_TABLE[(crc ^ byte) & 0xff] ?? 0) ^ (crc >>> 8)
  }
  return (crc ^ 0xffffffff) >>> 0
}

/** Builds an uncompressed ZIP archive; PNG data barely compresses any further. */
export function createZip(entries: readonly ZipEntry[]): Uint8Array<ArrayBuffer> {
  const encoder = new TextEncoder()
  const files = entries.map(({ name, data }) => ({
    name: encoder.encode(name),
    data,
    crc: crc32(data),
  }))

  const localSize = files.reduce(
    (sum, { name, data }) => sum + LOCAL_HEADER_SIZE + name.length + data.length,
    0,
  )
  const centralSize = files.reduce((sum, { name }) => sum + CENTRAL_HEADER_SIZE + name.length, 0)
  const output = new Uint8Array(localSize + centralSize + END_RECORD_SIZE)
  const view = new DataView(output.buffer)

  let local = 0
  let central = localSize

  for (const { name, data, crc } of files) {
    view.setUint32(local, 0x04034b50, true)
    view.setUint16(local + 4, VERSION, true)
    view.setUint16(local + 12, DOS_DATE, true)
    view.setUint32(local + 14, crc, true)
    view.setUint32(local + 18, data.length, true)
    view.setUint32(local + 22, data.length, true)
    view.setUint16(local + 26, name.length, true)
    output.set(name, local + LOCAL_HEADER_SIZE)
    output.set(data, local + LOCAL_HEADER_SIZE + name.length)

    view.setUint32(central, 0x02014b50, true)
    view.setUint16(central + 4, VERSION, true)
    view.setUint16(central + 6, VERSION, true)
    view.setUint16(central + 14, DOS_DATE, true)
    view.setUint32(central + 16, crc, true)
    view.setUint32(central + 20, data.length, true)
    view.setUint32(central + 24, data.length, true)
    view.setUint16(central + 28, name.length, true)
    view.setUint32(central + 42, local, true)
    output.set(name, central + CENTRAL_HEADER_SIZE)

    local += LOCAL_HEADER_SIZE + name.length + data.length
    central += CENTRAL_HEADER_SIZE + name.length
  }

  view.setUint32(central, 0x06054b50, true)
  view.setUint16(central + 8, files.length, true)
  view.setUint16(central + 10, files.length, true)
  view.setUint32(central + 12, centralSize, true)
  view.setUint32(central + 16, localSize, true)

  return output
}
