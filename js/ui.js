// ── UI: search, filters, panels, events, hover ──
import { ENTITY_TYPES, REL_COLORS, LAYERS, LAYER_GROUPS } from './config.js';
import { camera, controls, nodeGroup, edgeGroup, labelGroup, auxGroup, currentTheme, flyTo, flowParticle } from './engine.js';
import * as THREE from 'three';

let data, entityMap, nodeMeshes, edgeLines, labelSprites, nodePositions;
let selectedEntity = null, eventAnimating = false, eventAnimationId = null;
let raycaster, mouse;

export function initUI() {
  raycaster = new THREE.Raycaster();
  mouse = new THREE.Vector2();
}

export function setGraphData(d, em, nm, el, ls, np) {
  data = d; entityMap = em; nodeMeshes = nm; edgeLines = el; labelSprites = ls; nodePositions = np;
}

// ── Filters ──
let filters = {};
export function buildFilters() {
  const el = document.getElementById('filters');
  el.innerHTML = '';
  filters = {};
  const counts = {};
  Object.keys(ENTITY_TYPES).forEach(t => { counts[t] = 0; filters[t] = true; });
  data.entities.forEach(e => counts[e.type]++);
  Object.entries(ENTITY_TYPES).forEach(([key, val]) => {
    if (counts[key] === 0) return;
    const item = document.createElement('div');
    item.className = 'filter-item';
    item.innerHTML = `<div class="filter-dot" style="background:${val.color}"></div><span>${val.label}</span><span class="filter-count">${counts[key]}</span>`;
    item.addEventListener('click', () => {
      filters[key] = !filters[key];
      item.classList.toggle('disabled', !filters[key]);
      applyFilters();
    });
    el.appendChild(item);
  });
}

function applyFilters() {
  data.entities.forEach(e => {
    const v = filters[e.type];
    if (nodeMeshes[e.id]) { nodeMeshes[e.id].visible = v; if (nodeMeshes[e.id].userData.glow) nodeMeshes[e.id].userData.glow.visible = v; }
    if (labelSprites[e.id]) labelSprites[e.id].visible = v;
  });
  data.relationships.forEach((r, ri) => {
    if (!edgeLines[ri]) return;
    edgeLines[ri].visible = (filters[entityMap[r.source]?.type] !== false) && (filters[entityMap[r.target]?.type] !== false);
  });
}

// ── Search ──
export function setupSearch() {
  const input = document.getElementById('search-input');
  const ac = document.getElementById('autocomplete');
  input.value = '';
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    if (!q) { ac.style.display = 'none'; return; }
    const m = data.entities.filter(e => e.name.toLowerCase().includes(q) || e.id.toLowerCase().includes(q)).slice(0, 10);
    if (!m.length) { ac.style.display = 'none'; return; }
    ac.innerHTML = '';
    m.forEach(e => {
      const it = document.createElement('div'); it.className = 'ac-item';
      it.innerHTML = `<div class="ac-dot" style="background:${ENTITY_TYPES[e.type].color}"></div><span class="ac-name">${e.name}</span><span class="ac-type">${ENTITY_TYPES[e.type].label}</span>`;
      it.addEventListener('click', () => { selectEntity(e.id); ac.style.display = 'none'; input.value = e.name; });
      ac.appendChild(it);
    });
    ac.style.display = 'block';
  });
  document.addEventListener('click', ev => { if (!ev.target.closest('#search-container')) ac.style.display = 'none'; });
}

// ── Events ──
export function buildEventSelect() {
  const sel = document.getElementById('event-select');
  sel.innerHTML = '';
  data.events.forEach(ev => { const o = document.createElement('option'); o.value = ev.id; o.textContent = ev.name; sel.appendChild(o); });
}

export function setupEventTrigger() {
  document.getElementById('trigger-btn').addEventListener('click', triggerEvent);
}

