import { describe, expect, it } from 'vitest'
import { computePricing, couponDiscount, couponIssue } from '../src/lib/pricing'

const coupon = { expiry: '2027-12-31', type: 'flat', value: 200, minOrder: 1500 }

describe('pricing', () => {
  it('keeps a coupon valid through the end of its expiry day in India', () => {
    const beforeExpiry = new Date('2027-12-31T18:29:59.999Z')
    const afterExpiry = new Date('2027-12-31T18:30:00.000Z')
    expect(couponIssue(coupon, 1600, beforeExpiry)).toBeNull()
    expect(couponDiscount(coupon, 1600, beforeExpiry)).toBe(200)
    expect(couponIssue(coupon, 1600, afterExpiry)).toBe('Expired')
    expect(couponDiscount(coupon, 1600, afterExpiry)).toBe(0)
  })

  it('formats the amount needed to unlock a coupon', () => {
    expect(couponIssue(coupon, 200, new Date('2027-01-01T00:00:00Z'))).toBe('Add ₹1,300 more to unlock')
    expect(couponIssue(coupon, 1260, new Date('2027-01-01T00:00:00Z'))).toBe('Add ₹240 more to unlock')
  })

  it('provides each bag line total with the order totals', () => {
    const pricing = computePricing([{ key: 'bottle|Daily', price: 899, mrp: 1299, qty: 2 }], null)
    expect(pricing.lines).toEqual([{ key: 'bottle|Daily', lineTotal: 1798, lineMRP: 2598 }])
    expect(pricing.payable).toBe(1798)
  })
})
