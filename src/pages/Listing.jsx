import { useEffect } from 'react'

export default function Listing() {
  useEffect(() => {
    document.title = 'Listing | myshelf-store'
  }, [])

  return (
    <section className="card" style={{ padding: '24px' }}>
      <h1>Listing</h1>
      <p>Browse the things on my shelf.</p>
    </section>
  )
}