import { formatINR } from '../lib/format'

export default function PayButton({ payable, valid, processing }) {
  return (
    <button className="btn checkout-pay" type="submit" form="checkout-form" disabled={!valid || processing}>
      {processing ? <><span className="checkout-spinner" aria-hidden="true" />Processing...</> : `Pay ${formatINR(payable)}`}
    </button>
  )
}
