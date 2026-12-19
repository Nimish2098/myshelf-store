import { createContext, useContext, useEffect, useReducer } from 'react';
import { computePricing, couponIssue, computeSubtotal } from '../lib/pricing';

const KEY = 'myshelf-bag-v1';
const empty = { items: [], coupon: null };

// Load the saved bag; fall back to empty if storage is missing or corrupted
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved && Array.isArray(saved.items) ? saved : empty;
  } catch {
    return empty;
  }
}

const keyOf = (id, variant) => `${id}|${variant}`;

function reducer(state, a) {
  switch (a.type) {
    case 'ADD': {
      const key = keyOf(a.product.id, a.variant);
      const found = state.items.find((i) => i.key === key);
      if (found) {
        return { ...state, items: state.items.map((i) =>
          i.key === key ? { ...i, qty: Math.min(i.qty + 1, 10) } : i) };
      }
      const p = a.product;
      const item = { key, id: p.id, name: p.name, brand: p.brand, image: p.image,
        price: p.price, mrp: p.mrp, variantLabel: p.variantLabel,
        variants: p.variants, variant: a.variant, qty: 1 };
      return { ...state, items: [...state.items, item] };
    }
    case 'SET_QTY':
      return { ...state, items: state.items
        .map((i) => (i.key === a.key ? { ...i, qty: Math.min(a.qty, 10) } : i))
        .filter((i) => i.qty > 0) };
    case 'REMOVE':
      return { ...state, items: state.items.filter((i) => i.key !== a.key) };
    case 'SET_VARIANT': {
      const item = state.items.find((i) => i.key === a.key);
      if (!item) return state;
      const newKey = keyOf(item.id, a.variant);
      const dupe = state.items.find((i) => i.key === newKey);
      const rest = state.items.filter((i) => i.key !== a.key && i.key !== newKey);
      const merged = { ...item, key: newKey, variant: a.variant,
        qty: Math.min(item.qty + (dupe ? dupe.qty : 0), 10) };
      return { ...state, items: [...rest, merged] };
    }
    case 'APPLY_COUPON':
      return { ...state, coupon: a.coupon };
    case 'REMOVE_COUPON':
      return { ...state, coupon: null };
    case 'CLEAR':
      return empty;
    default:
      return state;
  }
}

const BagContext = createContext(null);

export function BagProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);

  // A coupon only counts while the bag still qualifies for it
  const subtotal = computeSubtotal(state.items);
  const coupon = state.coupon && !couponIssue(state.coupon, subtotal) ? state.coupon : null;
  const couponDropped = Boolean(state.coupon) && !coupon;

  const pricing = computePricing(state.items, coupon);
  const count = state.items.reduce((s, i) => s + i.qty, 0);

  return (
    <BagContext.Provider value={{ items: state.items, coupon, couponDropped,
      pricing, count, subtotal, dispatch }}>
      {children}
    </BagContext.Provider>
  );
}

export const useBag = () => useContext(BagContext);