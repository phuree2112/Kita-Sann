import { parseFeatureTags } from '../utils/tagParser.js';

export function formatMonsterStats(monsterState) {
  let mod = monsterState.attack.modifier;
  if (typeof mod === 'number' && mod > 0) {
    mod = `+${mod}`;
  } else if (typeof mod === 'string' && !mod.startsWith('+') && !mod.startsWith('-') && mod !== '0') {
    mod = `+${mod}`;
  }
  
  let hpCurrent = Math.max(0, Math.min(monsterState.hp.current, monsterState.hp.max));
  let stressCurrent = Math.max(0, Math.min(monsterState.stress.current, monsterState.stress.max));

  return {
    ...monsterState,
    attack: {
      ...monsterState.attack,
      modifier: mod
    },
    hp: {
      current: hpCurrent,
      max: monsterState.hp.max
    },
    stress: {
      current: stressCurrent,
      max: monsterState.stress.max
    }
  };
}

export function renderCard(containerId, monsterState) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const state = formatMonsterStats(monsterState);
  
  // Set language class
  if (state.language === 'th') {
    container.classList.add('lang-th');
  } else {
    container.classList.remove('lang-th');
  }

  // Render HTML
  container.innerHTML = `
    <h2 class="card-title">${state.name}</h2>
    <p class="card-tier">${state.tier} ${state.role}</p>
    ${state.flavor ? `<p class="card-flavor">${state.flavor}</p>` : ''}
    <p class="card-motives">Motives & Tactics: ${state.motives}</p>
    
    <div class="stat-row">
      <span>Difficulty: ${state.difficulty}</span> | 
      <span>Thresholds: ${state.thresholds}</span> | 
      <span>HP: 
        <button class="btn btn-sm hp-minus">-</button> 
        ${state.hp.current} / MAX ${state.hp.max}
        <button class="btn btn-sm hp-plus">+</button>
      </span> | 
      <span>Stress: 
        <button class="btn btn-sm stress-minus">-</button> 
        ${state.stress.current} / MAX ${state.stress.max}
        <button class="btn btn-sm stress-plus">+</button>
      </span>
    </div>
    
    <div class="stat-row">
      <span>ATK: <span class="badge badge-custom">${state.attack.modifier}</span></span> | 
      <span>${state.attack.name}: ${state.attack.range}</span> | 
      <span>DMG: <span class="badge badge-damage-custom">${state.attack.damageDice} ${state.attack.damageType}</span></span>
    </div>
    
    <p style="font-size: 13px; font-weight: bold; border-bottom: 1px dotted #ccc; padding-bottom: 5px;">Experience: <span style="font-weight: normal;">${state.experience}</span></p>
    <p style="font-size: 13px; font-weight: bold;">Conditions: <span style="font-weight: normal; font-style: italic;">${state.conditions}</span></p>
    
    <div class="features-section">
      <h3>FEATURES</h3>
      ${state.features.map(f => `
        <div class="feature-item">
          <span class="feature-title">${f.title} - ${f.actionType}:</span> 
          ${parseFeatureTags(f.description)}
        </div>
      `).join('')}
    </div>
    
    <div class="artwork-container">
      ${state.artwork.src ? `
        <img src="${state.artwork.src}" class="artwork-image" style="transform: scale(${state.artwork.zoom}) translate(${state.artwork.panX}px, ${state.artwork.panY}px);" />
      ` : `<div style="color: #666; font-style: italic;">No image</div>`}
    </div>
  `;
}
