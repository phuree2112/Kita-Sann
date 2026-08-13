import { expect, test } from 'vitest';
import { getLocalizedLabel } from '../src/data/i18n.js';

test('Returns correct English label when lang is en', () => {
  expect(getLocalizedLabel('Monster Name', 'en')).toBe('Monster Name');
});

test('Returns correct Thai label when lang is th', () => {
  expect(getLocalizedLabel('Monster Name', 'th')).toBe('ชื่อมอนสเตอร์');
});

test('Falls back gracefully to English or key if Thai translation is missing', () => {
  expect(getLocalizedLabel('Unknown Key', 'th')).toBe('Unknown Key');
});
