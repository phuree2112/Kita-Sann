import { expect, test, beforeEach } from 'vitest';
import { formatMonsterStats } from '../src/components/cardRenderer.js';

test('formatMonsterStats validates bounds and adds modifiers', () => {
  const state = {
    attack: { modifier: 3 },
    hp: { current: 15, max: 10 },
    stress: { current: -2, max: 5 }
  };
  
  const formatted = formatMonsterStats(state);
  expect(formatted.attack.modifier).toBe('+3');
  expect(formatted.hp.current).toBe(10);
  expect(formatted.stress.current).toBe(0);
});
