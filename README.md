# myshelf-store

A responsive mock shopping experience built with React and Vite. Browse a personal shelf, add products to a bag, apply coupons, complete a mock checkout, and view an order receipt.

- **Repository:** [Nimish2098/myshelf-store](https://github.com/Nimish2098/myshelf-store)
- **Live demo:** [myshelf-store.vercel.app](https://myshelf-store.vercel.app/)
- **Video walkthrough:** [myshelf-store/video](https://youtu.be/av8yzYH8WYM)

## Screenshots

The current screenshot assets show four desktop screens. The coupons screen and mobile captures still need to be added.

### Product listing

![Desktop product listing](public/images/1.png)

### Shopping bag

![Desktop shopping bag](public/images/2.png)

### Checkout

![Desktop checkout](public/images/3.png)

### Order confirmation

![Desktop order confirmation](public/images/4.png)

## Design Direction

- **Direction:** A brutalist, editorial take on a personal storefront, using hard borders, offset shadows, a visible grid, and a cool mint-and-ink palette.
- **Key decisions:** Keep the experience focused on one shopping flow, share bag and pricing state across screens, and use plain CSS rather than adding a UI library.
- **Trade-offs and next steps:** Checkout is intentionally a browser-only mock, not a real payment integration. With more time, I would add automated end-to-end coverage for the full flow and capture the missing coupon and mobile screenshots.

## Features

- Browse, filter, and sort products
- Choose product variants and adjust bag quantities
- Apply or remove coupons
- View pricing totals and free-delivery progress
- Choose a delivery address and mock payment method
- Place an order, view the receipt, and print it
- Responsive layout with keyboard and screen-reader support

## Routes

| Route | Screen |
| --- | --- |
| `/` | Product listing |
| `/bag` | Shopping bag |
| `/coupons` | Coupon selection |
| `/checkout` | Delivery and payment |
| `/success` | Order confirmation |

## Mock Payment Testing

No real payment is processed. Card details stay in component state and are never saved.

- Test card: `4111 1111 1111 1111`
- Use any future expiry date and any 3-digit CVV
- Use UPI ID `fail@upi` to simulate a failed payment
- Cash on delivery is unavailable for payable amounts of `₹5,000` or more

## Tech Stack

- React 19 and React Router
- Vite
- Plain CSS
- Vitest
- Oxlint

## Setup

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run preview  # Preview the production build
npm run test     # Run the test suite
npm run lint     # Run Oxlint
```

## Project Structure

```text
src/
  components/  Reusable interface components
  data/        Products and coupons
  lib/         Pricing, formatting, validation, and order utilities
  pages/       Listing, bag, coupons, checkout, and success screens
  state/       Shared bag state
public/images/ Screenshot and product assets
```
