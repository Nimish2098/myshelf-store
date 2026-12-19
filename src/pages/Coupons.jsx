import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import CouponCard from '../components/CouponCard.jsx'
import { coupons } from '../data/coupons'
import { couponDiscount, couponIssue } from '../lib/pricing'
import { useBag } from '../state/BagContext'

export default function Coupons() {
  const { subtotal, coupon: applied, items, dispatch } = useBag()
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    document.title = 'Coupons | myshelf-store'
  }, [])

  function applyCoupon(coupon) {
    dispatch({ type: 'APPLY_COUPON', coupon })
    navigate('/bag')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const enteredCode = code.trim().toUpperCase()
    if (!enteredCode) {
      setError('Enter a coupon code')
      return
    }

    const coupon = coupons.find((item) => item.code === enteredCode)
    if (!coupon) {
      setError("This code doesn't exist")
      return
    }

    const issue = couponIssue(coupon, subtotal)
    if (issue !== null) {
      setError(issue === 'Expired' ? 'This coupon has expired' : issue)
      return
    }
    applyCoupon(coupon)
  }

  // Keep the original order for unavailable offers and sort only available ones.
  const offers = coupons.map((coupon) => ({
    coupon,
    issue: couponIssue(coupon, subtotal),
    saving: couponDiscount(coupon, subtotal),
  }))
  const available = offers.filter((offer) => offer.issue === null)
    .sort((a, b) => b.saving - a.saving)
  const unavailable = offers.filter((offer) => offer.issue !== null)

  function renderOffers(offersToRender, showBest = false) {
    return (
      <div className="coupon-grid">
        {offersToRender.map(({ coupon, issue, saving }, index) => (
          <CouponCard
            key={coupon.code}
            coupon={coupon}
            issue={issue}
            saving={saving}
            isBest={showBest && index === 0 && saving > 0}
            isApplied={Boolean(applied && applied.code === coupon.code)}
            onApply={applyCoupon}
            onRemove={() => dispatch({ type: 'REMOVE_COUPON' })}
          />
        ))}
      </div>
    )
  }

  return (
    <section className="coupons">
      <header className="coupons-heading">
        <h1>COUPONS</h1>
        <Link className="coupons-back" to="/bag">Back to bag</Link>
      </header>
      <hr className="shelf-line" />

      {items.length === 0 ? (
        <div className="card coupons-empty">
          <p>Your bag is empty. Add something to see which coupons you can use.</p>
          <Link className="btn coupons-link" to="/">Back to the shelf</Link>
        </div>
      ) : (
        <>
          <form className="card coupon-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="coupon-code">Have a code?</label>
            <div className="coupon-form-controls">
              <input
                id="coupon-code"
                type="text"
                value={code}
                onChange={(event) => {
                  setCode(event.target.value)
                  setError('')
                }}
                autoCapitalize="characters"
                autoComplete="off"
                spellCheck={false}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'coupon-error' : undefined}
              />
              <button className="btn" type="submit">Apply</button>
            </div>
            {error && <p id="coupon-error" className="coupon-error" role="alert" aria-live="polite">{error}</p>}
          </form>

          <hr className="shelf-line" />
          <section aria-label="Available coupons">
            {available.length ? (
              <>
                <h2>AVAILABLE ({available.length})</h2>
                {renderOffers(available, true)}
              </>
            ) : <p>No available coupons.</p>}
          </section>

          <hr className="shelf-line" />
          <section aria-label="Unavailable coupons">
            {unavailable.length ? (
              <>
                <h2>UNAVAILABLE ({unavailable.length})</h2>
                {renderOffers(unavailable)}
              </>
            ) : <p>No unavailable coupons.</p>}
          </section>
        </>
      )}
    </section>
  )
}
