// ── Layered view ──
// - Circular disc layers
// - Process steps rendered INSIDE their parent process bubbles
// - Information + Data Stores merged on one bottom layer
import * as THREE from 'three';
import { ENTITY_TYPES, LAYERS, LAYER_GROUPS, REL_COLORS } from '../config.js';
import {
  auxGroup, nodeGroup, labelGroup, edgeGroup, currentTheme,
  createNodeMesh, createContainerMesh, createLayerDisc, makeLabel, createEdgeCurve
} from '../engine.js';

export function buildLayersView(data, entityMap, nodeMeshes, edgeLines, labelSprites, nodePositions) {
  const dark = currentTheme === 'dark';
  const layerSpacing = 22;
  const startY = (LAYERS.length - 1) * layerSpacing / 2;
  const discRadius = 55;

  // Track group vertical bounds for brackets
  const groupBounds = {};

  // Build a map: process_id -> [step entities]
  const processSteps = {};
  data.relationships.forEach(r => {
    if (r.type === 'contains' && entityMap[r.source]?.type === 'business_process' && entityMap[r.target]?.type === 'process_step') {
      if (!processSteps[r.source]) processSteps[r.source] = [];
      processSteps[r.source].push(entityMap[r.target]);
    }
  });

  // Build step sequence map from linked_to relationships
  const stepNext = {};
  data.relationships.forEach(r => {
    if (r.type === 'linked_to' && entityMap[r.source]?.type === 'process_step' && entityMap[r.target]?.type === 'process_step') {
      stepNext[r.source] = r.target;
    }
  });

  LAYERS.forEach((layer, li) => {
    const y = startY - li * layerSpacing;
    const group = layer.group;

    // Entities for this layer
    let ents;
    if (layer.types) {
      ents = data.entities.filter(e => layer.types.includes(e.type));
    } else {
      ents = data.entities.filter(e => e.type === layer.id);
    }

    if (!groupBounds[group]) groupBounds[group] = { minY: y, maxY: y, count: 0 };
    groupBounds[group].minY = Math.min(groupBounds[group].minY, y);
    groupBounds[group].maxY = Math.max(groupBounds[group].maxY, y);
    groupBounds[group].count += ents.length;

    // ── Circular disc ──
    const { disc, ring } = createLayerDisc(layer.color, new THREE.Vector3(0, y, 0), discRadius);
    disc.userData.layerId = layer.id;
    disc.userData.layerTypes = layer.types || [layer.id];
    disc.userData.isLayerDisc = true;
    disc.userData.baseOpacity = disc.material.opacity;
    ring.userData.layerRing = layer.id;
    ring.userData.baseOpacity = ring.material.opacity;
    auxGroup.add(disc);
    auxGroup.add(ring);

    // Layer label
    const lbl = makeLabel(layer.label, layer.color, {
      width: 512, height: 48, font: '20px',
      scaleX: 16, scaleY: 1.6, align: 'left', opacity: dark ? 0.7 : 0.8
    });
    lbl.position.set(-discRadius - 8, y + 0.5, 0);
    auxGroup.add(lbl);

    // ── Place entities ──
    if (layer.id === 'business_process') {
      // Processes as big container bubbles with steps inside
      buildProcessContainers(ents, processSteps, stepNext, y, data, entityMap, nodeMeshes, edgeLines, labelSprites, nodePositions);
    } else if (layer.types) {
      // Merged info + data layer — group them with visual links
      buildInfoDataLayer(ents, y, entityMap, nodeMeshes, labelSprites, nodePositions);
    } else {
      // Standard layer — distribute nodes in an arc
      distributeOnDisc(ents, y, discRadius * 0.7, nodeMeshes, labelSprites, nodePositions);
    }
  });

  // ── Group brackets ──
  Object.entries(LAYER_GROUPS).forEach(([gid, ginfo]) => {
    const bounds = groupBounds[gid];
    if (!bounds || bounds.count === 0) return;
    const midY = (bounds.maxY + bounds.minY) / 2;

    const lineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(discRadius + 6, bounds.maxY + 6, 0),
      new THREE.Vector3(discRadius + 6, bounds.minY - 6, 0),
    ]);
    const lineMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(ginfo.color), transparent: true, opacity: dark ? 0.25 : 0.35
    });
    auxGroup.add(new THREE.Line(lineGeo, lineMat));

    const gl = makeLabel(ginfo.label, ginfo.color, {
      width: 400, height: 64, font: 'bold 24px',
      scaleX: 14, scaleY: 2, opacity: dark ? 0.55 : 0.65
    });
    gl.position.set(discRadius + 16, midY, 0);
    auxGroup.add(gl);
  });

  // ── Edges (skip contains and linked_to — those are rendered inside process bubbles) ──
  data.relationships.forEach((r, ri) => {
    if (r.type === 'contains' && entityMap[r.target]?.type === 'process_step') return;
    if (r.type === 'linked_to' && entityMap[r.source]?.type === 'process_step') return;
    const sp = nodePositions[r.source], tp = nodePositions[r.target];
    if (!sp || !tp) return;
    const line = createEdgeCurve(sp, tp, REL_COLORS[r.type] || '#667788');
    line.userData = { relIndex: ri, source: r.source, target: r.target };
    edgeGroup.add(line);
    edgeLines[ri] = line;
  });
}

