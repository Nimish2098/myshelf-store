import { describe, it, expect } from 'vitest';
import {
  detectCardBrand,
  digitsOnly,
  formatCardNumber,
  formatExpiry,
  isValidCVV,
  isValidCardName,
  isValidCardNumber,
  isValidExpiry,
  isValidPhone,
  isValidPincode,
  isValidUPI,
  luhnCheck,
} from './validators.js';

describe('digitsOnly', () => {
  it('removes all non-digit characters', () => {
    expect(digitsOnly('4111- 22abc')).toBe('411122');
  });
});

describe('isValidUPI', () => {
  it.each(['nimish@okhdfc', '9876543210@ybl', ' test.user-1@paytm '])(
    'accepts %s',
    (id) => expect(isValidUPI(id)).toBe(true),
  );
  it.each(['', 'nimish', 'nimish@', '@okhdfc', 'a@b', 'nimish@ok hdfc', 'nimish@123'])(
    'rejects %s',
    (id) => expect(isValidUPI(id)).toBe(false),
  );
});

describe('luhnCheck', () => {
  it.each([
    ['4111111111111111', true],
    ['5555555555554444', true],
    ['4111111111111112', false],
    ['', false],
    ['abcd', false],
  ])('checks %s', (number, expected) => {
    expect(luhnCheck(number)).toBe(expected);
  });
});

describe('detectCardBrand', () => {
  it.each([
    ['4111111111111111', 'Visa'],
    ['5555555555554444', 'Mastercard'],
    ['2221000000000009', 'Mastercard'],
    ['6011000000000004', 'RuPay'],
    ['5081000000000000', 'RuPay'],
    ['3782', null],
    ['', null],
  ])('detects %s', (number, expected) => {
    expect(detectCardBrand(number)).toBe(expected);
  });
});

describe('formatCardNumber', () => {
  it.each([
    ['4111111111111111', '4111 1111 1111 1111'],
    ['4111-1111 1111', '4111 1111 1111'],
    ['12345678901234567890', '1234 5678 9012 3456'],
    ['abc', ''],
  ])('formats %s', (value, expected) => {
    expect(formatCardNumber(value)).toBe(expected);
  });
});

describe('isValidCardNumber', () => {
  it.each([
    ['4111 1111 1111 1111', true],
    ['4111111111111112', false],
    ['411111111111111', false],
    ['1234567812345678', false],
  ])('validates %s', (number, expected) => {
    expect(isValidCardNumber(number)).toBe(expected);
  });
});

describe('formatExpiry', () => {
  it.each([
    ['1', '1'],
    ['2', '02'],
    ['12', '12'],
    ['122', '12/2'],
    ['1226', '12/26'],
    ['12/26', '12/26'],
    ['12345', '12/34'],
  ])('formats %s', (value, expected) => {
    expect(formatExpiry(value)).toBe(expected);
  });
});

describe('isValidExpiry', () => {
  const now = new Date(2026, 11, 19);

  it.each([
    ['12/26', true],
    ['11/26', false],
    ['01/27', true],
    ['13/27', false],
    ['00/27', false],
    ['1/27', false],
    ['12/50', false],
    ['ab/cd', false],
  ])('validates %s', (expiry, expected) => {
    expect(isValidExpiry(expiry, now)).toBe(expected);
  });
});

describe('isValidCVV', () => {
  it.each([
    ['123', true],
    ['12', false],
    ['1234', false],
    ['abc', false],
  ])('validates %s', (cvv, expected) => {
    expect(isValidCVV(cvv)).toBe(expected);
  });
});

describe('isValidCardName', () => {
  it.each([
    ['Nimish Rao', true],
    ['N', false],
    ['Nimish123', false],
    ['', false],
  ])('validates %s', (name, expected) => {
    expect(isValidCardName(name)).toBe(expected);
  });
});

describe('isValidPhone', () => {
  it.each([
    ['9876543210', true],
    ['5876543210', false],
    ['98765', false],
    ['98765432101', false],
  ])('validates %s', (phone, expected) => {
    expect(isValidPhone(phone)).toBe(expected);
  });
});

describe('isValidPincode', () => {
  it.each([
    ['560001', true],
    ['060001', false],
    ['56000', false],
    ['56000a', false],
  ])('validates %s', (pin, expected) => {
    expect(isValidPincode(pin)).toBe(expected);
  });
});
