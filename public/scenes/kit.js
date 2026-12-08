// PDD ARZAN — reusable 3D kit for animated driver-view questions (Three.js).
// A scene module builds a world from these parts and drives it with a timeline.
import * as THREE from 'three';
import { modelCar } from './kit-models.js';

// ---------------------------------------------------------------- textures

function canvasTex(size, draw, repeatX = 1, repeatY = 1) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  draw(g, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  t.anisotropy = 8;
  return t;
}

function noise(g, s, base, spread, count, size = 2, alpha = 0.5) {
  g.fillStyle = base;
  g.fillRect(0, 0, s, s);
  for (let i = 0; i < count; i++) {
    const v = (Math.random() - 0.5) * spread;
    g.fillStyle = v > 0 ? `rgba(255,255,255,${Math.abs(v) * alpha})` : `rgba(0,0,0,${Math.abs(v) * alpha})`;
    const r = Math.random() * size + 0.5;
    g.fillRect(Math.random() * s, Math.random() * s, r, r);
  }
}

export const tex = {
  asphalt: () => canvasTex(512, (g, s) => {
    noise(g, s, '#55585d', 1, 26000, 2, 0.35);
    for (let i = 0; i < 18; i++) {          // patches / repairs
      g.fillStyle = `rgba(30,30,34,${Math.random() * 0.12})`;
      g.beginPath();
      g.ellipse(Math.random() * s, Math.random() * s, 20 + Math.random() * 70, 10 + Math.random() * 40, Math.random() * 3, 0, Math.PI * 2);
      g.fill();
    }
  }),
  grass: () => canvasTex(512, (g, s) => {
    noise(g, s, '#5f8a3a', 1, 40000, 3, 0.35);
    for (let i = 0; i < 60; i++) {
      g.fillStyle = Math.random() > 0.5 ? 'rgba(120,150,60,0.18)' : 'rgba(40,70,25,0.18)';
      g.beginPath();
      g.ellipse(Math.random() * s, Math.random() * s, 20 + Math.random() * 60, 20 + Math.random() * 60, 0, 0, Math.PI * 2);
      g.fill();
    }
  }),
  gravel: () => canvasTex(256, (g, s) => noise(g, s, '#9c968a', 1, 12000, 3, 0.55)),
  ballast: () => canvasTex(256, (g, s) => noise(g, s, '#7d7a74', 1.2, 14000, 4, 0.6)),
  concrete: () => canvasTex(512, (g, s) => {
    noise(g, s, '#8f9094', 0.8, 15000, 2, 0.3);
    g.strokeStyle = 'rgba(40,40,40,0.55)';
    g.lineWidth = 4;
    for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * s / 4, 0); g.lineTo(i * s / 4, s); g.stroke(); }
    g.beginPath(); g.moveTo(0, s / 2); g.lineTo(s, s / 2); g.stroke();
  }),
  stripes: (n = 8) => {
    const t = canvasTex(256, (g, s) => {
      for (let i = 0; i < n; i++) {
        g.fillStyle = i % 2 ? '#f4f4f4' : '#d81e1e';
        g.fillRect(i * s / n, 0, s / n, s);
      }
    });
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    return t;
  },
  poleStripes: (n = 10) => {
    const t = canvasTex(128, (g, s) => {
      for (let i = 0; i < n; i++) {
        g.fillStyle = i % 2 ? '#f2f2f2' : '#1c1c1c';
        g.fillRect(0, i * s / n, s, s / n);
      }
    });
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    return t;
  },
  glow: (color) => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.15, color);
    gr.addColorStop(0.5, color.replace(/[\d.]+\)$/, '0.25)'));
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  },
  cloud: () => {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    const g = c.getContext('2d');
    for (let i = 0; i < 26; i++) {
      const x = 90 + Math.random() * 330, y = 110 + Math.random() * 60 - (Math.abs(x - 256) < 120 ? 30 : 0);
      const r = 40 + Math.random() * 55;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(255,255,255,0.85)');
      gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr;
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
};

// ---------------------------------------------------------------- materials

export const mat = {
  std: (color, rough = 0.8, metal = 0) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal }),
  paint: (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.32, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.08 }),
  glass: () => new THREE.MeshPhysicalMaterial({ color: 0x0d1418, roughness: 0.05, metalness: 0.4, clearcoat: 1 }),
  emissive: (color, intensity = 2) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity, roughness: 0.4 })
};

// ---------------------------------------------------------------- environment

export function addSky(scene, { top = '#2f74d0', horizon = '#d4e6f6', ground = '#9fb39a' } = {}) {
  const geo = new THREE.SphereGeometry(1800, 48, 24);
  const cTop = new THREE.Color(top), cHor = new THREE.Color(horizon), cGr = new THREE.Color(ground);
  const colors = [];
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) / 1800;
    const c = y > 0 ? cHor.clone().lerp(cTop, Math.pow(y, 0.55)) : cHor.clone().lerp(cGr, Math.min(1, -y * 6));
    colors.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const sky = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  sky.renderOrder = -10;
  scene.add(sky);

  // soft clouds
  const cloudTex = tex.cloud();
  for (let i = 0; i < 14; i++) {
    const m = new THREE.SpriteMaterial({ map: cloudTex, fog: false, depthWrite: false, opacity: 0.55 + Math.random() * 0.35 });
    const s = new THREE.Sprite(m);
    const a = Math.random() * Math.PI * 2, d = 900 + Math.random() * 500;
    s.position.set(Math.cos(a) * d, 180 + Math.random() * 260, Math.sin(a) * d);
    const w = 400 + Math.random() * 500;
    s.scale.set(w, w * 0.45, 1);
    s.renderOrder = -9;
    scene.add(s);
  }
  return sky;
}

