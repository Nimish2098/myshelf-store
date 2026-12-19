import { useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Marquee from './components/Marquee.jsx'
import Bag from './pages/Bag.jsx'
import Checkout from './pages/Checkout.jsx'
import Coupons from './pages/Coupons.jsx'
import Listing from './pages/Listing.jsx'
import NotFound from './pages/NotFound.jsx'
import Success from './pages/Success.jsx'

export default function App() {
  const { pathname } = useLocation()
  const [skipFocused, setSkipFocused] = useState(false)
  const previousPath = useRef(pathname)

  useEffect(() => {
    // Start each destination at the top rather than keeping the previous scroll position.
    window.scrollTo(0, 0)
    if (previousPath.current !== pathname && pathname !== '/success') {
      document.getElementById('main')?.focus({ preventScroll: true })
    }
    previousPath.current = pathname
  }, [pathname])

  return (
    <>
      <a
        className="btn"
        href="#main"
        onBlur={() => setSkipFocused(false)}
        onFocus={() => setSkipFocused(true)}
        style={{
          // Keep the first tab stop off-screen until it receives keyboard focus.
          left: '12px',
          position: 'fixed',
          top: '12px',
          transform: skipFocused ? 'none' : 'translateY(-200%)',
          zIndex: 100,
        }}
      >
        Skip to content
      </a>
      <Header />
      <Marquee />
      <main id="main" tabIndex="-1" style={{ padding: '24px 16px' }}>
        <Routes>
          <Route path="/" element={<Listing />} />
          <Route path="/bag" element={<Bag />} />
          <Route path="/coupons" element={<Coupons />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/success" element={<Success />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}