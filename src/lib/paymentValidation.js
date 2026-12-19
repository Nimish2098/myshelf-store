import {
  detectCardBrand, isValidCardName, isValidCardNumber, isValidCVV,
  isValidExpiry, isValidUPI,
} from './validators'

const upiApps = ['Google Pay', 'PhonePe', 'Paytm']

// Keep validation independent of the checkout UI and its touched state.
export function validatePayment(method, form) {
  const errors = {}
  if (method === 'upi') {
    const id = (form.upiId || '').trim()
    if (id ? !isValidUPI(id) : !upiApps.includes(form.upiApp)) {
      errors.upiId = id ? 'Enter a valid UPI ID, like name@bank' : 'Choose a UPI app or enter a UPI ID'
    }
  } else if (method === 'card') {
    if (!isValidCardNumber(form.number)) errors.number = 'Card number looks wrong'
    if (!isValidExpiry(form.expiry)) errors.expiry = 'Card has expired or the date is invalid'
    if (!isValidCVV(form.cvv)) errors.cvv = 'CVV must be 3 digits'
    if (!isValidCardName(form.name)) errors.name = 'Enter the name on the card'
  } else if (method === 'netbanking') {
    if (typeof form.bank !== 'string' || !form.bank.trim()) errors.bank = 'Choose a bank'
  } else if (method !== 'cod') {
    errors.method = 'Choose a payment method'
  }
  return { valid: Object.keys(errors).length === 0, errors }
}

// The receipt label must never contain a card number or other card details.
export function methodLabel(method, form) {
  if (method === 'upi') return upiApps.includes(form.upiApp) && !(form.upiId || '').trim() ? `UPI (${form.upiApp})` : 'UPI'
  if (method === 'card') {
    const brand = detectCardBrand(form.number)
    return brand ? `Card (${brand})` : 'Card'
  }
  if (method === 'netbanking') return form.bank ? `Net banking (${form.bank})` : 'Net banking'
  if (method === 'cod') return 'Cash on delivery'
  return 'Payment'
}
