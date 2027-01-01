import { describe, expect, it } from 'vitest'
import { encodeIco } from '@/utils/ico'

const png = (length: number, fill: number): Uint8Array => new Uint8Array(length).fill(fill)

describe('encodeIco', () => {
  it('writes the header, directory and image data', () => {
    const ico = encodeIco([
      { size: 16, png: png(3, 1) },
      { size: 32, png: png(5, 2) },
    ])
    const view = new DataView(ico.buffer)

    expect(view.getUint16(0, true)).toBe(0)
    expect(view.getUint16(2, true)).toBe(1)
    expect(view.getUint16(4, true)).toBe(2)
    expect(view.getUint8(6)).toBe(16)
    expect(view.getUint32(14, true)).toBe(3)
    expect(view.getUint32(18, true)).toBe(38)
    expect(view.getUint32(34, true)).toBe(41)
    expect([...ico.slice(38)]).toEqual([1, 1, 1, 2, 2, 2, 2, 2])
  })

  it('stores a 256px dimension as zero', () => {
    const ico = encodeIco([{ size: 256, png: png(1, 1) }])

    expect(ico[6]).toBe(0)
    expect(ico[7]).toBe(0)
  })

  it('rejects an empty list', () => {
    expect(() => encodeIco([])).toThrow('At least one image')
  })

  it.each([0, 257, 16.5])('rejects the invalid size %s', (size) => {
    expect(() => encodeIco([{ size, png: png(1, 1) }])).toThrow(RangeError)
  })
})
