import { useState } from 'react'
import { formatINR } from '../lib/format'

export default function ProductCard({ product, onSelect }) {
  const [imageMissing, setImageMissing] = useState(false)
  const discount = Math.round((product.mrp - product.price) / product.mrp * 100)

  return (
    <article className="card product-card">
      <div className="dark product-category">{product.category}</div>
      <div className="product-image">
        {imageMissing ? (
          <div className="product-placeholder" role="img" aria-label={`Image coming soon: ${product.alt}`}>
            Photo coming soon
          </div>
        ) : (
          <img src={product.image} alt={product.alt} loading="lazy" onError={() => setImageMissing(true)} />
        )}
        <span className="badge product-badge">{discount}% OFF</span>
      </div>
      <div className="product-details">
        <p className="product-brand">{product.brand}</p>
        <h2>{product.name}</h2>
        <p className="product-prices">
          <strong>{formatINR(product.price)}</strong>
          <s>{formatINR(product.mrp)}</s>
          <span>{discount}% off</span>
        </p>
        <p className="sticker product-note">{product.note}</p>
        <button
          type="button"
          className="btn product-add"
          aria-label={`Add ${product.name} to bag`}
          onClick={() => onSelect(product)}
        >
          Add to bag
        </button>
      </div>
    </article>
  )
}
