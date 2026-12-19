import { afterEach, describe, expect, it, vi } from 'vitest'
import { estimatedDelivery, formatDateTimeIST, formatDeliveryDate, loadLastOrder, receiptLines } from '../src/lib/order'

afterEach(() => vi.unstubAllGlobals())

const order = {
  orderId: 'MS123', amount: 0, method: 'UPI', paidAt: '2026-01-30T12:00:00.000Z',
  couponCode: null, items: [],
  pricing: { totalMRP: 0, productDiscount: 0, couponDiscount: 0, delivery: 0, payable: 0 },
  address: { name: 'Test', line: 'Street', city: 'City', pincode: '560001', phone: '9876543210' },
}

describe('loadLastOrder', () => {
  it('loads a checkout snapshot, including a zero amount', () => {
    vi.stubGlobal('localStorage', { getItem: vi.fn(() => JSON.stringify(order)) })
    expect(loadLastOrder()).toEqual(order)
    expect(localStorage.getItem).toHaveBeenCalledWith('myshelf-last-order')
  })

  it.each([null, '{', '{}', '{"orderId":"MS123","amount":0}', '{"orderId":"MS123","items":[]}'])(
    'rejects missing or invalid saved data: %s',
    (value) => {
      vi.stubGlobal('localStorage', { getItem: () => value })
      expect(loadLastOrder()).toBeNull()
    },
  )

  it.each([
    { ...order, paidAt: 'not-a-date' },
    { ...order, amount: -1 },
    { ...order, address: null },
    { ...order, items: [null] },
    { ...order, pricing: { ...order.pricing, payable: 1 } },
    { ...order, amount: 1, pricing: { ...order.pricing, payable: 1 } },
    { ...order, amount: 1, pricing: { ...order.pricing, totalMRP: 1, payable: 1 } },
  ])('rejects an incomplete or inconsistent receipt', (invalid) => {
    vi.stubGlobal('localStorage', { getItem: () => JSON.stringify(invalid) })
    expect(loadLastOrder()).toBeNull()
  })

  it('returns null when browser storage is unavailable', () => {
    vi.stubGlobal('localStorage', { getItem: () => { throw new Error('Storage unavailable') } })
    expect(loadLastOrder()).toBeNull()
  })

  it('uses saved lines and supports older receipts without them', () => {
    const item = { name: 'Bottle', variantLabel: 'Mode', variant: 'Daily', qty: 2, price: 899, image: '/bottle.jpg' }
    const pricing = { totalMRP: 2598, productDiscount: 800, couponDiscount: 0, delivery: 0, payable: 1798 }
    const receipt = { ...order, amount: 1798, items: [item], pricing }
    vi.stubGlobal('localStorage', { getItem: vi.fn(() => JSON.stringify(receipt)) })
    expect(receiptLines(loadLastOrder())).toEqual([{ lineTotal: 1798 }])

    const lines = [{ key: 'bottle|Daily', lineTotal: 1798, lineMRP: 2598 }]
    localStorage.getItem.mockReturnValue(JSON.stringify({ ...receipt, pricing: { ...pricing, lines } }))
    expect(receiptLines(loadLastOrder())).toEqual(lines)
    localStorage.getItem.mockReturnValue(JSON.stringify({ ...receipt, pricing: { ...pricing, lines: [{ ...lines[0], lineTotal: 1 }] } }))
    expect(loadLastOrder()).toBeNull()
  })
})

describe('receipt dates', () => {
  it('estimates delivery four days after payment across a month boundary', () => {
    expect(estimatedDelivery('2026-01-30T12:00:00.000Z').toISOString()).toBe('2026-02-03T12:00:00.000Z')
  })

  it('formats the payment time in IST', () => {
    expect(formatDateTimeIST('2026-01-30T20:45:00.000Z')).toBe('31 Jan 2026, 2:15 am')
  })

  it('formats the delivery date with weekday, day and month', () => {
    expect(formatDeliveryDate(new Date(2026, 1, 3, 12))).toBe('Tuesday, 3 February')
  })
})