// ── Process containers with steps inside ──
function buildProcessContainers(processes, processSteps, stepNext, layerY, data, entityMap, nodeMeshes, edgeLines, labelSprites, nodePositions) {
  const dark = currentTheme === 'dark';
  const spacing = Math.min(36, 110 / Math.max(processes.length, 1));
  const totalW = (processes.length - 1) * spacing;
  const startX = -totalW / 2;

  processes.forEach((proc, pi) => {
    const steps = processSteps[proc.id] || [];
    const bubbleRadius = Math.max(5, 2.5 + steps.length * 1.0);
    const cx = startX + pi * spacing;
    const procPos = new THREE.Vector3(cx, layerY + 2, 0);

    // Container bubble
    const { mesh: container, wire, glow } = createContainerMesh(ENTITY_TYPES.business_process.color, procPos, bubbleRadius);
    container.userData = { entityId: proc.id };
    nodeGroup.add(container);
    auxGroup.add(wire);
    auxGroup.add(glow);
    nodeMeshes[proc.id] = container;
    nodePositions[proc.id] = procPos.clone();

    // Process label above bubble
    const plbl = makeLabel(proc.name, ENTITY_TYPES.business_process.color, {
      width: 512, height: 48, font: 'bold 20px', scaleX: 16, scaleY: 1.8, opacity: 0.9
    });
    plbl.position.set(cx, layerY + bubbleRadius + 4, 0);
    labelGroup.add(plbl);
    labelSprites[proc.id] = plbl;

    // Order steps by sequence
    const ordered = orderSteps(steps, stepNext);

    // Place steps in a horizontal line inside the bubble (cleaner than arc when zoomed)
    const stepSpacing = Math.min(3, (bubbleRadius * 1.4) / Math.max(ordered.length, 1));
    const stepsW = (ordered.length - 1) * stepSpacing;
    const stepsStartX = cx - stepsW / 2;

    ordered.forEach((step, si) => {
      const sx = stepsStartX + si * stepSpacing;
      const stepPos = new THREE.Vector3(sx, layerY + 2, 0);

      const { mesh, glow: sg } = createNodeMesh(ENTITY_TYPES.process_step.color, stepPos, 0.8);
      mesh.userData = { entityId: step.id };
      nodeGroup.add(mesh);
      auxGroup.add(sg);
      nodeMeshes[step.id] = mesh;
      nodePositions[step.id] = stepPos.clone();

      const slbl = makeLabel(step.name, ENTITY_TYPES.process_step.color, {
        width: 400, height: 40, font: '16px', scaleX: 10, scaleY: 1.1, opacity: 0.75
      });
      slbl.position.set(sx, layerY + 3.5, 0);
      labelGroup.add(slbl);
      labelSprites[step.id] = slbl;
    });

    // Draw step-to-step links inside bubble
    for (let si = 0; si < ordered.length - 1; si++) {
      const fromId = ordered[si].id;
      const toId = ordered[si + 1].id;
      const sp = nodePositions[fromId], tp = nodePositions[toId];
      if (!sp || !tp) continue;

      const ri = data.relationships.findIndex(r =>
        r.type === 'linked_to' && r.source === fromId && r.target === toId
      );

      const mid = new THREE.Vector3().addVectors(sp, tp).multiplyScalar(0.5);
      mid.y += 0.8;
      const curve = new THREE.QuadraticBezierCurve3(sp.clone(), mid, tp.clone());
      const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(8));
      const mat = new THREE.LineBasicMaterial({
        color: new THREE.Color(REL_COLORS.linked_to), transparent: true, opacity: 0.4
      });
      const line = new THREE.Line(geo, mat);
      if (ri >= 0) {
        line.userData = { relIndex: ri, source: fromId, target: toId };
        edgeLines[ri] = line;
      }
      edgeGroup.add(line);
    }
  });
}