// Snow-capped mountain ridge far away (Alatau-style backdrop)
export function addMountains(scene, { distance = 1100, arc = [-Math.PI * 0.85, -Math.PI * 0.15], height = 260, seed = 3 } = {}) {
  let r = seed;
  const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  const segs = 360;
  const pos = [], col = [], idx = [];
  const snow = new THREE.Color('#eef3f9'), rock = new THREE.Color('#7f93ad'), foot = new THREE.Color('#a9bccf');
  const peaks = [];
  for (let k = 0; k < 18; k++) peaks.push({ c: rnd(), w: 0.03 + rnd() * 0.07, h: 0.35 + rnd() * 0.65 });
  const jag = [];
  for (let i = 0; i <= segs; i++) jag.push(rnd());
  const snowLine = height * 0.52;
  for (let i = 0; i <= segs; i++) {
    const f = i / segs;
    const a = arc[0] + (arc[1] - arc[0]) * f;
    let h = 0.12;
    for (const pk of peaks) {
      const d = Math.abs(f - pk.c) / pk.w;
      h = Math.max(h, pk.h * Math.exp(-d * d * 2.2));
    }
    h += (jag[i] - 0.5) * 0.03 + Math.sin(f * 90) * 0.012;
    const H = h * height;
    const x = Math.cos(a) * distance, z = Math.sin(a) * distance;
    const mid = Math.min(H, snowLine * (0.92 + jag[i] * 0.16));
    pos.push(x, -10, z, x, mid, z, x, H, z);
    col.push(foot.r, foot.g, foot.b);
    col.push(rock.r, rock.g, rock.b);
    const top = H > mid + 1 ? snow : rock;
    col.push(top.r, top.g, top.b);
    if (i < segs) {
      const b = i * 3;
      idx.push(b, b + 3, b + 1, b + 1, b + 3, b + 4, b + 1, b + 4, b + 2, b + 2, b + 4, b + 5);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setIndex(idx);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false }));
  m.renderOrder = -8;
  scene.add(m);
  return m;
}

export function addLights(scene, renderer) {
  scene.add(new THREE.HemisphereLight(0xcfe3ff, 0x5d6b45, 0.9));
  const sun = new THREE.DirectionalLight(0xfff1dc, 2.6);
  sun.position.set(40, 70, 60);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const s = sun.shadow.camera;
  s.left = -70; s.right = 70; s.top = 70; s.bottom = -70; s.near = 1; s.far = 250;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  scene.add(sun);
  scene.add(sun.target);

  // reflections for car paint / glass
  const pm = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  addSky(envScene);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshBasicMaterial({ color: 0x6a6c68 }));
  g.rotation.x = -Math.PI / 2; g.position.y = -2;
  envScene.add(g);
  scene.environment = pm.fromScene(envScene, 0.02).texture;
  return sun;
}

export function addGround(scene) {
  const t = tex.grass();
  t.repeat.set(220, 220);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshStandardMaterial({ map: t, roughness: 1 }));
  g.rotation.x = -Math.PI / 2;
  g.receiveShadow = true;
  scene.add(g);
  return g;
}

// ---------------------------------------------------------------- road

// Horizontal strip x0..x1 × z0..z1 whose height follows h(z)
function strip(x0, x1, z0, z1, segs, h, material, yOff = 0, uvScale = null) {
  const geo = new THREE.PlaneGeometry(x1 - x0, Math.abs(z1 - z0), 1, segs);
  geo.rotateX(-Math.PI / 2);
  geo.translate((x0 + x1) / 2, 0, (z0 + z1) / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, h(p.getZ(i)) + yOff);
  if (uvScale) {
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / uvScale[0], p.getZ(i) / uvScale[1]);
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, material);
  m.receiveShadow = true;
  return m;
}

/**
 * Straight two-lane road along Z.
 * opts.height(z): road surface height; opts.centerSolid: [zFrom, zTo] solid centre line, dashed elsewhere;
 * opts.gaps: [[z0,z1]] ranges without markings (e.g. crossing deck); opts.stopLines: [{z, side:'right'|'left'}]
 */
export function addRoad(scene, { zFrom = 220, zTo = -600, laneW = 3.6, height = () => 0, centerSolid = null, gaps = [], stopLines = [] } = {}) {
  const group = new THREE.Group();
  const half = laneW;
  const len = Math.abs(zFrom - zTo);
  const segs = Math.ceil(len / 1.5);
  const asphalt = tex.asphalt();
  const road = strip(-half - 0.3, half + 0.3, zFrom, zTo, segs, height, new THREE.MeshStandardMaterial({ map: asphalt, roughness: 0.92 }), 0.02, [6, 6]);
  group.add(road);
  const gravelT = tex.gravel();
  const gm = new THREE.MeshStandardMaterial({ map: gravelT, roughness: 1 });
  group.add(strip(half + 0.3, half + 2.0, zFrom, zTo, segs, height, gm, 0.012, [2, 2]));
  group.add(strip(-half - 2.0, -half - 0.3, zFrom, zTo, segs, height, gm, 0.012, [2, 2]));

  const white = new THREE.MeshStandardMaterial({ color: 0xf2f2ee, roughness: 0.6 });
  const inGap = (z) => gaps.some(([a, b]) => z <= Math.max(a, b) && z >= Math.min(a, b));
  const line = (x, w, z0, z1) => {
    if (inGap((z0 + z1) / 2)) return;
    group.add(strip(x - w / 2, x + w / 2, z0, z1, Math.max(1, Math.ceil(Math.abs(z0 - z1) / 1.5)), height, white, 0.03));
  };
  // edge lines (1.2) — continuous, interrupted at gaps
  const runs = (z0, z1, fn) => {
    const pts = [z0, ...gaps.flat().sort((a, b) => b - a), z1].filter(z => z <= z0 && z >= z1);
    for (let i = 0; i < pts.length - 1; i++) fn(pts[i], pts[i + 1]);
  };
  runs(zFrom, zTo, (a, b) => { line(half - 0.1, 0.15, a, b); line(-half + 0.1, 0.15, a, b); });
  // centre line: solid (1.1) inside centerSolid, dashed (1.5: 3 m dash / 9 m gap) elsewhere
  for (let z = zFrom; z > zTo; z -= 12) {
    const solid = centerSolid && z <= centerSolid[0] && z - 12 >= centerSolid[1];
    if (solid) line(0, 0.15, z, z - 12);
    else if (!(centerSolid && z - 3 < centerSolid[0] && z > centerSolid[1])) line(0, 0.15, z, z - 3);
  }
  if (centerSolid) runs(centerSolid[0], centerSolid[1], (a, b) => line(0, 0.15, a, b));
  for (const s of stopLines) {
    const x0 = s.side === 'left' ? -half + 0.1 : 0.1, x1 = s.side === 'left' ? -0.1 : half - 0.1;
    group.add(strip(x0, x1, s.z + 0.2, s.z - 0.2, 1, height, white, 0.032));
  }
  scene.add(group);
  return group;
}

