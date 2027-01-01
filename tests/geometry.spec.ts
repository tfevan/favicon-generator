import { describe, expect, it } from 'vitest'
import { fitRect } from '@/utils/geometry'

describe('fitRect', () => {
  it('fills the canvas with a square source', () => {
    expect(fitRect(100, 100, 32)).toEqual({ x: 0, y: 0, width: 32, height: 32 })
  })

  it('centers a wide source vertically', () => {
    expect(fitRect(200, 100, 32)).toEqual({ x: 0, y: 8, width: 32, height: 16 })
  })

  it('centers a tall source horizontally', () => {
    expect(fitRect(100, 200, 32)).toEqual({ x: 8, y: 0, width: 16, height: 32 })
  })

  it('crops the overflow in cover mode', () => {
    expect(fitRect(200, 100, 32, 'cover')).toEqual({ x: -16, y: 0, width: 64, height: 32 })
  })

  it('applies padding on every side', () => {
    expect(fitRect(100, 100, 100, 'contain', 10)).toEqual({ x: 10, y: 10, width: 80, height: 80 })
  })
})
