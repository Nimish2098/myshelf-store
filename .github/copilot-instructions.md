Project: myshelf-store, a 5-screen mock shopping flow (listing, bag, coupons, checkout, success).
Stack: Vite + React (JavaScript), react-router-dom, plain CSS (src/index.css plus CSS variables). No Tailwind, no UI libraries, no backend.
Existing files (do not rewrite their logic): src/lib/pricing.js (computePricing, couponIssue, computeSubtotal), src/lib/format.js (formatINR), src/data/products.js, src/data/coupons.js, src/state/BagContext.jsx (useBag() returns items, coupon, couponDropped, pricing, count, subtotal, dispatch; actions ADD, SET_QTY, REMOVE, SET_VARIANT, APPLY_COUPON, REMOVE_COUPON, CLEAR).
Rules:
- All totals come from useBag().pricing. Never recompute totals inside components.
- All money goes through formatINR (Indian format, e.g. ₹12,499).
- Fixed footer on every screen, always visible: "Made with ❤️ by Nimish Rao". Add bottom padding so content is never hidden behind it.
- Design: warm paper background (#F3EBDD), ink black (#14110F), one loud accent (#FF4B2B), thick 2px ink borders, hard offset shadows, no gradients, no rounded-pill SaaS look. Handwriting font (Caveat) for personal notes, monospace (Space Mono) for prices and UI. Cards look like polaroids sitting on a shelf line.
- Accessibility: real <button>/<label>/<input>, visible focus outline, 44px minimum tap targets, aria-labels on icon buttons, good contrast.
- Responsive from 360px to 1440px. Keep components small, one file per component, state and data separate from UI.
- Never store card details anywhere. Keep code simple and commented briefly so I can explain every line.