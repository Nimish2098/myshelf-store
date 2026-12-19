// Read the checkout snapshot without letting unavailable storage break the page.
export function loadLastOrder() {
  try {
    const order = JSON.parse(localStorage.getItem('myshelf-last-order'))
    if (!order || !order.orderId || typeof order.amount !== 'number' || !Array.isArray(order.items)) return null
    return order
  } catch {
    return null
  }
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
