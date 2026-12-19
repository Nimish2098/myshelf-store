import { useState } from 'react'
import { formatINR } from '../lib/format'

export default function ReceiptItem({ item, lineTotal }) {
  const [imageMissing, setImageMissing] = useState(false)

  return (
    <li className="card success-item">
      {imageMissing ? (
        <div className="product-placeholder" role="img" aria-label={`Image coming soon: ${item.name}`}>Photo coming soon</div>
      ) : (
        <img src={item.image} alt={item.name} onError={() => setImageMissing(true)} />
      )}
      <div>
        <h3>{item.name}</h3>
        <p>{item.variantLabel}: {item.variant}</p>
        <p>Qty {item.qty}</p>
        <strong>{formatINR(lineTotal)}</strong>
      </div>
    </li>
  )
}
