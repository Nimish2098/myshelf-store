export default function UpiPanel({ form, update, error, touch }) {
  return (
    <div className="checkout-fields">
      <p>Choose an app</p>
      <div className="checkout-chips">
        {['Google Pay', 'PhonePe', 'Paytm'].map((app) => (
          <button key={app} type="button" className="chip" aria-pressed={form.upiApp === app}
            onClick={() => update({ upiApp: form.upiApp === app ? '' : app, upiId: '' })}>
            {form.upiApp === app && '✓ '}{app}
          </button>
        ))}
      </div>
      <div className="checkout-field">
        <label htmlFor="upi-id">Or enter your UPI ID</label>
        <input id="upi-id" value={form.upiId} placeholder="name@bank" autoComplete="off"
          onChange={(event) => update({ upiId: event.target.value, upiApp: '' })}
          onBlur={() => touch('upiId')} aria-invalid={Boolean(error)}
          aria-describedby={error ? 'upi-id-error' : undefined} />
        {error && <p id="upi-id-error" className="checkout-error" aria-live="polite">{error}</p>}
      </div>
    </div>
  )
}