function triggerEvent() {
  if (eventAnimating) return;
  const ev = data.events.find(e => e.id === document.getElementById('event-select').value);
  if (!ev) return;
  eventAnimating = true;
  document.getElementById('trigger-btn').disabled = true;
  resetHighlights(); closePanel();

  data.entities.forEach(e => {
    if (labelSprites[e.id]) labelSprites[e.id].material.opacity = 0.1;
    if (nodeMeshes[e.id]?.userData.glow) nodeMeshes[e.id].userData.glow.material.opacity = 0.01;
  });
  data.relationships.forEach((r, ri) => { if (edgeLines[ri]) edgeLines[ri].material.opacity = 0.02; });

  let step = 0;
  const status = document.getElementById('event-status');
  const next = () => {
    if (step >= ev.path.length) {
      status.textContent = 'Complete!';
      setTimeout(() => { eventAnimating = false; document.getElementById('trigger-btn').disabled = false; status.textContent = ''; resetHighlights(); }, 2000);
      return;
    }
    const id = ev.path[step];
    status.textContent = entityMap[id]?.name || id;
    if (nodeMeshes[id]) {
      nodeMeshes[id].material.emissiveIntensity = 1;
      nodeMeshes[id].scale.set(1.8, 1.8, 1.8);
      if (nodeMeshes[id].userData.glow) nodeMeshes[id].userData.glow.material.opacity = 0.35;
    }
    if (labelSprites[id]) labelSprites[id].material.opacity = 1;
    if (step > 0) {
      const prev = ev.path[step - 1];
      let hasEdge = false;
      data.relationships.forEach((r, ri) => {
        if ((r.source === prev && r.target === id) || (r.source === id && r.target === prev)) {
          if (edgeLines[ri]) {
            edgeLines[ri].material.opacity = 0.9;
            edgeLines[ri].material.color.set('#ffffff');
            edgeLines[ri].visible = true;
            hasEdge = true;
          }
        }
      });
      if (nodeMeshes[prev]?.position && nodeMeshes[id]?.position) {
        flowParticle(nodeMeshes[prev].position, nodeMeshes[id].position);
      }
    }
    step++;
    eventAnimationId = setTimeout(next, 700);
  };
  next();
}

// ── Full chain traversal ──
function collectFullChain(id) {
  const chainNodes = new Set([id]);
  const chainEdges = new Set();
  const visited = new Set([id]);
  const queue = [id];

  const outEdges = {}, inEdges = {};
  data.relationships.forEach((r, ri) => {
    if (!outEdges[r.source]) outEdges[r.source] = [];
    if (!inEdges[r.target]) inEdges[r.target] = [];
    outEdges[r.source].push({ target: r.target, ri });
    inEdges[r.target].push({ source: r.source, ri });
  });

  while (queue.length > 0) {
    const cur = queue.shift();
    (outEdges[cur] || []).forEach(({ target, ri }) => {
      chainEdges.add(ri);
      if (!visited.has(target)) { visited.add(target); chainNodes.add(target); queue.push(target); }
    });
    (inEdges[cur] || []).forEach(({ source, ri }) => {
      chainEdges.add(ri);
      if (!visited.has(source)) { visited.add(source); chainNodes.add(source); queue.push(source); }
    });
  }
  return { chainNodes, chainEdges };
}

