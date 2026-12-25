import { describe, expect, it } from 'vitest'
import { centroDe, corona, mezclar, punto } from './geometria'

describe('geometría de las ruedas', () => {
  it('coloca el primer sector arriba y el tercero a la derecha', () => {
    const arriba = punto(100, centroDe(0))
    expect(arriba.x).toBeCloseTo(0)
    expect(arriba.y).toBeCloseTo(-100)
    expect(punto(100, centroDe(2)).x).toBeCloseTo(100)
  })

  it('traza una corona cerrada', () => {
    expect(corona(10, 20, 0, 90)).toBe('M10.0 0.0L20.0 0.0A20 20 0 0 1 0.0 20.0L0.0 10.0A10 10 0 0 0 10.0 0.0Z')
  })

  it('mezcla colores', () => {
    expect(mezclar('#000000', '#ffffff', 0)).toBe('#000000')
    expect(mezclar('#000000', '#ffffff', 1)).toBe('#ffffff')
    expect(mezclar('#000000', '#ffffff', 0.5)).toBe('#808080')
  })
})
