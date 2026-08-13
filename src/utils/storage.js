export const STORAGE_KEY = 'daggerheart_monsters';

export function saveMonster(monsterState) {
  const monsters = loadMonsters();
  // Update or insert
  const existingIdx = monsters.findIndex(m => m.id === monsterState.id);
  if (existingIdx >= 0) {
    monsters[existingIdx] = monsterState;
  } else {
    monsters.push(monsterState);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(monsters));
}

export function loadMonsters() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch(e) {
    console.error("Failed to parse monsters from localStorage", e);
    return [];
  }
}

export function deleteMonster(id) {
  let monsters = loadMonsters();
  monsters = monsters.filter(m => m.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(monsters));
}
