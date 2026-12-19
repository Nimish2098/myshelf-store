import CardPanel from './CardPanel'
import CodPanel from './CodPanel'
import NetBankingPanel from './NetBankingPanel'
import UpiPanel from './UpiPanel'
import { formatINR } from '../lib/format'

export default function PaymentMethods({ method, setMethod, form, update, errors, touch, payable }) {
  const options = [['upi', 'UPI'], ['card', 'Card'], ['netbanking', 'Net banking'], ['cod', 'Cash on delivery']]
  return (
    <section className="card checkout-section" id="payment-methods">
      <fieldset className="checkout-fieldset">
        <legend>Payment method</legend>
        <div className="checkout-methods">
          {options.map(([id, label]) => (
            <label className="checkout-method" key={id}>
              <input type="radio" name="payment-method" value={id} checked={method === id}
                disabled={id === 'cod' && payable >= 5000} onChange={() => setMethod(id)}
                aria-describedby={id === 'cod' && payable >= 5000 ? 'cod-note' : undefined} />
              <span className={`chip${method === id ? ' dark' : ''}`}>{method === id && '✓ '}{label}</span>
            </label>
          ))}
        </div>
        {payable >= 5000 && <p id="cod-note">Cash on delivery is available only for orders under {formatINR(5000)}</p>}
      </fieldset>
      <hr className="shelf-line" />
      <div id="payment-panel">
        {method === 'upi' && <UpiPanel form={form} update={update} error={errors.upiId} touch={touch} />}
        {method === 'card' && <CardPanel form={form} update={update} errors={errors} touch={touch} />}
        {method === 'netbanking' && <NetBankingPanel form={form} update={update} error={errors.bank} touch={touch} />}
        {method === 'cod' && <CodPanel payable={payable} />}
      </div>
    </section>
  )
}
