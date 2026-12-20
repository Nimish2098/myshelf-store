import { useState } from 'react'
import { digitsOnly, isValidPhone, isValidPincode } from '../lib/validators'

const emptyAddress = { name: '', phone: '', line: '', city: '', pincode: '' }

export default function AddressSection({ address, savedAddresses, onChange }) {
  const [mode, setMode] = useState('')
  const [draft, setDraft] = useState(emptyAddress)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const errors = {
    name: draft.name.trim() ? '' : 'Enter a name',
    phone: isValidPhone(draft.phone) ? '' : 'Enter a valid 10-digit phone number',
    line: draft.line.trim() ? '' : 'Enter an address line',
    city: draft.city.trim() ? '' : 'Enter a city',
    pincode: isValidPincode(draft.pincode) ? '' : 'Enter a valid 6-digit pincode',
  }

  function saveAddress() {
    setSubmitted(true)
    if (Object.values(errors).some(Boolean)) return
    onChange({ ...draft, label: 'New address' })
    setMode('')
    setDraft(emptyAddress)
    setTouched({})
    setSubmitted(false)
  }

  return (
    <section className="card checkout-section" aria-labelledby="address-heading">
      <h2 id="address-heading">Delivery address</h2>
      <div className="checkout-address">
        <strong>{address.label}</strong>
        <p>{address.name}<br />{address.line}<br />{address.city} {address.pincode}<br />{address.phoneDisplay || address.phone}</p>
      </div>
      <div className="checkout-actions">
        <button type="button" className="btn btn-secondary" onClick={() => setMode(mode === 'choose' ? '' : 'choose')}>Change</button>
        <button type="button" className="btn" onClick={() => setMode('new')}>Add new address</button>
      </div>
      {mode === 'choose' && (
        <fieldset className="checkout-fieldset">
          <legend>Choose a saved address</legend>
          {savedAddresses.map((saved) => (
            <label className="checkout-address-choice" key={saved.label}>
              <input type="radio" name="address" checked={address === saved} onChange={() => { onChange(saved); setMode('') }} />
              <span><strong>{saved.label}</strong> — {saved.name}, {saved.line}, {saved.city} {saved.pincode}, {saved.phoneDisplay || saved.phone}</span>
            </label>
          ))}
        </fieldset>
      )}
      {mode === 'new' && (
        <div className="checkout-fields">
          <h3>New address</h3>
          {[
            ['name', 'Name', 'text'], ['phone', 'Phone', 'numeric'],
            ['line', 'Address line', 'text'], ['city', 'City', 'text'],
            ['pincode', 'Pincode', 'numeric'],
          ].map(([key, label, inputMode]) => {
            const error = (touched[key] || submitted) && errors[key]
            return (
              <div className="checkout-field" key={key}>
                <label htmlFor={`address-${key}`}>{label}</label>
                <input id={`address-${key}`} inputMode={inputMode} value={draft[key]}
                  maxLength={key === 'phone' ? 10 : key === 'pincode' ? 6 : undefined}
                  onChange={(event) => setDraft({ ...draft, [key]: inputMode === 'numeric' ? digitsOnly(event.target.value) : event.target.value })}
                  onBlur={() => setTouched({ ...touched, [key]: true })}
                  aria-invalid={Boolean(error)} aria-describedby={error ? `address-${key}-error` : undefined} />
                {error && <p className="checkout-error" id={`address-${key}-error`} aria-live="polite">{error}</p>}
              </div>
            )
          })}
          <div className="checkout-actions">
            <button type="button" className="btn" onClick={saveAddress}>Save address</button>
            <button type="button" className="btn btn-secondary" onClick={() => setMode('')}>Cancel</button>
          </div>
        </div>
      )}
    </section>
  )
}
