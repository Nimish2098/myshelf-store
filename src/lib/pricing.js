import { formatINR } from './format';

export const FREE_DELIVERY_ABOVE = 999;
export const DELIVERY_FEE = 49;

// Date-only coupon expiries remain valid throughout the stated day in India.
const expiryEnd = (expiry) => new Date(`${expiry}T23:59:59.999+05:30`);

// Subtotal used for coupon eligibility = sum of selling price x qty
export function computeSubtotal(items) {
  return items.reduce((s, i) => s + i.price * i.qty, 0);
}

export function couponDiscount(coupon, subtotal, now = new Date()) {
  if (!coupon) return 0;
  if (expiryEnd(coupon.expiry) < now) return 0;
  if (subtotal < coupon.minOrder) return 0;
  if (coupon.type === 'flat') return Math.min(coupon.value, subtotal);
  const raw = Math.floor((subtotal * coupon.value) / 100);
  return Math.min(raw, coupon.maxDiscount ?? raw);
}

// Why a coupon can't be used, or null if it can
export function couponIssue(coupon, subtotal, now = new Date()) {
  if (expiryEnd(coupon.expiry) < now) return 'Expired';
  if (subtotal < coupon.minOrder)
    return `Add ${formatINR(coupon.minOrder - subtotal)} more to unlock`;
  return null;
}

export function computePricing(items, coupon) {
  const totalMRP = items.reduce((s, i) => s + i.mrp * i.qty, 0);
  const subtotal = computeSubtotal(items);
  const productDiscount = totalMRP - subtotal;
  const coupDisc = couponDiscount(coupon, subtotal);
  const afterCoupon = subtotal - coupDisc;
  const delivery =
    items.length === 0 ? 0 : afterCoupon >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
  return {
    totalMRP,
    productDiscount,
    couponDiscount: coupDisc,
    delivery,
    payable: afterCoupon + delivery,
    totalSavings: productDiscount + coupDisc,
    amountForFreeDelivery: Math.max(0, FREE_DELIVERY_ABOVE - afterCoupon),
    lines: items.map((item) => ({ key: item.key, lineTotal: item.price * item.qty, lineMRP: item.mrp * item.qty })),
  };
}