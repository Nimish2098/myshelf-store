import { afterEach, describe, expect, it, vi } from 'vitest'
import { estimatedDelivery, formatDateTimeIST, formatDeliveryDate, loadLastOrder } from '../src/lib/order'

afterEach(() => vi.unstubAllGlobals())

describe('loadLastOrder', () => {
  it('loads a checkout snapshot, including a zero amount', () => {
    const order = { orderId: 'MS123', amount: 0, items: [] }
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

  it('returns null when browser storage is unavailable', () => {
    vi.stubGlobal('localStorage', { getItem: () => { throw new Error('Storage unavailable') } })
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
