import { describe, expect, it } from 'vitest'
import { containRect } from '@/utils/geometry'

describe('containRect', () => {
  it('fills the canvas with a square source', () => {
    expect(containRect(100, 100, 32)).toEqual({ x: 0, y: 0, width: 32, height: 32 })
  })

  it('centers a wide source vertically', () => {
    expect(containRect(200, 100, 32)).toEqual({ x: 0, y: 8, width: 32, height: 16 })
  })

  it('centers a tall source horizontally', () => {
    expect(containRect(100, 200, 32)).toEqual({ x: 8, y: 0, width: 16, height: 32 })
  })
})
