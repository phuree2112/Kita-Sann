import { getLocalizedLabel } from '../data/i18n.js';

export function renderForm(containerId, state, updateStateCallback) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const lang = state.language || 'th';
  const t = (key) => getLocalizedLabel(key, lang);

  container.innerHTML = `
    <div class="form-group">
      <label>${t('Monster Name')}</label>
      <input type="text" id="inputName" value="${state.name}" />
    </div>
    
    <div class="form-group">
      <label>${t('Tier & Role')}</label>
      <div style="display:flex; gap:10px;">
        <input type="text" id="inputTier" value="${state.tier}" placeholder="Tier 1" />
        <input type="text" id="inputRole" value="${state.role}" placeholder="Solo" />
      </div>
    </div>
    
    <div class="form-group">
      <label>${t('Motives & Tactics')}</label>
      <textarea id="inputMotives" rows="2">${state.motives}</textarea>
    </div>
    
    <div class="form-group">
      <label>${t('Flavor Text')}</label>
      <textarea id="inputFlavor" rows="2">${state.flavor || ''}</textarea>
    </div>
    
    <div class="form-group">
      <label>${t('Image URL')}</label>
      <input type="text" id="inputImageUrl" value="${state.artwork && state.artwork.src ? state.artwork.src : ''}" placeholder="https://example.com/image.png" />
    </div>
    
    <div style="display:flex; gap:10px;">
      <div class="form-group" style="flex:1;">
        <label>${t('Difficulty')}</label>
        <input type="number" id="inputDifficulty" value="${state.difficulty}" />
      </div>
      <div class="form-group" style="flex:1;">
        <label>${t('Thresholds')}</label>
        <input type="text" id="inputThresholds" value="${state.thresholds}" />
      </div>
    </div>
    
    <div style="display:flex; gap:10px;">
      <div class="form-group" style="flex:1;">
        <label>${t('HP (Current / Max)')}</label>
        <div style="display:flex; gap:5px;">
           <input type="number" id="inputHpCurrent" value="${state.hp.current}" />
           <input type="number" id="inputHpMax" value="${state.hp.max}" />
        </div>
      </div>
      <div class="form-group" style="flex:1;">
        <label>${t('Stress (Current / Max)')}</label>
        <div style="display:flex; gap:5px;">
           <input type="number" id="inputStressCurrent" value="${state.stress.current}" />
           <input type="number" id="inputStressMax" value="${state.stress.max}" />
        </div>
      </div>
    </div>
    
    <hr style="border: 1px solid #333; margin: 20px 0;">
    
    <div style="display:flex; gap:10px;">
      <div class="form-group" style="flex:1;">
        <label>${t('Attack Modifier')}</label>
        <input type="text" id="inputAtkMod" value="${state.attack.modifier}" />
      </div>
      <div class="form-group" style="flex:1;">
        <label>${t('Weapon Name')}</label>
        <input type="text" id="inputAtkName" value="${state.attack.name}" />
      </div>
    </div>
    
    <div style="display:flex; gap:10px;">
      <div class="form-group" style="flex:1;">
        <label>${t('Range')}</label>
        <input type="text" id="inputAtkRange" value="${state.attack.range}" />
      </div>
      <div class="form-group" style="flex:1;">
        <label>${t('Damage Dice')}</label>
        <input type="text" id="inputAtkDice" value="${state.attack.damageDice}" />
      </div>
      <div class="form-group" style="flex:1;">
        <label>${t('Damage Type')}</label>
        <input type="text" id="inputAtkType" value="${state.attack.damageType}" />
      </div>
    </div>
    
    <div class="form-group">
      <label>${t('Experience')}</label>
      <input type="text" id="inputExp" value="${state.experience}" />
    </div>
    
    <div class="form-group">
      <label>${t('Conditions')}</label>
      <input type="text" id="inputCond" value="${state.conditions}" />
    </div>
    
    <hr style="border: 1px solid #333; margin: 20px 0;">
    <h3>${t('FEATURES')}</h3>
    
    <div id="featuresList">
      ${state.features.map((f, i) => `
        <div style="background:#222; padding:10px; margin-bottom:10px; border-radius:4px;">
          <input type="text" class="feat-title" data-idx="${i}" value="${f.title}" style="margin-bottom:5px;" />
          <input type="text" class="feat-type" data-idx="${i}" value="${f.actionType}" style="margin-bottom:5px;" />
          <textarea class="feat-desc" data-idx="${i}" rows="2" style="margin-bottom:5px;">${f.description}</textarea>
          <button class="btn btn-remove-feat" data-idx="${i}">Remove</button>
        </div>
      `).join('')}
    </div>
    
    <button id="addFeatureBtn" class="btn" style="width:100%;">${t('+ Add Feature')}</button>
  `;

  // Attach event listeners...
  const updateHandler = () => {
    const newState = {
      ...state,
      name: document.getElementById('inputName').value,
      tier: document.getElementById('inputTier').value,
      role: document.getElementById('inputRole').value,
      motives: document.getElementById('inputMotives').value,
      flavor: document.getElementById('inputFlavor').value,
      artwork: {
        ...(state.artwork || {}),
        src: document.getElementById('inputImageUrl').value
      },
      difficulty: parseInt(document.getElementById('inputDifficulty').value) || 0,
      thresholds: document.getElementById('inputThresholds').value,
      hp: {
        current: parseInt(document.getElementById('inputHpCurrent').value) || 0,
        max: parseInt(document.getElementById('inputHpMax').value) || 0
      },
      stress: {
        current: parseInt(document.getElementById('inputStressCurrent').value) || 0,
        max: parseInt(document.getElementById('inputStressMax').value) || 0
      },
      attack: {
        modifier: document.getElementById('inputAtkMod').value,
        name: document.getElementById('inputAtkName').value,
        range: document.getElementById('inputAtkRange').value,
        damageDice: document.getElementById('inputAtkDice').value,
        damageType: document.getElementById('inputAtkType').value
      },
      experience: document.getElementById('inputExp').value,
      conditions: document.getElementById('inputCond').value
    };
    updateStateCallback(newState);
  };

  ['inputName', 'inputTier', 'inputRole', 'inputMotives', 'inputFlavor', 'inputImageUrl', 'inputDifficulty', 'inputThresholds',
   'inputHpCurrent', 'inputHpMax', 'inputStressCurrent', 'inputStressMax',
   'inputAtkMod', 'inputAtkName', 'inputAtkRange', 'inputAtkDice', 'inputAtkType',
   'inputExp', 'inputCond'].forEach(id => {
     document.getElementById(id).addEventListener('input', updateHandler);
  });
  
  // Feature handlers
  document.querySelectorAll('.feat-title, .feat-type, .feat-desc').forEach(el => {
    el.addEventListener('input', (e) => {
      const idx = parseInt(e.target.dataset.idx);
      const features = [...state.features];
      if (e.target.classList.contains('feat-title')) features[idx].title = e.target.value;
      if (e.target.classList.contains('feat-type')) features[idx].actionType = e.target.value;
      if (e.target.classList.contains('feat-desc')) features[idx].description = e.target.value;
      updateStateCallback({...state, features});
    });
  });
  
  document.querySelectorAll('.btn-remove-feat').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(e.target.dataset.idx);
      const features = state.features.filter((_, i) => i !== idx);
      updateStateCallback({...state, features}, true);
    });
  });

  document.getElementById('addFeatureBtn').addEventListener('click', () => {
    const features = [...state.features, { id: 'feat-' + Date.now(), title: 'New Feature', actionType: 'Action', description: 'Description' }];
    updateStateCallback({...state, features}, true);
  });
}
