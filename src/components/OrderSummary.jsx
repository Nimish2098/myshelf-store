import { formatINR } from '../lib/format'
import PayButton from './PayButton'
import PriceBreakdown from './PriceBreakdown'

export default function OrderSummary({ count, coupon, payable, valid, processing }) {
  const button = <PayButton payable={payable} valid={valid} processing={processing} />
  return (
    <aside className="checkout-summary" aria-label="Order summary">
      <div className="checkout-summary-desktop">
        <div className="card checkout-section">
          <h2>Order summary</h2>
          <p>{count} {count === 1 ? 'item' : 'items'}</p>
          {coupon && <p>Coupon: <strong>{coupon.code}</strong></p>}
        </div>
        <PriceBreakdown />
        {button}
      </div>
      <div className="checkout-summary-mobile">
        <details>
          <summary>View breakdown</summary>
          <div className="checkout-mobile-breakdown">
            <p>{count} {count === 1 ? 'item' : 'items'}{coupon ? ` · Coupon: ${coupon.code}` : ''}</p>
            <PriceBreakdown />
          </div>
        </details>
        <div className="checkout-mobile-pay">
          <strong>Amount payable<br />{formatINR(payable)}</strong>
          {button}
        </div>
      </div>
    </aside>
  )
}