// ---------------------------------------------------------------- railway

export function addRailway(scene, { z = 0, from = -500, to = 500, roadHalf = 4.2, deckH = 0.12 } = {}) {
  const group = new THREE.Group();
  const gauge = 1.52; // 1520 mm, as in Kazakhstan
  // ballast embankment
  const ballast = new THREE.Mesh(new THREE.BoxGeometry(to - from, 0.1, 4.2), new THREE.MeshStandardMaterial({ map: (() => { const t = tex.ballast(); t.repeat.set((to - from) / 3, 1.4); return t; })(), roughness: 1 }));
  ballast.position.set((from + to) / 2, 0.05, z);
  ballast.receiveShadow = true;
  group.add(ballast);
  // sleepers
  const count = Math.floor((to - from) / 0.55);
  const sleeper = new THREE.InstancedMesh(new THREE.BoxGeometry(0.25, 0.08, 2.7), mat.std(0x6d6a66, 0.95), count);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < count; i++) {
    m4.makeTranslation(from + i * 0.55, 0.12, z);
    sleeper.setMatrixAt(i, m4);
  }
  sleeper.receiveShadow = true;
  group.add(sleeper);
  // rails
  const railMat = new THREE.MeshStandardMaterial({ color: 0x9a9da3, metalness: 0.85, roughness: 0.35 });
  for (const dz of [-gauge / 2, gauge / 2]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(to - from, 0.08, 0.07), railMat);
    rail.position.set((from + to) / 2, 0.2, z + dz);
    rail.castShadow = true;
    group.add(rail);
  }
  // crossing deck (concrete panels) over the road
  const ct = tex.concrete();
  ct.repeat.set(2, 1);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(roadHalf * 2 + 1, 0.06, 4.6), new THREE.MeshStandardMaterial({ map: ct, roughness: 0.9 }));
  deck.position.set(0, deckH + 0.07, z);
  deck.receiveShadow = true;
  group.add(deck);
  for (const dz of [-gauge / 2, gauge / 2]) {         // rails visible through the deck
    const r = new THREE.Mesh(new THREE.BoxGeometry(roadHalf * 2 + 1, 0.02, 0.09), railMat);
    r.position.set(0, deckH + 0.105, z + dz);
    group.add(r);
  }
  // telegraph poles along the line
  const poleMat = mat.std(0x5b4a3a, 0.9);
  for (let x = from + 20; x < to; x += 45) {
    if (Math.abs(x) < 12) continue;
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 8, 6), poleMat);
    p.position.set(x, 4, z - 6);
    p.castShadow = true;
    group.add(p);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.4), poleMat);
    bar.position.set(x, 7.6, z - 6);
    group.add(bar);
  }
  scene.add(group);
  return group;
}

// Road height profile: raised deck at the crossing with ramps on both sides
export function crossingProfile(zc = 0, deckHalf = 2.3, ramp = 7, h = 0.12) {
  return (z) => {
    const d = Math.abs(z - zc);
    if (d <= deckHalf) return h;
    if (d >= deckHalf + ramp) return 0;
    const t = 1 - (d - deckHalf) / ramp;
    return h * t * t * (3 - 2 * t);
  };
}

/** Barrier (шлагбаум). Returns { group, setOpen(0..1) }. dir = +1 arm points to -X when closed, -1 to +X. */
export function makeBarrier({ length = 6.2, dir = 1 } = {}) {
  const group = new THREE.Group();
  const cab = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.0, 0.5), mat.std(0xd9d9d6, 0.6));
  cab.position.y = 0.5;
  cab.castShadow = true;
  group.add(cab);
  const cw = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.35, 0.3), mat.std(0x2a2a2a, 0.7)); // counterweight
  const pivot = new THREE.Group();
  pivot.position.set(0, 1.0, 0.32);
  group.add(pivot);
  const stripes = tex.stripes(10);
  const armGeo = new THREE.BoxGeometry(length, 0.12, 0.08);
  // map stripe texture along length on all faces
  const arm = new THREE.Mesh(armGeo, new THREE.MeshStandardMaterial({ map: stripes, roughness: 0.5 }));
  arm.position.x = -dir * (length / 2 + 0.1);
  arm.castShadow = true;
  pivot.add(arm);
  cw.position.x = dir * 0.45;
  pivot.add(cw);
  // little red lamps on the arm
  for (const f of [0.35, 0.7, 0.98]) {
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), mat.emissive(0xff2a1a, 1.5));
    l.position.set(-dir * (length * f), 0.09, 0);
    pivot.add(l);
  }
  const setOpen = (o) => { pivot.rotation.z = -dir * o * THREE.MathUtils.degToRad(70); };
  setOpen(1);
  return { group, setOpen };
}

