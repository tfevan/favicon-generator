import { describe, expect, it } from 'vitest'
import { crc32, createZip } from '@/utils/zip'

const encode = (text: string): Uint8Array => new TextEncoder().encode(text)

describe('crc32', () => {
  it('matches the standard check value', () => {
    expect(crc32(encode('123456789'))).toBe(0xcbf43926)
  })
})

describe('createZip', () => {
  it('writes local headers, a central directory and an end record', () => {
    const zip = createZip([
      { name: 'a.txt', data: encode('hello') },
      { name: 'b.txt', data: encode('world') },
    ])
    const view = new DataView(zip.buffer)
    const end = zip.length - 22

    expect(view.getUint32(0, true)).toBe(0x04034b50)
    expect(view.getUint32(end, true)).toBe(0x06054b50)
    expect(view.getUint16(end + 10, true)).toBe(2)
    expect(view.getUint32(view.getUint32(end + 16, true), true)).toBe(0x02014b50)
  })
})