// ── Selection ──
function selectEntity(id) {
  resetHighlights();
  selectedEntity = id;
  const mesh = nodeMeshes[id];
  if (!mesh) return;
  mesh.material.emissiveIntensity = 0.9;
  mesh.scale.set(1.6, 1.6, 1.6);
  if (mesh.userData.glow) mesh.userData.glow.material.opacity = 0.3;

  const { chainNodes, chainEdges } = collectFullChain(id);
  const directRels = data.relationships.filter(r => r.source === id || r.target === id);

  data.relationships.forEach((r, ri) => {
    if (!edgeLines[ri]) return;
    if (r.source === id || r.target === id) {
      edgeLines[ri].material.opacity = 1.0;
      edgeLines[ri].material.color.set('#ffffff');
    } else if (chainEdges.has(ri)) {
      edgeLines[ri].material.opacity = 0.55;
    } else {
      edgeLines[ri].material.opacity = 0.015;
    }
  });

  const directNeighbors = new Set();
  directRels.forEach(r => { directNeighbors.add(r.source); directNeighbors.add(r.target); });

  data.entities.forEach(e => {
    if (e.id === id) return;
    if (directNeighbors.has(e.id)) {
      if (nodeMeshes[e.id]) {
        nodeMeshes[e.id].material.emissiveIntensity = 0.8;
        nodeMeshes[e.id].scale.set(1.3, 1.3, 1.3);
        if (nodeMeshes[e.id].userData.glow) nodeMeshes[e.id].userData.glow.material.opacity = 0.2;
      }
      if (labelSprites[e.id]) labelSprites[e.id].material.opacity = 1.0;
    } else if (chainNodes.has(e.id)) {
      if (nodeMeshes[e.id]) {
        nodeMeshes[e.id].material.emissiveIntensity = 0.5;
        if (nodeMeshes[e.id].userData.glow) nodeMeshes[e.id].userData.glow.material.opacity = 0.1;
      }
      if (labelSprites[e.id]) labelSprites[e.id].material.opacity = 0.7;
    } else {
      if (nodeMeshes[e.id]) {
        nodeMeshes[e.id].material.emissiveIntensity = 0.05;
        if (nodeMeshes[e.id].userData.glow) nodeMeshes[e.id].userData.glow.material.opacity = 0.0;
      }
      if (labelSprites[e.id]) labelSprites[e.id].material.opacity = 0.06;
    }
  });

  flyTo(mesh.position.clone(), 70);
  showEntityPanel(id, directRels);
}

function showEntityPanel(id, rels) {
  const e = entityMap[id];
  if (!e) return;
  const content = document.getElementById('panel-content');
  const out = rels.filter(r => r.source === id), inc = rels.filter(r => r.target === id);
  let h = `<div class="panel-type">${ENTITY_TYPES[e.type].label}</div>
    <div class="panel-header"><div class="panel-type-dot" style="background:${ENTITY_TYPES[e.type].color}"></div><div class="panel-title">${e.name}</div></div>
    <div class="panel-id">${e.id}</div><div class="panel-desc">${e.description}</div>`;
  if (out.length) {
    h += `<div class="panel-section-title">Outgoing (${out.length})</div>`;
    out.forEach(r => {
      const t = entityMap[r.target];
      h += `<div class="rel-item" data-ri="${data.relationships.indexOf(r)}"><div class="rel-label">${r.type.replace(/_/g, ' ')} &rarr;</div><div class="rel-target">${t?.name || r.target}</div></div>`;
    });
  }
  if (inc.length) {
    h += `<div class="panel-section-title">Incoming (${inc.length})</div>`;
    inc.forEach(r => {
      const s = entityMap[r.source];
      h += `<div class="rel-item" data-ri="${data.relationships.indexOf(r)}"><div class="rel-label">&larr; ${r.type.replace(/_/g, ' ')}</div><div class="rel-target">${s?.name || r.source}</div></div>`;
    });
  }
  const gaps = detectGaps(id);
  if (gaps.length) {
    h += `<div class="panel-section-title" style="color:#ef5350;">Gaps (${gaps.length})</div>`;
    gaps.forEach(g => h += `<div class="rel-item" style="border-color:rgba(239,83,80,0.3);"><div class="rel-label" style="color:#ef5350;">&#9888;</div><div class="rel-target" style="color:#ef9a9a;">${g}</div></div>`);
  }
  content.innerHTML = h;
  openPanel();
  content.querySelectorAll('.rel-item[data-ri]').forEach(it => it.addEventListener('click', () => showRelPanel(parseInt(it.dataset.ri))));
}

