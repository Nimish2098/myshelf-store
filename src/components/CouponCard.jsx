import { formatINR } from '../lib/format'

export default function CouponCard({ coupon, issue, saving, isBest, isApplied, onApply, onRemove }) {
  const expiry = new Date(coupon.expiry).toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  return (
    <article className={`card coupon-card${issue !== null ? ' coupon-card-unavailable' : ''}`}>
      {isBest && <span className="badge coupon-best">BEST OFFER</span>}
      <p className="coupon-code">{coupon.code}</p>
      <h3>{coupon.title}</h3>
      <p>{coupon.description}</p>
      <p>Min order {formatINR(coupon.minOrder)}</p>
      <p>Expires {expiry}</p>
      {issue === null ? (
        <p className="coupon-saving">You save {formatINR(saving)}</p>
      ) : (
        <p className="coupon-reason"><strong>Unavailable: {issue}</strong></p>
      )}
      {isApplied ? (
        <div className="coupon-action">
          <strong>APPLIED</strong>
          <button className="btn btn-secondary" type="button" onClick={onRemove}>Remove</button>
        </div>
      ) : (
        <button
          className="btn coupon-apply"
          type="button"
          disabled={issue !== null}
          aria-label={`Apply coupon ${coupon.code}`}
          onClick={() => onApply(coupon)}
        >
          Apply
        </button>
      )}
    </article>
  )
}
