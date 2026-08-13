import { expect, test } from 'vitest';
import { parseFeatureTags } from '../src/utils/tagParser.js';

test('Plain text without brackets returns unmodified', () => {
  expect(parseFeatureTags('Hello world')).toBe('Hello world');
});

test('Bracket with ATTACK parses into badge-attack', () => {
  expect(parseFeatureTags('[+3 ATTACK]')).toBe('<span class="badge badge-attack">+3 ATTACK</span>');
});

test('Multiple brackets in description parse into multi-badge HTML', () => {
  const result = parseFeatureTags('Takes [1d10] physical damage and marks [1 STRESS]');
  expect(result).toContain('<span class="badge badge-custom">1d10</span>');
  expect(result).toContain('<span class="badge badge-stress">1 STRESS</span>');
});

test('Thai text containing brackets preserves UTF-8 characters', () => {
  const result = parseFeatureTags('สร้างความเสียหาย [2d6 กายภาพ]');
  expect(result).toContain('สร้างความเสียหาย <span class="badge badge-damage">2d6 กายภาพ</span>');
});
