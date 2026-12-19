import { coupons } from '../data/coupons'
import { DELIVERY_FEE } from './pricing'

const emptyBag = () => ({ items: [], coupon: null, couponDropped: false })
const isText = (value) => typeof value === 'string' && value.length > 0
const isAmount = (value) => Number.isSafeInteger(value) && value >= 0

// Reject incomplete snapshots before pricing or the bag UI reads them.
export function parseSavedBag(raw) {
  if (raw === null) return { bag: emptyBag(), error: '' }

  try {
    const saved = JSON.parse(raw)
    if (!saved || !Array.isArray(saved.items)) throw new Error('Invalid bag')
    const keys = new Set()
    let subtotal = 0
    let totalMRP = 0
    const validItems = saved.items.every((item) => {
      if (!item || !['key', 'id', 'name', 'brand', 'image', 'variantLabel', 'variant'].every((key) => isText(item[key]))) return false
      if (!Array.isArray(item.variants) || !item.variants.every(isText) || !item.variants.includes(item.variant)) return false
      if (!isAmount(item.price) || !isAmount(item.mrp) || item.price > item.mrp ||
          !Number.isInteger(item.qty) || item.qty < 1 || item.qty > 10 ||
          item.key !== `${item.id}|${item.variant}` || keys.has(item.key)) return false
      subtotal += item.price * item.qty
      totalMRP += item.mrp * item.qty
      if (!Number.isSafeInteger(subtotal + DELIVERY_FEE) || !Number.isSafeInteger(totalMRP)) return false
      keys.add(item.key)
      return true
    })
    const coupon = saved.coupon == null ? null : coupons.find((item) => item.code === saved.coupon.code)
    if (!validItems || (saved.coupon != null && !coupon)) throw new Error('Invalid bag')
    return { bag: { items: saved.items, coupon, couponDropped: saved.couponDropped === true }, error: '' }
  } catch {
    return { bag: emptyBag(), error: 'Your saved bag was invalid and has been cleared.' }
  }
}

export function loadSavedBag() {
  try {
    return parseSavedBag(localStorage.getItem('myshelf-bag-v1'))
  } catch {
    return { bag: emptyBag(), error: 'Browser storage is unavailable. Your bag may not be saved.' }
  }
}