function showRelPanel(idx) {
  const r = data.relationships[idx];
  if (!r) return;
  resetHighlights();
  if (edgeLines[idx]) { edgeLines[idx].material.opacity = 1; edgeLines[idx].material.color.set('#ffffff'); }
  [r.source, r.target].forEach(id => {
    if (nodeMeshes[id]) { nodeMeshes[id].material.emissiveIntensity = 0.8; nodeMeshes[id].scale.set(1.4, 1.4, 1.4); }
  });
  const s = entityMap[r.source], t = entityMap[r.target];
  const content = document.getElementById('panel-content');
  content.innerHTML = `<div class="panel-type">Relationship</div>
    <div class="panel-header"><div class="panel-type-dot" style="background:${REL_COLORS[r.type] || '#999'}"></div><div class="panel-title">${r.type.replace(/_/g, ' ')}</div></div>
    <div class="panel-desc">${r.label}</div><div class="panel-section-title">Details</div>
    <div class="rel-detail-row"><span class="rel-detail-label">Type</span><span class="rel-detail-value">${r.type}</span></div>
    <div class="rel-detail-row"><span class="rel-detail-label">Source</span><span class="rel-detail-value goto" data-goto="${r.source}">${s?.name || r.source}</span></div>
    <div class="rel-detail-row"><span class="rel-detail-label">Target</span><span class="rel-detail-value goto" data-goto="${r.target}">${t?.name || r.target}</span></div>`;
  openPanel();
  content.querySelectorAll('.goto').forEach(el => el.addEventListener('click', () => selectEntity(el.dataset.goto)));
}

function detectGaps(id) {
  const e = entityMap[id];
  if (!e) return [];
  const g = [];
  const out = new Set(data.relationships.filter(r => r.source === id).map(r => r.type));
  const inc = new Set(data.relationships.filter(r => r.target === id).map(r => r.type));
  if (e.type === 'organization_unit' && !inc.has('managed_by')) g.push('No capability assigns to this unit');
  if (e.type === 'business_capability' && !out.has('supported_by') && !out.has('managed_by')) g.push('No app or org supports this capability');
  if (e.type === 'application' && !out.has('includes')) g.push('No systems documented');
  if (e.type === 'business_process' && !out.has('contains')) g.push('No process steps defined');
  if (e.type === 'system' && !out.has('stores_in')) g.push('No data store connection');
  return g;
}

function resetHighlights() {
  const dark = currentTheme === 'dark';
  data.entities.forEach(e => {
    if (nodeMeshes[e.id]) {
      nodeMeshes[e.id].material.emissiveIntensity = dark ? 0.35 : 0.25;
      nodeMeshes[e.id].scale.set(1, 1, 1);
      if (nodeMeshes[e.id].userData.glow) nodeMeshes[e.id].userData.glow.material.opacity = dark ? 0.08 : 0.06;
    }
    if (labelSprites[e.id]) labelSprites[e.id].material.opacity = 0.8;
  });
  data.relationships.forEach((r, ri) => {
    if (edgeLines[ri]) {
      edgeLines[ri].material.opacity = 0.2;
      edgeLines[ri].material.color.set(REL_COLORS[r.type] || '#667788');
    }
  });
  selectedEntity = null;
}

function openPanel() {
  const panel = document.getElementById('side-panel');
  panel.classList.add('open');
  panel.classList.remove('collapsed');
  const toggle = document.getElementById('panel-toggle');
  if (toggle) toggle.innerHTML = '&#9660;';
}

export function closePanel() {
  const panel = document.getElementById('side-panel');
  panel.classList.remove('open');
  panel.classList.remove('collapsed');
  resetHighlights();
}

