import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import SuccessCheck from '../components/SuccessCheck'
import { formatINR } from '../lib/format'
import { estimatedDelivery, formatDateTimeIST, formatDeliveryDate, loadLastOrder } from '../lib/order'
import { useBag } from '../state/BagContext'

export default function Success() {
  const [order] = useState(loadLastOrder)
  const [storageError, setStorageError] = useState('')
  const { dispatch } = useBag()
  const navigate = useNavigate()
  const headingRef = useRef(null)

  useEffect(() => {
    document.title = 'Order placed | myshelf-store'
    headingRef.current?.focus()
  }, [])

  function continueShopping() {
    dispatch({ type: 'CLEAR' })
    try {
      localStorage.removeItem('myshelf-last-order')
    } catch {
      setStorageError('Could not remove your saved receipt. Please check your browser storage and try again.')
      return
    }
    navigate('/', { replace: true })
  }

  if (!order) return <Navigate to="/" replace />

  const { address, pricing } = order

  return (
    <div className="success">
      <section className="card success-hero">
        <SuccessCheck />
        <h1 ref={headingRef} tabIndex={-1}>ORDER PLACED</h1>
        <p>Thanks! Your order is on its way.</p>
        <span className="success-visually-hidden" role="status">
          Order placed. Order ID {order.orderId}. Amount paid {formatINR(order.amount)}
        </span>
      </section>

      <hr className="shelf-line" />
      <div className="success-layout">
        <section className="card success-details">
          <h2>Order details</h2>
          <dl>
            <div><dt>Order ID</dt><dd className="success-order-id">{order.orderId}</dd></div>
            <div><dt>Amount paid</dt><dd>{formatINR(order.amount)}</dd></div>
            <div><dt>Payment method</dt><dd>{order.method}</dd></div>
            <div><dt>Date and time</dt><dd>{formatDateTimeIST(order.paidAt)} IST</dd></div>
            <div><dt>Estimated delivery</dt><dd>{formatDeliveryDate(estimatedDelivery(order.paidAt))}</dd></div>
            <div>
              <dt>Delivering to</dt>
              <dd>{address.name}<br />{address.line}<br />{address.city} {address.pincode}<br />{address.phone}</dd>
            </div>
            {order.couponCode != null && <div><dt>Coupon used</dt><dd>{order.couponCode}</dd></div>}
          </dl>
        </section>

        <div className="success-summary">
          <section aria-labelledby="success-items-heading">
            <h2 id="success-items-heading">Items summary</h2>
            <ul className="success-items">
              {order.items.map((item, index) => (
                <li className="card success-item" key={`${item.name}-${item.variant}-${index}`}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.variantLabel}: {item.variant}</p>
                    <p>Qty {item.qty}</p>
                    <strong>{formatINR(item.price * item.qty)}</strong>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section className="card success-totals" aria-labelledby="success-totals-heading">
            <h2 id="success-totals-heading">Totals recap</h2>
            <table>
              <tbody>
                <tr><th scope="row">Total MRP</th><td>{formatINR(pricing.totalMRP)}</td></tr>
                <tr><th scope="row">Discount</th><td>−{formatINR(pricing.productDiscount)}</td></tr>
                {pricing.couponDiscount > 0 && <tr><th scope="row">Coupon discount</th><td>−{formatINR(pricing.couponDiscount)}</td></tr>}
                <tr><th scope="row">Delivery</th><td>{pricing.delivery === 0 ? 'FREE' : formatINR(pricing.delivery)}</td></tr>
                <tr className="dark-ink"><th scope="row">Amount paid</th><td>{formatINR(pricing.payable)}</td></tr>
              </tbody>
            </table>
          </section>
        </div>
      </div>
      <hr className="shelf-line" />
      <div className="success-actions">
        <button className="btn" type="button" onClick={continueShopping}>Continue shopping</button>
        <button className="btn btn-secondary" type="button" onClick={() => window.print()}>Print receipt</button>
      </div>
      <p className="success-error" role="alert">{storageError}</p>
    </div>
  )
}
