import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BagItem from '../components/BagItem.jsx'
import PriceBreakdown from '../components/PriceBreakdown.jsx'
import { formatINR } from '../lib/format'
import { FREE_DELIVERY_ABOVE } from '../lib/pricing'
import { useBag } from '../state/BagContext'

export default function Bag() {
  const { items, coupon, couponDropped, pricing, count, dispatch } = useBag()

  useEffect(() => {
    document.title = 'Bag | myshelf-store'
  }, [])

  return (
    <section className={`bag${items.length ? ' bag-filled' : ''}`}>
      <header className="bag-heading">
        <h1>YOUR BAG</h1>
        <p aria-live="polite">{count} {count === 1 ? 'item' : 'items'}</p>
      </header>
      <hr className="shelf-line" />

      {items.length === 0 ? (
        <div className="card bag-empty">
          <h2>Your bag is empty</h2>
          <p>There is plenty more to discover on the shelf.</p>
          <Link className="btn bag-link" to="/">Back to the shelf</Link>
        </div>
      ) : (
        <div className="bag-layout">
          <div className="bag-items-column">
            <ul className="bag-items">
              {items.map((item, index) => <BagItem key={item.key} item={item} lineTotal={pricing.lines[index].lineTotal} dispatch={dispatch} />)}
            </ul>

            {pricing.totalSavings > 0 && (
              <p className="badge bag-savings">You're saving {formatINR(pricing.totalSavings)}</p>
            )}

            <div className="card bag-delivery">
              {pricing.amountForFreeDelivery > 0 ? (
                <>
                  <p>Add {formatINR(pricing.amountForFreeDelivery)} more for free delivery</p>
                  {/* The pricing state supplies the remaining amount, not the progress so far. */}
                  <div
                    className="bag-progress"
                    role="progressbar"
                    aria-label="Progress to free delivery"
                    aria-valuemin={0}
                    aria-valuemax={FREE_DELIVERY_ABOVE}
                    aria-valuenow={FREE_DELIVERY_ABOVE - pricing.amountForFreeDelivery}
                  >
                    <span style={{ width: `${(FREE_DELIVERY_ABOVE - pricing.amountForFreeDelivery) / FREE_DELIVERY_ABOVE * 100}%` }} />
                  </div>
                </>
              ) : <p>You've got free delivery</p>}
            </div>
          </div>

          <aside className="bag-summary" aria-label="Bag summary">
            <section className="card bag-coupon">
              <h2>Coupon</h2>
              {coupon ? (
                <>
                  <p><strong>{coupon.code}</strong> — {coupon.title}</p>
                  <p>You save {formatINR(pricing.couponDiscount)}</p>
                  <button className="btn btn-secondary" type="button" onClick={() => dispatch({ type: 'REMOVE_COUPON' })}>
                    Remove
                  </button>
                </>
              ) : (
                <Link className="btn btn-secondary bag-link" to="/coupons">Apply coupon</Link>
              )}
              <p className="bag-coupon-message" aria-live="polite">
                {couponDropped ? 'Coupon removed because your bag is now below its minimum order.' : ''}
              </p>
            </section>
            <PriceBreakdown />
            <div className="bag-checkout-bar">
              <Link className="btn bag-checkout" to="/checkout">
                <span className="bag-checkout-desktop">Proceed to checkout</span>
                <span className="bag-checkout-mobile">Checkout • {formatINR(pricing.payable)}</span>
              </Link>
            </div>
          </aside>
        </div>
      )}
    </section>
  )
}
