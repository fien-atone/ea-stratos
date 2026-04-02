// ── Entry point: wires everything together ──
import { initEngine, clearAllGroups, applyTheme, animate, camera, controls, renderer } from './engine.js';
import { buildLayersView } from './views/layers.js';
import { initUI, setGraphData, buildFilters, setupSearch, buildEventSelect, setupEventTrigger, setupInteraction, closePanel } from './ui.js';

import logisticsData from './data/logistics.js';
import ecommerceData from './data/ecommerce.js';
import saasData from './data/saas.js';

const DATASETS = { logistics: logisticsData, ecommerce: ecommerceData, saas: saasData };

let currentDataset = 'logistics';
let theme = 'dark';

let data, entityMap = {};
let nodeMeshes = {}, edgeLines = {}, labelSprites = {}, nodePositions = {};

function rebuild() {
  data = DATASETS[currentDataset];
  entityMap = {};
  nodeMeshes = {};
  edgeLines = {};
  labelSprites = {};
  nodePositions = {};
  data.entities.forEach(e => entityMap[e.id] = e);

  clearAllGroups();
  buildLayersView(data, entityMap, nodeMeshes, edgeLines, labelSprites, nodePositions);
  camera.position.set(0, 90, 100);
  controls.target.set(0, 20, 0);

  setGraphData(data, entityMap, nodeMeshes, edgeLines, labelSprites, nodePositions);
  buildFilters();
  buildEventSelect();
}

function init() {
  const container = document.getElementById('canvas-container');
  initEngine(container);
  initUI();

  rebuild();
  setupSearch();
  setupEventTrigger();
  setupInteraction(renderer.domElement, rebuild);

  // Dataset buttons
  document.querySelectorAll('[data-ds]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-ds]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentDataset = btn.dataset.ds;
      closePanel();
      rebuild();
    });
  });

  // Theme
  document.getElementById('theme-toggle').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', theme === 'light' ? 'light' : '');
    applyTheme(theme);
    rebuild();
  });

  // Animation loop
  animate(t => {
    Object.values(nodeMeshes).forEach(m => {
      if (m.visible && m.userData.glow) {
        const p = Math.sin(t * 1.5 + m.position.x * 0.1) * 0.04;
        m.userData.glow.scale.setScalar(1 + p * 3);
      }
    });
    document.getElementById('stats').textContent = `${data.entities.length} entities | ${data.relationships.length} rels | ${currentDataset}`;
  });
}

init();
