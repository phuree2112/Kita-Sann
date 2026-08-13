import { presets } from './data/presets.js';
import { renderForm } from './components/formEditor.js';
import { renderCard } from './components/cardRenderer.js';
import { exportToImage, exportToPdf, exportToGif } from './utils/exporter.js';
import { saveMonster, loadMonsters } from './utils/storage.js';

let currentState = { ...presets['acid-burrower'], language: 'th' };

function updateState(newState, forceFormRender = false) {
  currentState = newState;
  renderCard('cardPreview', currentState);
  if (forceFormRender) {
    renderForm('formControls', currentState, updateState);
  }
}

// Initial render
renderForm('formControls', currentState, updateState);
renderCard('cardPreview', currentState);

// Listeners
document.getElementById('presetSelect').addEventListener('change', (e) => {
  const presetId = e.target.value;
  if (presets[presetId]) {
    updateState({ ...presets[presetId], language: currentState.language }, true);
  }
});

document.getElementById('langToggle').addEventListener('click', () => {
  const newLang = currentState.language === 'th' ? 'en' : 'th';
  updateState({ ...currentState, language: newLang }, true);
});

document.getElementById('saveMonsterBtn').addEventListener('click', () => {
  saveMonster(currentState);
  alert('Monster saved to LocalStorage!');
});

document.getElementById('loadMonsterBtn').addEventListener('click', () => {
  const monsters = loadMonsters();
  if (monsters.length > 0) {
    // Just load the first one for simplicity in this demo
    updateState(monsters[0], true);
    alert('Loaded monster: ' + monsters[0].name);
  } else {
    alert('No custom monsters saved.');
  }
});

document.getElementById('exportPngBtn').addEventListener('click', () => exportToImage('cardPreview', 'png'));
document.getElementById('exportJpegBtn').addEventListener('click', () => exportToImage('cardPreview', 'jpeg'));
document.getElementById('exportPdfBtn').addEventListener('click', () => exportToPdf('cardPreview'));
document.getElementById('exportGifBtn').addEventListener('click', () => exportToGif('cardPreview'));

// Delegated listeners for interactive card counters
document.getElementById('cardPreview').addEventListener('click', (e) => {
  if (e.target.classList.contains('hp-minus')) {
    updateState({ ...currentState, hp: { ...currentState.hp, current: Math.max(0, currentState.hp.current - 1) } }, true);
  } else if (e.target.classList.contains('hp-plus')) {
    updateState({ ...currentState, hp: { ...currentState.hp, current: Math.min(currentState.hp.max, currentState.hp.current + 1) } }, true);
  } else if (e.target.classList.contains('stress-minus')) {
    updateState({ ...currentState, stress: { ...currentState.stress, current: Math.max(0, currentState.stress.current - 1) } }, true);
  } else if (e.target.classList.contains('stress-plus')) {
    updateState({ ...currentState, stress: { ...currentState.stress, current: Math.min(currentState.stress.max, currentState.stress.current + 1) } }, true);
  }
});
