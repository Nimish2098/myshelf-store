import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import SkeletonCard from '../components/SkeletonCard.jsx'
import Toast from '../components/Toast.jsx'
import VariantSheet from '../components/VariantSheet.jsx'
import { products } from '../data/products'

const categories = ['All', ...new Set(products.map((product) => product.category))]
const discount = (product) => Math.round((product.mrp - product.price) / product.mrp * 100)

export default function Listing() {
  const { state } = useLocation()
  const [sort, setSort] = useState('featured')
  const [category, setCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [toast, setToast] = useState(null)
  const closeSheet = useCallback(() => setSelectedProduct(null), [])
  const dismissToast = useCallback(() => setToast(null), [])

  useEffect(() => {
    document.title = 'Listing | myshelf-store'
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  // Filter first and sort a new array, leaving the shared product data untouched.
  const visibleProducts = useMemo(() => {
    const visible = products.filter((product) => category === 'All' || product.category === category)
    if (sort === 'price-low') visible.sort((a, b) => a.price - b.price)
    if (sort === 'price-high') visible.sort((a, b) => b.price - a.price)
    if (sort === 'discount') visible.sort((a, b) => discount(b) - discount(a))
    return visible
  }, [category, sort])

  function clearFilters() {
    setSort('featured')
    setCategory('All')
  }

  return (
    <section className="listing">
      <header className="listing-heading">
        <p className="listing-eyebrow">A collection of everyday things</p>
        <h1>THE SHELF</h1>
        <p>Everything here is from my own shelf. Prices are pretend.</p>
      </header>

      {state?.notice && <p className="card checkout-banner" role="status">{state.notice}</p>}
      <hr className="shelf-line" />
      <div className="listing-controls">
        <div className="listing-sort">
          <label htmlFor="listing-sort">Sort</label>
          <select id="listing-sort" value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="discount">Discount: high to low</option>
          </select>
        </div>
        <div className="listing-filter">
          <span className="listing-control-label">Category</span>
          <div className="listing-chips" aria-label="Filter by category">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className="chip"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <p className="listing-count" aria-live="polite">
          {visibleProducts.length} {visibleProducts.length === 1 ? 'item' : 'items'}
        </p>
      </div>
      <hr className="shelf-line" />

      {loading ? (
        <div className="product-grid" aria-label="Loading products" aria-busy="true">
          {Array.from({ length: 8 }, (_, index) => (
            <SkeletonCard key={index} product={products[index % products.length]} />
          ))}
        </div>
      ) : visibleProducts.length ? (
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} onSelect={setSelectedProduct} />
          ))}
        </div>
      ) : (
        <div className="card listing-empty">
          <h2>Nothing on this shelf</h2>
          <button type="button" className="btn" onClick={clearFilters}>Clear filters</button>
        </div>
      )}

      {selectedProduct && (
        <VariantSheet
          product={selectedProduct}
          onClose={closeSheet}
          onAdd={(product, variant) => setToast({ name: product.name, variant })}
        />
      )}
      <Toast message={toast} onDismiss={dismissToast} />
    </section>
  )
}
