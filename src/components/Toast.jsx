import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function Toast({ message, onDismiss }) {
  useEffect(() => {
    if (!message) return undefined
    const timer = setTimeout(onDismiss, 3000)
    return () => clearTimeout(timer)
  }, [message, onDismiss])

  return (
    <div className="toast-region" aria-live="polite">
      {message && (
        <div className="dark-ink toast">
          <span>Added to bag: {message.name} ({message.variant})</span>
          <Link to="/bag">View bag</Link>
        </div>
      )}
    </div>
  )
}