/** Level-crossing traffic light: two red lamps flashing alternately + lunar-white lamp. */
export function makeCrossingSignal({ poleH = 3.4 } = {}) {
  const group = new THREE.Group();
  const pt = tex.poleStripes(12);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, poleH, 12), new THREE.MeshStandardMaterial({ map: pt, roughness: 0.6 }));
  pole.position.y = poleH / 2;
  pole.castShadow = true;
  group.add(pole);
  const head = new THREE.Group();
  head.position.y = poleH - 0.25;
  group.add(head);
  const plate = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.55, 0.06), mat.std(0x111111, 0.7));
  plate.position.z = 0.08;
  plate.castShadow = true;
  head.add(plate);
  // white rim around the plate (as on real signals)
  const rim = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.63, 0.04), mat.std(0xeeeeee, 0.6));
  rim.position.z = 0.05;
  head.add(rim);
  const lamps = [];
  const glowTex = tex.glow('rgba(255,40,20,0.9)');
  const makeLamp = (x, y, color, glow) => {
    const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.14, 20, 1, true, 0, Math.PI), mat.std(0x0c0c0c, 0.6));
    housing.rotation.x = Math.PI / 2;
    housing.rotation.y = Math.PI / 2;
    housing.position.set(x, y + 0.02, 0.18);
    head.add(housing);
    const lensMat = new THREE.MeshStandardMaterial({ color: 0x220505, emissive: color, emissiveIntensity: 0, roughness: 0.2 });
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.14, 24), lensMat);
    lens.position.set(x, y, 0.12);
    head.add(lens);
    let sprite = null;
    if (glow) {
      sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
      sprite.scale.set(1.3, 1.3, 1);
      sprite.position.set(x, y, 0.2);
      head.add(sprite);
    }
    const lamp = { set: (on) => { lensMat.emissiveIntensity = on ? 6 : 0; lensMat.color.set(on ? color : 0x220505); if (sprite) sprite.material.opacity = on ? 0.95 : 0; } };
    lamps.push(lamp);
    return lamp;
  };
  const left = makeLamp(-0.35, 0, 0xff2a14, true);
  const right = makeLamp(0.35, 0, 0xff2a14, true);
  const white = makeLamp(0, -0.42, 0xdfe8ff, false);
  // small plate for the white lamp
  const wp = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.4, 0.06), mat.std(0x111111, 0.7));
  wp.position.set(0, -0.42, 0.08);
  head.add(wp);
  white.set(false);
  return {
    group,
    // t in seconds; on = flashing red
    update(t, on = true) {
      if (!on) { left.set(false); right.set(false); return; }
      const phase = Math.floor(t / 0.55) % 2;
      left.set(phase === 0);
      right.set(phase === 1);
    }
  };
}

// ---------------------------------------------------------------- vehicles

function extrudeProfile(points, width, material) {
  const s = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
  const geo = new THREE.ExtrudeGeometry(s, { depth: width, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 3, curveSegments: 6 });
  geo.translate(0, 0, -width / 2);
  geo.rotateY(Math.PI / 2); // shape +x (front) -> -z
  const m = new THREE.Mesh(geo, material);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/** Simple sedan. Front faces -Z. */
export function makeCar(color = 0xc0392b, { lights = false } = {}) {
  const m = modelCar(color, "sedan");
  if (lights) m.g.traverse(o => { if (o.isMesh && o.material && o.material.emissive && o.material.emissive.getHex() === 0xfff6dd) o.material.emissiveIntensity = 3; });
  m.g.userData.spin = (d) => { for (const { o, r } of m.wheels) o.rotation.x = -d / r; };
  return m.g;
}

/** Old box-profile sedan (kept for reference). */
export function makeCarLegacy(color = 0xc0392b, { lights = false } = {}) {
  const g = new THREE.Group();
  const paint = mat.paint(color);
  g.add(extrudeProfile([[-2.25, 0.32], [2.2, 0.32], [2.3, 0.55], [2.2, 0.8], [0.95, 0.92], [-1.6, 0.95], [-2.2, 0.85], [-2.3, 0.55]], 1.7, paint));
  g.add(extrudeProfile([[0.85, 0.92], [0.05, 1.38], [-1.1, 1.4], [-1.75, 0.95]], 1.48, mat.glass()));
  const roof = extrudeProfile([[0.08, 1.38], [-1.08, 1.4], [-1.05, 1.44], [0.05, 1.42]], 1.5, paint);
  g.add(roof);
  const tyre = mat.std(0x151515, 0.9), rim = mat.std(0xb8bcc2, 0.3, 0.8);
  for (const [x, z] of [[-0.82, -1.4], [0.82, -1.4], [-0.82, 1.35], [0.82, 1.35]]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.22, 20), tyre);
    w.rotation.z = Math.PI / 2;
    w.position.set(x, 0.33, z);
    w.castShadow = true;
    g.add(w);
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.23, 14), rim);
    r.rotation.z = Math.PI / 2;
    r.position.set(x, 0.33, z);
    g.add(r);
  }
  const head = mat.emissive(0xfff6dd, lights ? 3 : 0.4), tail = mat.emissive(0xd0100a, lights ? 2.5 : 0.6);
  for (const x of [-0.6, 0.6]) {
    const h = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.05), head);
    h.position.set(x, 0.66, -2.33);
    g.add(h);
    const t = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.05), tail);
    t.position.set(x, 0.72, 2.33);
    g.add(t);
  }
  return g;
}

