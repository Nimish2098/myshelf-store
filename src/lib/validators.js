// Keep only decimal digits from any input value.
export function digitsOnly(value) {
  return String(value ?? '').replace(/\D/g, '');
}

// Accept the requested name@letter-handle UPI shape.
export function isValidUPI(id) {
  return typeof id === 'string' && /^[A-Za-z0-9._-]{2,256}@[A-Za-z]{2,64}$/.test(id.trim());
}

// Check the Luhn checksum after ignoring non-digit characters.
export function luhnCheck(number) {
  const digits = digitsOnly(number);
  if (!digits) return false;

  let sum = 0;
  let shouldDouble = false;
  for (let index = digits.length - 1; index >= 0; index -= 1) {
    let digit = Number(digits[index]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

// Identify supported card brands from their numeric prefixes.
export function detectCardBrand(number) {
  const digits = digitsOnly(number);
  if (digits.startsWith('4')) return 'Visa';
  if (
    (digits.length >= 2 && Number(digits.slice(0, 2)) >= 51 && Number(digits.slice(0, 2)) <= 55) ||
    (digits.length >= 4 && Number(digits.slice(0, 4)) >= 2221 && Number(digits.slice(0, 4)) <= 2720)
  ) {
    return 'Mastercard';
  }
  if (['60', '65', '81', '82', '508'].some((prefix) => digits.startsWith(prefix))) {
    return 'RuPay';
  }
  return null;
}

// Format at most 16 digits in four-digit groups.
export function formatCardNumber(value) {
  return digitsOnly(value)
    .slice(0, 16)
    .match(/.{1,4}/g)
    ?.join(' ') ?? '';
}

// Require a supported brand, 16 digits and a valid checksum.
export function isValidCardNumber(number) {
  const digits = digitsOnly(number);
  return digits.length === 16 && detectCardBrand(digits) !== null && luhnCheck(digits);
}

// Normalize expiry input and add a leading zero for single-digit months 2-9.
export function formatExpiry(value) {
  let digits = digitsOnly(value).slice(0, 4);
  if (digits.length === 1 && digits[0] >= '2') digits = `0${digits}`;
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

// Validate an expiry month from now through 20 years ahead, inclusive.
export function isValidExpiry(mmYY, now = new Date()) {
  if (typeof mmYY !== 'string') return false;
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(mmYY);
  if (!match) return false;

  const expiryMonth = (2000 + Number(match[2])) * 12 + Number(match[1]) - 1;
  const currentMonth = now.getFullYear() * 12 + now.getMonth();
  const monthsAhead = expiryMonth - currentMonth;
  return monthsAhead >= 0 && monthsAhead <= 240;
}

// Require exactly three decimal digits for a CVV.
export function isValidCVV(cvv) {
  return typeof cvv === 'string' && /^\d{3}$/.test(cvv);
}

// Allow only a trimmed personal name with the requested punctuation.
export function isValidCardName(name) {
  return typeof name === 'string' && name.trim().length >= 2 && /^[A-Za-z .']+$/.test(name.trim());
}

// Accept ten-digit Indian mobile numbers.
export function isValidPhone(phone) {
  return typeof phone === 'string' && /^[6-9]\d{9}$/.test(phone);
}

// Accept six-digit Indian pincodes that do not start with zero.
export function isValidPincode(pin) {
  return typeof pin === 'string' && /^[1-9]\d{5}$/.test(pin);
}