function orderSteps(steps, stepNext) {
  if (steps.length === 0) return [];
  // Find first step (not a target of any linked_to within this set)
  const ids = new Set(steps.map(s => s.id));
  const targets = new Set();
  Object.entries(stepNext).forEach(([src, tgt]) => {
    if (ids.has(src) && ids.has(tgt)) targets.add(tgt);
  });
  let first = steps.find(s => !targets.has(s.id)) || steps[0];
  const ordered = [first];
  const visited = new Set([first.id]);
  let cur = first.id;
  while (stepNext[cur] && ids.has(stepNext[cur]) && !visited.has(stepNext[cur])) {
    const next = steps.find(s => s.id === stepNext[cur]);
    if (!next) break;
    ordered.push(next);
    visited.add(next.id);
    cur = next.id;
  }
  // Append any steps not yet placed
  steps.forEach(s => { if (!visited.has(s.id)) ordered.push(s); });
  return ordered;
}

// ── Info + Data merged layer ──
function buildInfoDataLayer(ents, layerY, entityMap, nodeMeshes, labelSprites, nodePositions) {
  const dark = currentTheme === 'dark';
  const infoEnts = ents.filter(e => e.type === 'information');
  const dataEnts = ents.filter(e => e.type === 'data_store');

  // Info on the left arc, data on the right arc
  const placeGroup = (items, centerX, typeColor) => {
    const arcSpan = Math.min(items.length * 7, 35);
    items.forEach((e, i) => {
      const angle = ((i / Math.max(items.length - 1, 1)) - 0.5) * (Math.PI * 0.5);
      const r = 20;
      const x = centerX + Math.cos(angle) * r * 0.3;
      const z = Math.sin(angle) * r * 0.6;
      const pos = new THREE.Vector3(x + (i - (items.length - 1) / 2) * 6, layerY + 1.5, z);
      nodePositions[e.id] = pos.clone();

      const { mesh, glow } = createNodeMesh(typeColor, pos);
      mesh.userData = { entityId: e.id };
      nodeGroup.add(mesh);
      auxGroup.add(glow);
      nodeMeshes[e.id] = mesh;

      const lbl = makeLabel(e.name, typeColor, {
        width: 400, height: 40, font: '16px', scaleX: 11, scaleY: 1.3, opacity: 0.75
      });
      lbl.position.set(pos.x, pos.y + 2.3, pos.z);
      labelGroup.add(lbl);
      labelSprites[e.id] = lbl;
    });
  };

  // Sub-labels
  if (infoEnts.length) {
    const il = makeLabel('Information', ENTITY_TYPES.information.color, {
      width: 300, height: 36, font: '16px', scaleX: 10, scaleY: 1.2, opacity: 0.6
    });
    il.position.set(-20, layerY + 4.5, 0);
    auxGroup.add(il);
    placeGroup(infoEnts, -20, ENTITY_TYPES.information.color);
  }
  if (dataEnts.length) {
    const dl = makeLabel('Data Stores', ENTITY_TYPES.data_store.color, {
      width: 300, height: 36, font: '16px', scaleX: 10, scaleY: 1.2, opacity: 0.6
    });
    dl.position.set(20, layerY + 4.5, 0);
    auxGroup.add(dl);
    placeGroup(dataEnts, 20, ENTITY_TYPES.data_store.color);
  }
}

// ── Standard disc distribution ──
function distributeOnDisc(ents, layerY, maxRadius, nodeMeshes, labelSprites, nodePositions) {
  if (ents.length === 0) return;
  const spacing = Math.min(8, (maxRadius * 2) / ents.length);
  const totalW = (ents.length - 1) * spacing;
  const startX = -totalW / 2;

  ents.forEach((e, ei) => {
    const pos = new THREE.Vector3(startX + ei * spacing, layerY + 1.5, (Math.random() - 0.5) * 3);
    nodePositions[e.id] = pos.clone();
    const { mesh, glow } = createNodeMesh(ENTITY_TYPES[e.type].color, pos);
    mesh.userData = { entityId: e.id };
    nodeGroup.add(mesh);
    auxGroup.add(glow);
    nodeMeshes[e.id] = mesh;

    const lbl = makeLabel(e.name, ENTITY_TYPES[e.type].color, {
      width: 512, height: 48, font: '18px', scaleX: 13, scaleY: 1.5, opacity: 0.8
    });
    lbl.position.set(pos.x, pos.y + 2.5, pos.z);
    labelGroup.add(lbl);
    labelSprites[e.id] = lbl;
  });
}
