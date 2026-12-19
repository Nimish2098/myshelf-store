import { describe, expect, it } from 'vitest'
import { methodLabel, validatePayment } from './paymentValidation'

describe('payment validation', () => {
  it('accepts a known UPI app or valid ID, but never ignores an invalid ID', () => {
    expect(validatePayment('upi', { upiApp: 'Google Pay', upiId: '' }).valid).toBe(true)
    expect(validatePayment('upi', { upiApp: '', upiId: 'name@bank' }).valid).toBe(true)
    expect(validatePayment('upi', { upiApp: 'Google Pay', upiId: 'bad' }).errors.upiId).toBe('Enter a valid UPI ID, like name@bank')
    expect(validatePayment('upi', { upiApp: 'Unknown', upiId: '' }).valid).toBe(false)
  })

  it('reports each invalid card field and accepts a valid card', () => {
    expect(Object.keys(validatePayment('card', { number: '', expiry: '', cvv: '', name: '' }).errors)).toEqual(['number', 'expiry', 'cvv', 'name'])
    const future = new Date()
    future.setFullYear(future.getFullYear() + 1)
    const expiry = `${String(future.getMonth() + 1).padStart(2, '0')}/${String(future.getFullYear()).slice(-2)}`
    expect(validatePayment('card', { number: '4111 1111 1111 1111', expiry, cvv: '123', name: 'Test Person' }).valid).toBe(true)
  })

  it('requires a bank, accepts COD, and rejects unknown methods', () => {
    expect(validatePayment('netbanking', { bank: '  ' }).valid).toBe(false)
    expect(validatePayment('netbanking', { bank: 'SBI' }).valid).toBe(true)
    expect(validatePayment('cod', {}).valid).toBe(true)
    expect(validatePayment('unknown', {}).valid).toBe(false)
  })

  it('labels payments without exposing card digits or UPI IDs', () => {
    expect(methodLabel('card', { number: '4111 1111 1111 1111' })).toBe('Card (Visa)')
    expect(methodLabel('upi', { upiApp: 'Google Pay', upiId: '' })).toBe('UPI (Google Pay)')
    expect(methodLabel('upi', { upiApp: '', upiId: 'name@bank' })).toBe('UPI')
    expect(methodLabel('netbanking', { bank: 'HDFC Bank' })).toBe('Net banking (HDFC Bank)')
    expect(methodLabel('cod', {})).toBe('Cash on delivery')
  })
})
