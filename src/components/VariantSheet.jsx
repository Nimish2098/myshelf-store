import { useEffect, useRef, useState } from 'react'
import { formatINR } from '../lib/format'
import { useBag } from '../state/BagContext'

export default function VariantSheet({ product, onClose, onAdd }) {
  const [variant, setVariant] = useState(product.variants[0])
  const dialogRef = useRef(null)
  const { dispatch } = useBag()

  useEffect(() => {
    const opener = document.activeElement
    const previousOverflow = document.body.style.overflow
    const dialog = dialogRef.current
    document.body.style.overflow = 'hidden'
    dialog.querySelector('input:checked').focus()

    // Keep keyboard focus in the modal until it is dismissed.
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'Tab') {
        const focusable = [...dialog.querySelectorAll('input:checked, button:not([disabled])')]
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      opener.focus()
    }
  }, [onClose])

  function addToBag() {
    dispatch({ type: 'ADD', product, variant })
    onAdd(product, variant)
    onClose()
  }

  return (
    <div className="sheet-backdrop" onClick={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <div className="card variant-sheet" role="dialog" aria-modal="true" aria-labelledby="variant-title" ref={dialogRef}>
        <p className="listing-eyebrow">Make it yours</p>
        <h2 id="variant-title">{product.name}</h2>
        <p className="variant-price">{formatINR(product.price)}</p>
        <fieldset className="variant-options">
          <legend>{product.variantLabel}</legend>
          <div className="variant-list">
            {product.variants.map((option) => (
              <label className="variant-option" key={option}>
                <input
                  type="radio"
                  name="variant"
                  value={option}
                  checked={variant === option}
                  onChange={() => setVariant(option)}
                />
                <span className="chip">{option}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="variant-actions">
          <button type="button" className="btn" onClick={addToBag}>Add to bag</button>
          <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}
