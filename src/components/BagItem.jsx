import { useId, useState } from 'react'
import { formatINR } from '../lib/format'

export default function BagItem({ item, dispatch }) {
  const variantId = useId()
  // Some shelf products do not have a photo yet.
  const [imageMissing, setImageMissing] = useState(false)

  return (
    <li className="card bag-item">
      {imageMissing ? (
        <div className="bag-item-image product-placeholder" role="img" aria-label={item.name}>Photo coming soon</div>
      ) : (
        <img className="bag-item-image" src={item.image} alt={item.name} onError={() => setImageMissing(true)} />
      )}
      <div className="bag-item-details">
        <p className="product-brand">{item.brand}</p>
        <h2>{item.name}</h2>
        <div className="bag-variant">
          <label htmlFor={variantId}>{item.variantLabel}</label>
          <select
            id={variantId}
            value={item.variant}
            onChange={(event) => dispatch({ type: 'SET_VARIANT', key: item.key, variant: event.target.value })}
          >
            {item.variants.map((variant) => <option key={variant} value={variant}>{variant}</option>)}
          </select>
        </div>
        <p className="product-prices">
          <strong>{formatINR(item.price)}</strong>
          <s>{formatINR(item.mrp)}</s>
        </p>
        <p className="bag-line-total">Line total: <strong>{formatINR(item.price * item.qty)}</strong></p>
        <div className="bag-item-actions">
          <div className="bag-stepper">
            <button
              className="btn"
              type="button"
              aria-label={`Decrease quantity of ${item.name}`}
              disabled={item.qty <= 1}
              onClick={() => dispatch({ type: 'SET_QTY', key: item.key, qty: item.qty - 1 })}
            >−</button>
            <span aria-live="polite" aria-atomic="true">{item.qty}</span>
            <button
              className="btn"
              type="button"
              aria-label={`Increase quantity of ${item.name}`}
              disabled={item.qty >= 10}
              onClick={() => dispatch({ type: 'SET_QTY', key: item.key, qty: item.qty + 1 })}
            >+</button>
          </div>
          <button
            className="btn btn-secondary"
            type="button"
            aria-label={`Remove ${item.name} from bag`}
            onClick={() => dispatch({ type: 'REMOVE', key: item.key })}
          >Remove</button>
        </div>
      </div>
    </li>
  )
}
