import { expect, test, beforeEach } from 'vitest';
import { saveMonster, loadMonsters, deleteMonster } from '../src/utils/storage.js';

beforeEach(() => {
  localStorage.clear();
});

test('Save, load, and delete homebrew monster state operations in localStorage', () => {
  const monster = { id: 'test-1', name: 'Test Monster' };
  
  saveMonster(monster);
  let loaded = loadMonsters();
  expect(loaded.length).toBe(1);
  expect(loaded[0].name).toBe('Test Monster');
  
  deleteMonster('test-1');
  loaded = loadMonsters();
  expect(loaded.length).toBe(0);
});
