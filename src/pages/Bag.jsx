import { useEffect } from 'react'

export default function Bag() {
  useEffect(() => {
    document.title = 'Bag | myshelf-store'
  }, [])

  return (
    <section className="card" style={{ padding: '24px' }}>
      <h1>Bag</h1>
      <p>Your shelf picks will be gathered here.</p>
    </section>
  )
}