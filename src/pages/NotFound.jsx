import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Not Found | myshelf-store'
  }, [])

  return (
    <section className="card" style={{ padding: '24px' }}>
      <h1>Page not found</h1>
      <p>That page isn’t on this shelf.</p>
      <Link className="btn" to="/" style={{ display: 'inline-flex', alignItems: 'center' }}>
        Back to the shelf
      </Link>
    </section>
  )
}