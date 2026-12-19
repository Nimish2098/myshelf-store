const isText = (value) => typeof value === 'string' && value.length > 0
const isAmount = (value) => Number.isSafeInteger(value) && value >= 0

// Reject incomplete or inconsistent snapshots rather than showing a broken receipt.
function isValidOrder(order) {
  if (!order || !isText(order.orderId) || !isAmount(order.amount) ||
      !isText(order.method) || !isText(order.paidAt) || !Number.isFinite(Date.parse(order.paidAt)) ||
      !Number.isFinite(estimatedDelivery(order.paidAt).getTime()) ||
      !(order.couponCode === null || isText(order.couponCode)) || !Array.isArray(order.items)) return false

  if (!order.items.every((item) => item &&
    ['name', 'variantLabel', 'variant', 'image'].every((key) => isText(item[key])) &&
    Number.isInteger(item.qty) && item.qty > 0 && isAmount(item.price) &&
    Number.isSafeInteger(item.price * item.qty))) return false

  if (!order.address || !['name', 'line', 'city', 'pincode', 'phone'].every((key) => isText(order.address[key]))) return false
  const pricing = order.pricing
  if (!pricing || !['totalMRP', 'productDiscount', 'couponDiscount', 'delivery', 'payable'].every((key) => isAmount(pricing[key]))) return false
  if (pricing.lines !== undefined && (!Array.isArray(pricing.lines) || pricing.lines.length !== order.items.length ||
      !pricing.lines.every((line, index) => line && isText(line.key) && isAmount(line.lineTotal) &&
        isAmount(line.lineMRP) && line.lineMRP >= line.lineTotal &&
        line.lineTotal === order.items[index].price * order.items[index].qty))) return false
  const subtotal = order.items.reduce((sum, item) => sum + item.price * item.qty, 0)
  return Number.isSafeInteger(subtotal) && subtotal === pricing.totalMRP - pricing.productDiscount &&
    pricing.couponDiscount <= subtotal && pricing.payable === order.amount &&
    pricing.totalMRP - pricing.productDiscount - pricing.couponDiscount + pricing.delivery === pricing.payable
}

// Read the checkout snapshot without letting unavailable storage break the page.
export function loadLastOrder() {
  try {
    const order = JSON.parse(localStorage.getItem('myshelf-last-order'))
    return isValidOrder(order) ? order : null
  } catch {
    return null
  }
}

// Older receipts contain item prices and quantities but no saved line breakdown.
export function receiptLines(order) {
  return order.pricing.lines ?? order.items.map((item) => ({ lineTotal: item.price * item.qty }))
}

// Delivery is estimated four days after payment.
export function estimatedDelivery(paidAtIso) {
  return new Date(new Date(paidAtIso).getTime() + 4 * 24 * 60 * 60 * 1000)
}

export function formatDateTimeIST(iso) {
  return new Date(iso).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric',
    hour: 'numeric', minute: '2-digit', hour12: true,
  })
}

export function formatDeliveryDate(date) {
  return date.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })
}
