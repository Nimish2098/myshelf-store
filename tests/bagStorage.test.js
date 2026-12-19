import { afterEach, describe, expect, it, vi } from 'vitest'
import { loadSavedBag, parseSavedBag } from '../src/lib/bagStorage'
import { coupons } from '../src/data/coupons'

const item = {
  key: 'bottle|Daily', id: 'bottle', name: 'Bottle', brand: 'Shelf', image: '/bottle.jpg',
  variantLabel: 'Mode', variant: 'Daily', variants: ['Daily'], qty: 2, price: 899, mrp: 1299,
}

afterEach(() => vi.unstubAllGlobals())

describe('saved bag validation', () => {
  it('accepts a valid snapshot and restores the known coupon', () => {
    const result = parseSavedBag(JSON.stringify({ items: [item], coupon: { code: coupons[0].code } }))
    expect(result.error).toBe('')
    expect(result.bag.items).toEqual([item])
    expect(result.bag.coupon).toEqual(coupons[0])
  })

  it('treats a missing bag as empty without an error', () => {
    expect(parseSavedBag(null)).toEqual({ bag: { items: [], coupon: null, couponDropped: false }, error: '' })
  })

  it.each([
    '{',
    JSON.stringify({ items: [null] }),
    JSON.stringify({ items: [{ ...item, price: -1 }] }),
    JSON.stringify({ items: [{ ...item, variants: [] }] }),
    JSON.stringify({ items: [{ ...item, qty: 11 }] }),
    JSON.stringify({ items: [item, item] }),
    JSON.stringify({ items: [item], coupon: { code: 'UNKNOWN' } }),
    JSON.stringify({ items: [{ ...item, price: Number.MAX_SAFE_INTEGER, mrp: Number.MAX_SAFE_INTEGER }] }),
  ])('reports a malformed bag without exposing it to pricing', (raw) => {
    const result = parseSavedBag(raw)
    expect(result.bag).toEqual({ items: [], coupon: null, couponDropped: false })
    expect(result.error).toBeTruthy()
  })

  it('reports unavailable browser storage', () => {
    vi.stubGlobal('localStorage', { getItem: () => { throw new Error('Unavailable') } })
    expect(loadSavedBag().error).toMatch(/storage is unavailable/i)
  })
})
