import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import AddressSection from '../components/AddressSection'
import OrderSummary from '../components/OrderSummary'
import PaymentFailure from '../components/PaymentFailure'
import PaymentMethods from '../components/PaymentMethods'
import { methodLabel, validatePayment } from '../lib/paymentValidation'
import { useBag } from '../state/BagContext'

const methods = ['upi', 'card', 'netbanking', 'cod']
const initialForm = { upiApp: '', upiId: '', number: '', expiry: '', cvv: '', name: '', bank: '' }
// Keep valid mock phone values in order data while displaying the requested mask.
const savedAddresses = [
  { label: 'Home', name: 'Nimish Rao', line: '221B MG Road', city: 'Bengaluru, Karnataka', pincode: '560001', phone: '9876543210', phoneDisplay: '93013xxxx' },
  { label: 'Work', name: 'Nimish Rao', line: '42 Sample Street', city: 'Bengaluru, Karnataka', pincode: '560002', phone: '9876543211', phoneDisplay: '93013xxxx' },
]

export default function Checkout() {
  const { items, coupon, pricing, count } = useBag()
  const navigate = useNavigate()
  const [initialMethod] = useState(() => {
    try {
      const saved = localStorage.getItem('myshelf-last-method')
      return { value: methods.includes(saved) ? saved : 'upi', error: null }
    } catch {
      return { value: 'upi', error: 'Browser storage is unavailable. Your mock order cannot be saved.' }
    }
  })
  const [method, setMethod] = useState(initialMethod.value)
  const [form, setForm] = useState(initialForm)
  const [address, setAddress] = useState(savedAddresses[0])
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [failure, setFailure] = useState(initialMethod.error)
  const processingRef = useRef(false)
  const timeoutRef = useRef(null)
  const failureRef = useRef(null)
  const validation = validatePayment(method, form)
  const canPay = validation.valid && !(method === 'cod' && pricing.payable >= 5000)
  const visibleErrors = Object.fromEntries(Object.entries(validation.errors).filter(([field]) => touched[field] || submitted))

  useEffect(() => {
    document.title = 'Checkout | myshelf-store'
    return () => clearTimeout(timeoutRef.current)
  }, [])
  useEffect(() => {
    if (method === 'cod' && pricing.payable >= 5000) setMethod('upi')
  }, [method, pricing.payable])
  useEffect(() => {
    if (failure) failureRef.current?.focus()
  }, [failure])

  function focusPayment() {
    const firstInvalid = document.querySelector('#payment-panel [aria-invalid="true"]')
    const firstField = document.querySelector('#payment-panel input:not(:disabled), #payment-panel button:not(:disabled), #payment-panel select:not(:disabled)') || document.querySelector('#payment-methods input:checked')
    ;(firstInvalid || firstField)?.focus()
  }

  function handlePay(event) {
    event.preventDefault()
    if (processingRef.current) return
    setSubmitted(true)
    if (!canPay || !items.length) return
    processingRef.current = true
    setProcessing(true)
    setFailure(null)
    timeoutRef.current = setTimeout(() => {
      if (method === 'upi' && form.upiId.trim().toLowerCase() === 'fail@upi') {
        setFailure('Payment failed. Your bank declined the request. You have not been charged.')
        setProcessing(false)
        processingRef.current = false
        return
      }
      const { totalMRP, productDiscount, couponDiscount, delivery, payable, lines } = pricing
      const order = {
        orderId: `MS${String(Math.floor(Math.random() * 100000000)).padStart(8, '0')}`,
        amount: payable, method: methodLabel(method, form), paidAt: new Date().toISOString(),
        couponCode: coupon ? coupon.code : null,
        items: items.map(({ name, variantLabel, variant, qty, price, image }) => ({ name, variantLabel, variant, qty, price, image })),
        pricing: { totalMRP, productDiscount, couponDiscount, delivery, payable, lines },
        address,
      }
      try {
        localStorage.setItem('myshelf-last-method', method)
        localStorage.setItem('myshelf-last-order', JSON.stringify(order))
      } catch {
        setFailure('Could not save your mock order. Please check your browser storage and try again.')
        setProcessing(false)
        processingRef.current = false
        return
      }
      navigate('/success', { replace: true })
    }, 2000)
  }

  if (!items.length && !processing) return <Navigate to="/bag" replace />
  return (
    <div className="checkout">
      <header className="checkout-heading"><h1>Checkout</h1></header>
      <div className="card checkout-banner">Mock checkout. No real money moves. Your order and payment method are saved in this browser; card details are not stored. Test card: 4111 1111 1111 1111, any future expiry, any 3-digit CVV. Use UPI ID fail@upi to see a failed payment.</div>
      <hr className="shelf-line" />
      <div className="checkout-layout">
        <form id="checkout-form" noValidate onSubmit={handlePay} aria-busy={processing}>
          <fieldset className="checkout-form-fields" disabled={processing}>
            <AddressSection address={address} savedAddresses={savedAddresses} onChange={setAddress} />
            <PaymentMethods method={method} setMethod={(value) => { setMethod(value); setTouched({}); setSubmitted(false) }}
              form={form} update={(values) => setForm((current) => ({ ...current, ...values }))}
              errors={visibleErrors} touch={(field) => setTouched((current) => ({ ...current, [field]: true }))}
              payable={pricing.payable} />
            {failure && <PaymentFailure ref={failureRef} message={failure}
              retry={() => { setFailure(null); focusPayment() }}
              chooseMethod={() => { setFailure(null); document.getElementById('payment-methods')?.scrollIntoView({ block: 'start' }); focusPayment() }} />}
          </fieldset>
        </form>
        <OrderSummary count={count} coupon={coupon} payable={pricing.payable} valid={canPay} processing={processing} />
      </div>
    </div>
  )
}
