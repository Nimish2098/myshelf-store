import { formatINR } from '../lib/format'
import { useBag } from '../state/BagContext'

export default function PriceBreakdown() {
  // Keep the summary in sync wherever this component is used.
  const { pricing } = useBag()

  return (
    <section className="card price-breakdown" aria-label="Price breakdown">
      <h2>Price breakdown</h2>
      <dl>
        <div><dt>Total MRP</dt><dd>{formatINR(pricing.totalMRP)}</dd></div>
        <div><dt>Discount</dt><dd>−{formatINR(pricing.productDiscount)}</dd></div>
        {pricing.couponDiscount > 0 && (
          <div><dt>Coupon discount</dt><dd>−{formatINR(pricing.couponDiscount)}</dd></div>
        )}
        <div><dt>Delivery fee</dt><dd>{pricing.delivery === 0 ? 'FREE' : formatINR(pricing.delivery)}</dd></div>
        <div className="dark-ink price-payable"><dt>Amount payable</dt><dd>{formatINR(pricing.payable)}</dd></div>
      </dl>
    </section>
  )
}
