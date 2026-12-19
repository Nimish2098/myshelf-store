import { useEffect } from 'react'

export default function Coupons() {
  useEffect(() => {
    document.title = 'Coupons | myshelf-store'
  }, [])

  return (
    <section className="card" style={{ padding: '24px' }}>
      <h1>Coupons</h1>
      <p>Find an offer for your bag.</p>
    </section>
  )
}