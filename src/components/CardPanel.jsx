import { detectCardBrand, digitsOnly, formatCardNumber, formatExpiry } from '../lib/validators'

export default function CardPanel({ form, update, errors, touch }) {
  const brand = detectCardBrand(form.number)
  const fields = [
    { key: 'number', label: 'Card number', inputMode: 'numeric', change: formatCardNumber },
    { key: 'expiry', label: 'Expiry', inputMode: 'numeric', placeholder: 'MM/YY', change: formatExpiry },
    { key: 'cvv', label: 'CVV', inputMode: 'numeric', type: 'password', maxLength: 3, change: (value) => digitsOnly(value).slice(0, 3) },
    { key: 'name', label: 'Name on card', change: (value) => value },
  ]
  return (
    <div className="checkout-fields">
      {fields.map(({ key, label, change, ...props }) => (
        <div className="checkout-field" key={key}>
          <label htmlFor={`card-${key}`}>{label}{key === 'number' && brand ? ` — ${brand}` : ''}</label>
          <input {...props} id={`card-${key}`} value={form[key]} autoComplete="off"
            onChange={(event) => update({ [key]: change(event.target.value) })}
            onBlur={() => touch(key)} aria-invalid={Boolean(errors[key])}
            aria-describedby={errors[key] ? `card-${key}-error` : undefined} />
          {errors[key] && <p id={`card-${key}-error`} className="checkout-error" aria-live="polite">{errors[key]}</p>}
        </div>
      ))}
    </div>
  )
}
