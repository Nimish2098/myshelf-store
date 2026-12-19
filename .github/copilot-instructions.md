Project: myshelf-store, a 5-screen mock shopping flow (listing, bag, coupons, checkout, success).
Stack: Vite + React (JavaScript), react-router-dom, plain CSS in src/index.css. No Tailwind, no UI libraries, no backend.

Existing files (do not rewrite their logic): src/lib/pricing.js (computePricing, couponIssue, couponDiscount, computeSubtotal), src/lib/format.js (formatINR), src/data/products.js, src/data/coupons.js, src/state/BagContext.jsx (useBag() returns items, coupon, couponDropped, pricing, count, subtotal, dispatch; actions ADD, SET_QTY, REMOVE, SET_VARIANT, APPLY_COUPON, REMOVE_COUPON, CLEAR).

Rules:
- All totals come from useBag().pricing. Never recompute totals inside components.
- All money goes through formatINR (Indian format, e.g. ₹12,499).
- Fixed footer on every screen, always visible: "Made with ❤️ by Nimish Rao" (the .footer class). Content must never be hidden behind it.
- Responsive from 360px to 1440px with no horizontal scroll.
- Accessibility: real <button>/<label>/<input>, visible focus outlines, 44px minimum tap targets, aria-labels on icon buttons, aria-live for errors and toasts, good contrast.
- Keep components small, one file per component, with state and data kept apart from UI. Add brief comments so I can explain every line.
- Never store or log card details; card fields live only in component state.

Design: BRUTALIST, cool palette. Tokens only (defined in index.css): --ink #131B2B, --slate #2F4A63, --steel #5B91A3, --mint #CFEAE0, --paper #F4FBF8, --white. Page background --mint, text and borders --ink, card/input surfaces --paper, header and selected chips --slate with white text, footer and payable block --ink with --mint text.
- Zero border-radius. 3px solid --ink borders on cards, inputs, buttons and header. Hard offset shadows (6px 6px 0 --ink). No blur, no gradients, no soft shadows.
- Use the shared classes from index.css: .btn (primary, steel with ink text), .btn-secondary (slate, white text), .badge, .sticker, .card, .chip, .dark, .dark-ink, .shelf-line, .marquee. Do not invent new colors or hard-code hex values in components.
- Contrast rules: never put white or mint text on --steel, and never use --steel as text color on --mint or --paper. Steel is a background color (with --ink text) or text on --ink only.
- Type: Archivo Black uppercase for headings, large and tight; Space Mono for prices, labels and UI; Caveat only for personal notes inside a rotated .sticker.
- Layout: visible grid, 4px --ink divider lines between sections (.shelf-line), asymmetric cards, and a scrolling .marquee strip under the header reading "EVERYTHING HERE IS FROM MY OWN SHELF / PRICES ARE PRETEND".
- Focus-visible: 3px --ink outline with 3px offset; on dark surfaces use --mint.