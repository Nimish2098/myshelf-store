import { useEffect } from 'react'

export default function Success() {
  useEffect(() => {
    document.title = 'Success | myshelf-store'
  }, [])

  return (
    <section className="card" style={{ padding: '24px' }}>
      <h1>Success</h1>
      <p>Your shelf order is all set.</p>
    </section>
  )
}