import ProductCard from './ProductCard.jsx'

export default function SkeletonCard({ product }) {
  // Invisible content reserves the same space as the eventual product card.
  return (
    <div className="card skeleton-card" aria-hidden="true">
      <ProductCard product={product} />
    </div>
  )
}
