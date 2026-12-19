import { forwardRef } from 'react'

const PaymentFailure = forwardRef(function PaymentFailure({ message, retry, chooseMethod }, ref) {
  return (
    <section className="card checkout-section checkout-failure" role="alert" tabIndex={-1} ref={ref}>
      <p>{message}</p>
      <div className="checkout-actions">
        <button type="button" className="btn" onClick={retry}>Try again</button>
        <button type="button" className="btn btn-secondary" onClick={chooseMethod}>Pick another method</button>
      </div>
    </section>
  )
})

export default PaymentFailure