/** Train along +X: locomotive + wagons. Group origin = front of the locomotive, cars trail to -X. */
export function makeTrain({ wagons = 5 } = {}) {
  const g = new THREE.Group();
  const add = (geo, m, x, y, z = 0) => {
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    g.add(mesh);
    return mesh;
  };
  const dark = mat.std(0x22252a, 0.8), grey = mat.std(0x8d939b, 0.6, 0.3);
  const bogie = (x) => {
    add(new THREE.BoxGeometry(3.2, 0.8, 2.5), dark, x, 0.72);
    for (const dx of [-0.9, 0.9]) for (const z of [-0.76, 0.76]) {
      const w = add(new THREE.CylinderGeometry(0.48, 0.48, 0.14, 16), grey, x + dx, 0.66, z);
      w.rotation.x = Math.PI / 2;
    }
  };
  // locomotive (blue with yellow stripe)
  const L = 19;
  add(new THREE.BoxGeometry(L, 0.45, 3.0), dark, -L / 2, 1.3);
  add(new THREE.BoxGeometry(L - 1.2, 3.1, 3.1), mat.paint(0x1d5fae), -L / 2 - 0.6, 3.05);
  add(new THREE.BoxGeometry(1.4, 2.4, 3.1), mat.paint(0x1d5fae), -0.75, 2.7);   // nose
  add(new THREE.BoxGeometry(L - 0.1, 0.32, 3.14), mat.std(0xf2c230, 0.5), -L / 2, 2.0);
  add(new THREE.BoxGeometry(L - 1.5, 0.35, 2.7), grey, -L / 2 - 0.6, 4.75);     // roof
  const glass = mat.glass();
  add(new THREE.BoxGeometry(0.08, 0.9, 2.6), glass, -1.43, 3.75);               // front windows
  add(new THREE.BoxGeometry(1.0, 0.8, 3.14), glass, -2.0, 3.8);                 // side cab windows
  for (const z of [-0.95, 0.95]) add(new THREE.CircleGeometry(0.16, 16), mat.emissive(0xfff3cc, 4), 0.01, 1.85, z).rotation.y = Math.PI / 2;
  add(new THREE.CircleGeometry(0.2, 16), mat.emissive(0xfff3cc, 5), -1.42, 4.35).rotation.y = Math.PI / 2;
  bogie(-4); bogie(-L + 4);
  // freight wagons
  const colors = [0x7a3b22, 0x4d6b3a, 0x7a3b22, 0x5a5f66, 0x7a3b22, 0x4d6b3a];
  let x = -L - 1;
  for (let i = 0; i < wagons; i++) {
    const W = 14;
    add(new THREE.BoxGeometry(W, 0.4, 2.9), dark, x - W / 2, 1.3);
    add(new THREE.BoxGeometry(W - 0.2, 3.0, 3.1), mat.std(colors[i % colors.length], 0.75), x - W / 2, 3.0);
    add(new THREE.BoxGeometry(W - 0.4, 0.25, 2.8), mat.std(0x6b6f75, 0.7), x - W / 2, 4.6);
    for (let k = 1; k < 5; k++) add(new THREE.BoxGeometry(0.12, 3.0, 3.16), mat.std(0x2b2b2b, 0.8), x - k * W / 5, 3.0);
    bogie(x - 2.5); bogie(x - W + 2.5);
    x -= W + 1;
  }
  g.userData.length = -x;
  return g;
}

// ---------------------------------------------------------------- vegetation

export function addTrees(scene, { count = 700, keepOut = () => false, area = [-160, 160, -420, 160], seed = 7 } = {}) {
  let r = seed;
  const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const canopyGeo = new THREE.SphereGeometry(1, 14, 10);
  const p = canopyGeo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 1 + 0.16 * Math.sin(5 * x + 1) * Math.sin(4 * y + 2) * Math.sin(6 * z) + 0.06 * Math.sin(13 * x + 9 * z);
    p.setXYZ(i, x * k, y * k, z * k);
  }
  canopyGeo.computeVertexNormals();
  const coneGeo = new THREE.ConeGeometry(1, 2.6, 8);
  const trunkGeo = new THREE.CylinderGeometry(0.12, 0.18, 1, 6);
  const canopy = new THREE.InstancedMesh(canopyGeo, new THREE.MeshStandardMaterial({ roughness: 0.95 }), count);
  const cones = new THREE.InstancedMesh(coneGeo, new THREE.MeshStandardMaterial({ roughness: 0.95, flatShading: true }), count);
  const trunks = new THREE.InstancedMesh(trunkGeo, mat.std(0x5a4632, 1), count);
  const greens = ['#3f6b2a', '#4d7c32', '#5a8a3a', '#355f26', '#6b9440', '#2f5524'].map(c => new THREE.Color(c));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3();
  let n = 0, nc = 0;
  for (let tries = 0; n + nc < count && tries < count * 20; tries++) {
    const x = area[0] + rnd() * (area[1] - area[0]);
    const z = area[2] + rnd() * (area[3] - area[2]);
    if (keepOut(x, z)) continue;
    const h = 4 + rnd() * 5;
    const conifer = rnd() < 0.25;
    q.setFromAxisAngle(v.set(0, 1, 0), rnd() * 6.28);
    m4.compose(v.set(x, h * 0.25, z), q, s.set(1, h * 0.5, 1));
    trunks.setMatrixAt(n + nc, m4);
    if (conifer) {
      const w = 1.2 + rnd() * 0.8;
      m4.compose(v.set(x, h * 0.55, z), q, s.set(w, h / 2.6, w));
      cones.setMatrixAt(nc, m4);
      cones.setColorAt(nc, greens[3].clone().multiplyScalar(0.8 + rnd() * 0.3));
      nc++;
    } else {
      const w = 1.8 + rnd() * 1.8;
      m4.compose(v.set(x, h * 0.62, z), q, s.set(w, w * (0.9 + rnd() * 0.4), w));
      canopy.setMatrixAt(n, m4);
      canopy.setColorAt(n, greens[Math.floor(rnd() * greens.length)]);
      n++;
    }
  }
  canopy.count = n; cones.count = nc; trunks.count = n + nc;
  for (const m of [canopy, cones, trunks]) { m.castShadow = true; m.receiveShadow = true; scene.add(m); }
}

