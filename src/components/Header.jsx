import { Link } from 'react-router-dom'
import { useBag } from '../state/BagContext.jsx'

export default function Header() {
  const { count } = useBag()

  return (
    <header
      className="dark"
      style={{
        alignItems: 'center',
        borderBottom: '3px solid var(--ink)',
        display: 'flex',
        justifyContent: 'space-between',
        gap: '12px',
        minHeight: '68px',
        padding: '10px 16px',
      }}
    >
      <Link
        aria-label="myshelf home"
        to="/"
        style={{
          color: 'inherit',
          display: 'inline-flex',
          alignItems: 'center',
          minHeight: '44px',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.1rem, 5vw, 1.6rem)',
          lineHeight: 1,
          textDecoration: 'none',
        }}
      >
        myshelf
      </Link>
      <nav
        aria-label="Main navigation"
        style={{ alignItems: 'center', display: 'flex', gap: '8px' }}
      >
        <Link
          to="/"
          style={{
            alignItems: 'center',
            color: 'inherit',
            display: 'flex',
            minHeight: '44px',
            padding: '0 8px',
            textDecoration: 'none',
          }}
        >
          Shop
        </Link>
        <Link
          aria-label={`Bag, ${count} items`}
          className="btn btn-secondary"
          to="/bag"
          style={{
            alignItems: 'center',
            display: 'flex',
            gap: '6px',
            justifyContent: 'center',
            minHeight: '44px',
            minWidth: '44px',
            padding: '6px 8px',
            textDecoration: 'none',
          }}
        >
          <svg
            aria-hidden="true"
            fill="none"
            height="20"
            viewBox="0 0 24 24"
            width="20"
          >
            <path
              d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 2-1.6L21 8H6"
              stroke="currentColor"
              strokeLinecap="square"
              strokeLinejoin="miter"
              strokeWidth="2"
            />
            <circle cx="10" cy="20" r="1.5" fill="currentColor" />
            <circle cx="18" cy="20" r="1.5" fill="currentColor" />
          </svg>
          {count > 0 && (
            <span className="badge" aria-hidden="true">
              {count}
            </span>
          )}
        </Link>
      </nav>
    </header>
  )
}