import { createContext, useContext, useEffect, useReducer, useState } from 'react';
import { loadSavedBag } from '../lib/bagStorage';
import { computePricing, couponIssue, computeSubtotal } from '../lib/pricing';

const KEY = 'myshelf-bag-v1';
const empty = { items: [], coupon: null, couponDropped: false };

const keyOf = (id, variant) => `${id}|${variant}`;

function dropInvalidCoupon(state) {
  if (state.coupon && couponIssue(state.coupon, computeSubtotal(state.items)) !== null) {
    return { ...state, coupon: null, couponDropped: true };
  }
  return state;
}

function reducer(state, a) {
  switch (a.type) {
    case 'ADD': {
      const key = keyOf(a.product.id, a.variant);
      const found = state.items.find((i) => i.key === key);
      if (found) {
        return { ...state, couponDropped: false, items: state.items.map((i) =>
          i.key === key ? { ...i, qty: Math.min(i.qty + 1, 10) } : i) };
      }
      const p = a.product;
      const item = { key, id: p.id, name: p.name, brand: p.brand, image: p.image,
        price: p.price, mrp: p.mrp, variantLabel: p.variantLabel,
        variants: p.variants, variant: a.variant, qty: 1 };
      return { ...state, items: [...state.items, item], couponDropped: false };
    }
    case 'SET_QTY':
      return dropInvalidCoupon({ ...state, items: state.items
        .map((i) => (i.key === a.key ? { ...i, qty: Math.min(a.qty, 10) } : i))
        .filter((i) => i.qty > 0) });
    case 'REMOVE':
      return dropInvalidCoupon({ ...state, items: state.items.filter((i) => i.key !== a.key) });
    case 'SET_VARIANT': {
      const item = state.items.find((i) => i.key === a.key);
      if (!item) return state;
      const newKey = keyOf(item.id, a.variant);
      const dupe = state.items.find((i) => i.key === newKey);
      const rest = state.items.filter((i) => i.key !== a.key && i.key !== newKey);
      const merged = { ...item, key: newKey, variant: a.variant,
        qty: Math.min(item.qty + (dupe ? dupe.qty : 0), 10) };
      return dropInvalidCoupon({ ...state, items: [...rest, merged] });
    }
    case 'APPLY_COUPON':
      return { ...state, coupon: a.coupon, couponDropped: false };
    case 'REMOVE_COUPON':
      return { ...state, coupon: null, couponDropped: false };
    case 'CLEAR':
      return empty;
    default:
      return state;
  }
}

const BagContext = createContext(null);

export function BagProvider({ children }) {
  const [loaded] = useState(loadSavedBag);
  const [storageError, setStorageError] = useState(loaded.error);
  const [state, dispatch] = useReducer(reducer, loaded.bag, dropInvalidCoupon);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      setStorageError((error) => error === 'Browser storage is unavailable. Your bag may not be saved.' ? '' : error);
    } catch {
      setStorageError('Browser storage is unavailable. Your bag may not be saved.');
    }
  }, [state]);

  // A coupon only counts while the bag still qualifies for it
  const subtotal = computeSubtotal(state.items);
  const coupon = state.coupon && !couponIssue(state.coupon, subtotal) ? state.coupon : null;
  const couponDropped = Boolean(state.couponDropped || (state.coupon && !coupon));

  const pricing = computePricing(state.items, coupon);
  const count = state.items.reduce((s, i) => s + i.qty, 0);

  return (
    <BagContext.Provider value={{ items: state.items, coupon, couponDropped,
      pricing, count, subtotal, dispatch }}>
      {storageError && <p className="card checkout-banner" role="alert">{storageError}</p>}
      {children}
    </BagContext.Provider>
  );
}

export const useBag = () => useContext(BagContext);