// ── Mouse/touch interaction ──
export function setupInteraction(canvas, rebuildCallback) {
  const tooltip = document.getElementById('tooltip');
  let hoveredNodeId = null;
  let hoveredLayerId = null;
  let focusedLayerId = null;  // clicked/active layer
  let focusedLayerTypes = null;
  let savedCamPos = null, savedCamTarget = null;

  // ── CLICK ──
  canvas.addEventListener('click', ev => {
    updateMouse(ev);
    raycaster.setFromCamera(mouse, camera);

    // 1. Node click
    const nodeHits = raycaster.intersectObjects(nodeGroup.children.filter(c => c.visible));
    if (nodeHits.length && nodeHits[0].object.userData.entityId) {
      if (focusedLayerId) restoreLayerFocus();
      selectEntity(nodeHits[0].object.userData.entityId);
      return;
    }

    // 2. Edge click
    const eHits = raycaster.intersectObjects(edgeGroup.children.filter(c => c.visible));
    if (eHits.length && eHits[0].distance < 50) {
      if (focusedLayerId) restoreLayerFocus();
      showRelPanel(eHits[0].object.userData.relIndex);
      return;
    }

    // 3. Layer disc click
    const discHits = raycaster.intersectObjects(auxGroup.children.filter(c => c.userData.isLayerDisc && c.visible));
    if (discHits.length) {
      const lid = discHits[0].object.userData.layerId;
      const types = discHits[0].object.userData.layerTypes;
      if (lid) {
        if (selectedEntity) closePanel();
        if (focusedLayerId === lid) {
          // Click same layer again — unfocus
          restoreLayerFocus();
        } else {
          // Focus this layer
          if (focusedLayerId) restoreLayerFocus();
          applyLayerFocus(lid, types);
        }
        return;
      }
    }

    // 4. Empty space — deselect everything
    if (selectedEntity) closePanel();
    if (focusedLayerId) restoreLayerFocus();
  });

  // ── MOUSEMOVE ──
  canvas.addEventListener('mousemove', ev => {
    if (eventAnimating) {
      updateMouse(ev); raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(nodeGroup.children.filter(c => c.visible));
      if (hits.length) { const e = entityMap[hits[0].object.userData.entityId]; if (e) { showTooltip(ev, e.name, ENTITY_TYPES[e.type].label); canvas.style.cursor = 'pointer'; return; } }
      hideTooltip(); canvas.style.cursor = 'default';
      return;
    }

    updateMouse(ev);
    raycaster.setFromCamera(mouse, camera);

    // Nodes — hover works always (tooltip + glow if no selection)
    const nodeHits = raycaster.intersectObjects(nodeGroup.children.filter(c => c.visible));
    if (nodeHits.length && nodeHits[0].object.userData.entityId) {
      const eid = nodeHits[0].object.userData.entityId;
      const e = entityMap[eid];
      if (e) {
        if (!selectedEntity && !focusedLayerId) {
          if (hoveredLayerId) { clearLayerHighlight(); hoveredLayerId = null; }
          if (hoveredNodeId !== eid) { clearNodeHover(); hoveredNodeId = eid; applyNodeHover(eid); }
        }
        showTooltip(ev, e.name, ENTITY_TYPES[e.type].label);
        canvas.style.cursor = 'pointer';
        return;
      }
    }
    if (hoveredNodeId && !selectedEntity && !focusedLayerId) { clearNodeHover(); hoveredNodeId = null; }

    // If entity selected or layer focused, skip disc hover
    if (selectedEntity || focusedLayerId) { hideTooltip(); canvas.style.cursor = 'default'; return; }

    // Layer disc hover — just subtle highlight (no spread)
    const discHits = raycaster.intersectObjects(auxGroup.children.filter(c => c.userData.isLayerDisc && c.visible));
    if (discHits.length) {
      const lid = discHits[0].object.userData.layerId;
      if (lid && hoveredLayerId !== lid) {
        clearLayerHighlight();
        hoveredLayerId = lid;
        applyLayerHighlight(lid);
      }
      const layerCfg = LAYERS.find(l => l.id === lid);
      if (layerCfg) showTooltip(ev, layerCfg.label, countLayerEntities(discHits[0].object.userData.layerTypes) + ' entities — click to focus');
      canvas.style.cursor = 'pointer';
      return;
    }

    if (hoveredLayerId) { clearLayerHighlight(); hoveredLayerId = null; }
    hideTooltip();
    canvas.style.cursor = 'default';
  });

  // ── Helpers ──
  function showTooltip(ev, name, type) {
    tooltip.querySelector('.tt-name').textContent = name;
    tooltip.querySelector('.tt-type').textContent = type;
    tooltip.style.left = ev.clientX + 12 + 'px';
    tooltip.style.top = ev.clientY + 12 + 'px';
    tooltip.style.display = 'block';
  }
  function hideTooltip() { tooltip.style.display = 'none'; }
  function countLayerEntities(types) { return data.entities.filter(e => types.includes(e.type)).length; }

  // ── Node hover (subtle glow) ──
  function applyNodeHover(eid) {
    const dark = currentTheme === 'dark';
    const mesh = nodeMeshes[eid];
    if (!mesh) return;
    mesh.scale.set(1.4, 1.4, 1.4);
    mesh.material.emissiveIntensity = dark ? 0.7 : 0.5;
    if (mesh.userData.glow) mesh.userData.glow.material.opacity = 0.25;
    data.relationships.forEach((r, ri) => {
      if (!edgeLines[ri]) return;
      if (r.source === eid || r.target === eid) edgeLines[ri].material.opacity = 0.6;
    });
  }

  function clearNodeHover() {
    const dark = currentTheme === 'dark';
    if (!hoveredNodeId) return;
    const mesh = nodeMeshes[hoveredNodeId];
    if (mesh) {
      mesh.scale.set(1, 1, 1);
      mesh.material.emissiveIntensity = dark ? 0.35 : 0.25;
      if (mesh.userData.glow) mesh.userData.glow.material.opacity = dark ? 0.08 : 0.06;
    }
    data.relationships.forEach((r, ri) => {
      if (!edgeLines[ri]) return;
      if (r.source === hoveredNodeId || r.target === hoveredNodeId) edgeLines[ri].material.opacity = 0.2;
    });
  }

  // ── Layer HOVER highlight (just disc glow, no spread) ──
  function applyLayerHighlight(lid) {
    auxGroup.children.forEach(c => {
      if (c.userData.isLayerDisc && c.userData.layerId === lid) {
        c.material.opacity = (c.userData.baseOpacity || 0.04) * 4;
      }
      if (c.userData.layerRing === lid) {
        c.material.opacity = (c.userData.baseOpacity || 0.1) * 2.5;
      }
    });
  }

  function clearLayerHighlight() {
    if (!hoveredLayerId) return;
    auxGroup.children.forEach(c => {
      if (c.userData.isLayerDisc && c.userData.layerId === hoveredLayerId && c.userData.baseOpacity !== undefined) {
        c.material.opacity = c.userData.baseOpacity;
      }
      if (c.userData.layerRing === hoveredLayerId && c.userData.baseOpacity !== undefined) {
        c.material.opacity = c.userData.baseOpacity;
      }
    });
  }

  // ── Layer CLICK focus: zoom camera to layer, brighten it, dim others ──
  // Nothing moves — all positions stay, edges stay beautiful.
  function getLayerY(layerId) {
    for (const c of auxGroup.children) {
      if (c.userData.isLayerDisc && c.userData.layerId === layerId) return c.position.y;
    }
    return 0;
  }

  function applyLayerFocus(lid, types) {
    const dark = currentTheme === 'dark';
    focusedLayerId = lid;
    focusedLayerTypes = types;
    const targetY = getLayerY(lid);

    savedCamPos = camera.position.clone();
    savedCamTarget = controls.target.clone();

    // Disc/ring glow for focused, dim others
    auxGroup.children.forEach(c => {
      const isTarget = (c.userData.isLayerDisc && c.userData.layerId === lid) || (c.userData.layerRing === lid);
      if (isTarget) {
        if (c.userData.isLayerDisc) c.material.opacity = (c.userData.baseOpacity || 0.04) * 5;
        if (c.userData.layerRing) c.material.opacity = (c.userData.baseOpacity || 0.1) * 3;
      } else {
        if (c.userData.isLayerDisc) c.material.opacity = (c.userData.baseOpacity || 0.04) * 0.5;
        if (c.userData.layerRing) c.material.opacity = (c.userData.baseOpacity || 0.1) * 0.4;
      }
    });

    // Brighten nodes on focused layer, dim others
    data.entities.forEach(e => {
      const mesh = nodeMeshes[e.id];
      if (!mesh) return;
      const glow = mesh.userData.glow;

      if (types.includes(e.type)) {
        mesh.material.emissiveIntensity = dark ? 0.7 : 0.5;
        if (glow) glow.material.opacity = 0.18;
        if (labelSprites[e.id]) labelSprites[e.id].material.opacity = 1.0;
      } else {
        mesh.material.emissiveIntensity = dark ? 0.15 : 0.1;
        if (glow) glow.material.opacity = dark ? 0.03 : 0.02;
        if (labelSprites[e.id]) labelSprites[e.id].material.opacity = 0.25;
      }
    });

    // Edges: intra-layer bright, cross-layer dimmed, rest faint
    data.relationships.forEach((r, ri) => {
      if (!edgeLines[ri]) return;
      const sOn = types.includes(entityMap[r.source]?.type);
      const tOn = types.includes(entityMap[r.target]?.type);
      edgeLines[ri].material.opacity = (sOn && tOn) ? 0.5 : (sOn || tOn) ? 0.15 : 0.04;
    });

    // Zoom to the layer
    flyTo(new THREE.Vector3(0, targetY, 0), 55);
  }

  function restoreLayerFocus() {
    const dark = currentTheme === 'dark';
    focusedLayerId = null;
    focusedLayerTypes = null;

    // Restore disc/ring opacity
    auxGroup.children.forEach(c => {
      if (c.userData.isLayerDisc && c.userData.baseOpacity !== undefined) c.material.opacity = c.userData.baseOpacity;
      if (c.userData.layerRing && c.userData.baseOpacity !== undefined) c.material.opacity = c.userData.baseOpacity;
    });

    // Restore nodes
    data.entities.forEach(e => {
      if (nodeMeshes[e.id]) {
        nodeMeshes[e.id].material.emissiveIntensity = dark ? 0.35 : 0.25;
        nodeMeshes[e.id].scale.set(1, 1, 1);
        if (nodeMeshes[e.id].userData.glow) nodeMeshes[e.id].userData.glow.material.opacity = dark ? 0.08 : 0.06;
      }
      if (labelSprites[e.id]) labelSprites[e.id].material.opacity = 0.8;
    });

    // Restore edges
    data.relationships.forEach((r, ri) => {
      if (edgeLines[ri]) { edgeLines[ri].material.opacity = 0.2; edgeLines[ri].visible = true; }
    });

    // Restore camera
    if (savedCamPos) {
      const dist = savedCamPos.distanceTo(savedCamTarget || new THREE.Vector3(0, 20, 0));
      flyTo(savedCamTarget || new THREE.Vector3(0, 20, 0), dist);
      savedCamPos = null; savedCamTarget = null;
    }
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (selectedEntity) closePanel();
      else if (focusedLayerId) restoreLayerFocus();
    }
  });
  document.getElementById('panel-close').addEventListener('click', closePanel);
}

function updateMouse(ev) {
  mouse.x = (ev.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(ev.clientY / window.innerHeight) * 2 + 1;
}