// ---------------------------------------------------------------- driver rig

/**
 * Driver's view: camera + hood + dashboard with speedometer + rear-view mirror.
 * Everything in the cab lives on layer 1 so the mirror camera does not see it.
 */
export function makeDriverRig(scene, { hoodColor = 0xf3f4f6, eye: eye0 = 1.25, fov = 52 } = {}) {
  let eye = eye0;
  const rig = new THREE.Group();     // positioned on the road (driver seat)
  scene.add(rig);
  const camera = new THREE.PerspectiveCamera(fov, 16 / 9, 0.05, 3000);
  camera.position.y = eye;
  camera.rotation.x = THREE.MathUtils.degToRad(-3);
  camera.layers.enable(1);
  rig.add(camera);

  const cab = new THREE.Group();
  camera.add(cab);
  const toCab = (o) => { o.traverse(c => c.layers.set(1)); cab.add(o); return o; };

  // hood: crowned bonnet surface (coords relative to the camera; d = distance ahead, u = across)
  const hoodGeo = new THREE.PlaneGeometry(1, 1, 48, 32);
  {
    const p = hoodGeo.attributes.position;
    const cx = 0.38, halfW = 1.35, d0 = 0.85, d1 = 3.15;
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) * 2;            // -1..1 across
      const f = p.getY(i) + 0.5;          // 0 (near) .. 1 (front)
      const d = d0 + (d1 - d0) * f;
      let y = -0.33 - 0.045 * (d - 0.9) - 0.012 * (d - 0.9) ** 2;
      y -= 0.26 * u ** 4;                 // fenders fall away at the sides
      const lip = Math.max(0, (d - 2.95) / 0.2);
      y -= 0.12 * lip * lip;              // rounded front edge
      p.setXYZ(i, cx + u * halfW * (1 - 0.08 * f), y, -d);
    }
    hoodGeo.computeVertexNormals();
  }
  const hood = new THREE.Mesh(hoodGeo, new THREE.MeshPhysicalMaterial({ color: hoodColor, roughness: 0.28, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.15, envMapIntensity: 0.55 }));
  toCab(hood);

  // dashboard (dark, soft top)
  const dashShape = new THREE.Shape();
  dashShape.moveTo(0.4, -0.262);
  dashShape.quadraticCurveTo(0.62, -0.252, 0.86, -0.33);
  dashShape.lineTo(0.86, -0.6);
  dashShape.lineTo(0.4, -0.6);
  dashShape.closePath();
  const dashGeo = new THREE.ExtrudeGeometry(dashShape, { depth: 3, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3 });
  dashGeo.translate(0, 0, -1.5);
  dashGeo.rotateY(Math.PI / 2);
  const dash = new THREE.Mesh(dashGeo, new THREE.MeshStandardMaterial({ color: 0x1d1f23, roughness: 0.85 }));
  toCab(dash);

  // instrument cluster (canvas texture) — digital speed like modern cars
  const cc = document.createElement('canvas');
  cc.width = 1024; cc.height = 256;
  const cg = cc.getContext('2d');
  const clusterTex = new THREE.CanvasTexture(cc);
  clusterTex.colorSpace = THREE.SRGBColorSpace;
  const cluster = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.075), new THREE.MeshBasicMaterial({ map: clusterTex, transparent: true, toneMapped: false }));
  cluster.position.set(0, -0.2, -0.53);
  cluster.rotation.x = THREE.MathUtils.degToRad(12);
  toCab(cluster);
  let lastSpeed = -1;
  const drawCluster = (kmh, unit) => {
    const s = Math.round(kmh);
    if (s === lastSpeed) return;
    lastSpeed = s;
    cg.clearRect(0, 0, 1024, 256);
    const grd = cg.createLinearGradient(0, 0, 0, 256);
    grd.addColorStop(0, 'rgba(10,14,22,0.95)');
    grd.addColorStop(1, 'rgba(4,6,10,0.95)');
    cg.fillStyle = grd;
    cg.beginPath(); cg.roundRect(8, 8, 1008, 240, 60); cg.fill();
    cg.strokeStyle = 'rgba(120,170,255,0.35)'; cg.lineWidth = 4; cg.stroke();
    // arc gauge
    const cx = 512, cy = 300, R = 230;
    cg.lineCap = 'round';
    cg.lineWidth = 16; cg.strokeStyle = 'rgba(255,255,255,0.12)';
    cg.beginPath(); cg.arc(cx, cy, R, Math.PI * 1.15, Math.PI * 1.85); cg.stroke();
    const f = Math.min(1, s / 140);
    const ag = cg.createLinearGradient(cx - R, 0, cx + R, 0);
    ag.addColorStop(0, '#3fa9ff'); ag.addColorStop(1, '#8a5cff');
    cg.strokeStyle = ag;
    cg.beginPath(); cg.arc(cx, cy, R, Math.PI * 1.15, Math.PI * (1.15 + 0.7 * f)); cg.stroke();
    cg.fillStyle = '#ffffff';
    cg.font = '700 132px Montserrat, Inter, sans-serif';
    cg.textAlign = 'center'; cg.textBaseline = 'alphabetic';
    cg.fillText(String(s), cx, 205);
    cg.font = '600 30px Inter, sans-serif';
    cg.fillStyle = 'rgba(255,255,255,0.6)';
    cg.fillText(unit, cx + 150, 205);
    cg.textAlign = 'left';
    cg.fillText('D', 70, 205);
    cg.textAlign = 'right';
    cg.fillText('12:00', 954, 205);
    clusterTex.needsUpdate = true;
  };

  // rear-view mirror with live rear camera
  const mirrorW = 0.27, mirrorH = 0.075;
  const rt = new THREE.WebGLRenderTarget(640, Math.round(640 * mirrorH / mirrorW), { samples: 4 });
  const rearCam = new THREE.PerspectiveCamera(24, mirrorW / mirrorH, 0.5, 3000);
  rearCam.position.set(0.35, eye + 0.05, 0.3);
  rearCam.rotation.y = Math.PI;
  rig.add(rearCam);
  const rounded = (w, h, r) => {
    const s = new THREE.Shape();
    s.moveTo(-w / 2 + r, -h / 2);
    s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    return s;
  };
  const glassGeo = new THREE.ShapeGeometry(rounded(mirrorW, mirrorH, 0.02), 8);
  const uv = glassGeo.attributes.uv, gp = glassGeo.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.5 - gp.getX(i) / mirrorW, 0.5 + gp.getY(i) / mirrorH); // mirrored
  const glass = new THREE.Mesh(glassGeo, new THREE.MeshBasicMaterial({ map: rt.texture }));
  const frame = new THREE.Mesh(new THREE.ShapeGeometry(rounded(mirrorW + 0.014, mirrorH + 0.014, 0.026), 8), new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.5 }));
  frame.position.z = -0.001;
  const mirror = new THREE.Group();
  mirror.add(frame, glass);
  const stem = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.06, 0.02), new THREE.MeshStandardMaterial({ color: 0x15171a }));
  stem.position.set(0, mirrorH / 2 + 0.03, -0.01);
  mirror.add(stem);
  mirror.position.set(0.02, 0.19, -0.5);
  toCab(mirror);

  // ---- tram driver's cab (hidden until setCab('tram')): wide windscreen, light-grey pillars, console
  const carParts = [hood, dash, mirror];
  const tramCab = new THREE.Group();
  {
    const shell = new THREE.MeshStandardMaterial({ color: 0xd9dcdf, roughness: 0.55 });
    const darkM = new THREE.MeshStandardMaterial({ color: 0x24272b, roughness: 0.7 });
    const box = (w, h, d, m, x, y, z, rx = 0, rz = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.rotation.set(rx, 0, rz); tramCab.add(o); return o; };
    box(0.22, 2.4, 0.18, shell, -1.12, 0.1, -1.15, 0, -0.14);          // A-pillars
    box(0.22, 2.4, 0.18, shell, 1.12, 0.1, -1.15, 0, 0.14);
    box(2.6, 0.22, 0.4, shell, 0, 0.98, -1.15);                          // roof header
    box(2.8, 0.5, 1.0, shell, 0, -0.86, -0.9, -0.2);                   // console body
    const cc2 = document.createElement('canvas'); cc2.width = 1024; cc2.height = 300;
    const k = cc2.getContext('2d');
    k.fillStyle = '#2a2d31'; k.beginPath(); k.roundRect(0, 0, 1024, 300, 40); k.fill();
    k.fillStyle = '#16181b'; k.beginPath(); k.roundRect(330, 40, 330, 210, 14); k.fill();          // centre screen
    k.fillStyle = '#1e3a5c'; k.fillRect(350, 60, 290, 170);
    k.fillStyle = '#5ad16b'; for (let i = 0; i < 6; i++) k.fillRect(370 + i * 44, 200 - i * 16, 26, 20 + i * 16);
    k.fillStyle = '#16181b'; k.beginPath(); k.roundRect(720, 50, 240, 190, 14); k.fill();          // right screen
    for (const [x, y, c] of [[290, 70, '#e02020'], [700, 80, '#e02020'], [700, 140, '#e02020'], [700, 200, '#e02020'], [700, 250, '#3a3d40'], [300, 150, '#3a3d40']]) { k.fillStyle = c; k.beginPath(); k.arc(x, y, 14, 0, Math.PI * 2); k.fill(); }
    const ct = new THREE.CanvasTexture(cc2); ct.colorSpace = THREE.SRGBColorSpace;
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.32), new THREE.MeshBasicMaterial({ map: ct, toneMapped: false }));
    panel.position.set(0, -0.6, -0.95); panel.rotation.x = -0.9; tramCab.add(panel);
    box(1.9, 0.06, 0.12, shell, 0, -0.74, -0.6);                        // handrail edge
    const wiper = box(0.012, 0.55, 0.01, darkM, -0.62, -0.32, -1.16, 0, 0.55);
    wiper.material = darkM;
  }
  tramCab.traverse(c => c.layers.set(1));
  tramCab.visible = false;
  cab.add(tramCab);

  let bobT = 0, basePitch = -3;
  return {
    rig, camera, rearCam,
    setCab(kind) {
      const tram = kind === 'tram';
      carParts.forEach(p => { p.visible = !tram; });
      tramCab.visible = tram;
      eye = tram ? 2.55 : eye0;
      camera.position.y = eye;
      basePitch = tram ? -8 : -3; camera.rotation.x = THREE.MathUtils.degToRad(basePitch);
      camera.fov = tram ? 62 : fov; camera.updateProjectionMatrix();
      cluster.position.set(tram ? 0.02 : 0, tram ? -0.55 : -0.2, tram ? -0.86 : -0.53);
      cluster.rotation.x = THREE.MathUtils.degToRad(tram ? -50 : 12);
    },
    setSpeed(kmh, unit = 'км/сағ') { drawCluster(kmh, unit); },
    setPitch(extraDeg) { camera.rotation.x = THREE.MathUtils.degToRad(basePitch + extraDeg); },
    bob(dt, kmh) {
      bobT += dt * (0.6 + kmh / 40);
      camera.position.y = eye + Math.sin(bobT * 6.1) * 0.004 * Math.min(1, kmh / 20) + Math.sin(bobT * 2.3) * 0.003;
    },
    renderMirror(renderer, scene) {
      glass.visible = false;
      renderer.setRenderTarget(rt);
      renderer.render(scene, rearCam);
      renderer.setRenderTarget(null);
      glass.visible = true;
    },
    resize(aspect) { camera.aspect = aspect; camera.updateProjectionMatrix(); }
  };
}

