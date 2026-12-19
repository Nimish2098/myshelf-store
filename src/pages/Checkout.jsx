import { useEffect } from 'react'

export default function Checkout() {
  useEffect(() => {
    document.title = 'Checkout | myshelf-store'
  }, [])

  return (
    <section className="card" style={{ padding: '24px' }}>
      <h1>Checkout</h1>
      <p>Review your order before checkout.</p>
    </section>
  )
}