// ---------------------------------------------------------------- runner

/**
 * Mounts a scene into a container and plays it in a loop.
 * build(ctx) -> { duration, update(t, dt) } where ctx = { THREE, scene, renderer, driver, kit }
 */
export function mountScene(container, build, { unit = 'км/сағ' } = {}) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'display:block;width:100%;height:100%';
  container.appendChild(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xcfe0ee, 120, 900);
  const sun = addLights(scene, renderer);
  const driver = makeDriverRig(scene);
  const ctx = { THREE, scene, renderer, driver, sun, unit };
  const sc = build(ctx);
  if (new URLSearchParams(location.search).has('debug')) window.__pdd = { ...ctx, sc, cam: () => sc.camera || driver.camera };

  const fade = document.createElement('div');
  fade.style.cssText = 'position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;transition:none';
  container.appendChild(fade);

  // a scene may render through its own camera (third-person views) instead of the driver's eyes
  const viewCam = () => sc.camera || driver.camera;
  const resize = () => {
    const w = container.clientWidth, h = container.clientHeight;
    renderer.setSize(w, h, false);
    driver.resize(w / h);
    if (sc.camera) { sc.camera.aspect = w / h; sc.camera.updateProjectionMatrix(); }
  };
  new ResizeObserver(resize).observe(container);
  resize();

  // video-like controls: progress bar along the bottom + replay button in the corner
  const bar = document.createElement('div');
  bar.style.cssText = 'position:absolute;left:0;right:0;bottom:0;height:4px;background:rgba(255,255,255,.25);pointer-events:none';
  const barFill = document.createElement('div');
  barFill.style.cssText = 'height:100%;width:0;background:#3b82f6';
  bar.appendChild(barFill);
  const replayBtn = document.createElement('button');
  replayBtn.type = 'button';
  replayBtn.setAttribute('aria-label', 'Replay');
  replayBtn.innerHTML = '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3 3.5v4.6h4.6"/></svg>';
  replayBtn.style.cssText = 'position:absolute;right:12px;bottom:14px;width:46px;height:46px;border:0;border-radius:50%;background:rgba(0,0,0,.28);display:grid;place-items:center;cursor:pointer;filter:drop-shadow(0 1px 3px rgba(0,0,0,.5));transition:transform .15s,background .15s';
  replayBtn.onmouseenter = () => { replayBtn.style.background = 'rgba(0,0,0,.45)'; };
  replayBtn.onmouseleave = () => { replayBtn.style.background = 'rgba(0,0,0,.28)'; };
  container.append(bar, replayBtn);

  // 'intro' = question clip, 'answer' = answer clip. Each plays ONCE and stops on its last frame;
  // the viewer replays it with the button. Signal lamps keep running on the held frame.
  let start = performance.now(), last = start, running = true, raf = 0, phase = 'intro', paused = 0;
  const clipLength = () => (phase === 'intro' ? sc.duration : (sc.answerDuration || 10));
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    if (!running) { paused += now - last; last = now; return; }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const el = (now - start - paused) / 1000;
    const len = clipLength();
    const ended = el >= len;
    const t = Math.min(el, len);
    sc.update(t, ended ? 0 : dt, phase, el);
    barFill.style.width = (t / len * 100).toFixed(2) + '%';
    // shadows follow the viewer (driver or the scene's own camera target)
    const rp = sc.camera ? (sc.focus || sc.camera.position) : driver.rig.position;
    sun.position.set(rp.x + 40, 70, rp.z + 60);
    sun.target.position.set(rp.x, 0, rp.z - 20);
    fade.style.opacity = el < 0.25 ? String(1 - el / 0.25) : '0';   // each clip fades in
    if (!sc.camera) driver.renderMirror(renderer, scene);
    renderer.render(scene, viewCam());
  };
  raf = requestAnimationFrame(frame);

  // pause when off-screen to save battery
  const io = new IntersectionObserver(([e]) => { running = e.isIntersecting; });
  io.observe(container);

  const api = {
    // question clip from the start
    restart() { phase = 'intro'; start = performance.now(); paused = 0; sc.reset && sc.reset(); },
    // answer clip (the same for any chosen option)
    playAnswer() { sc.startAnswer && sc.startAnswer(); phase = 'answer'; start = performance.now(); paused = 0; },
    // replay whatever clip is current
    replay() { phase === 'answer' ? api.playAnswer() : api.restart(); },
    dispose() { cancelAnimationFrame(raf); io.disconnect(); renderer.dispose(); canvas.remove(); fade.remove(); bar.remove(); replayBtn.remove(); }
  };
  replayBtn.onclick = () => api.replay();
  return api;
}
