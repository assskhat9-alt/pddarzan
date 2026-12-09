// Template: keyframe-driven scene. Every mover (us and the others) follows a path; its position along
// the path is given by keyframes [time, distance] for the question clip and for the answer clip.
// Interpolation is monotone cubic, so speeds are smooth and the speedometer reads the real speed.
//
// cfg = {
//   world: { type: 'junction', ...addJunction opts } | { type: 'rural', bridge: [zNear, zFar], width } | { type: 'multilane', lanes: [...] },
//   duration, answerDuration,
//   signs: [{ code, arg, plates, x, z, rotY, size }], gantries: [{ z, x0, x1, items }],
//   lights: [{ x, z, rotY, intro, answer }], laneSignals: [{ x, z, h, intro, answer }],
//   me: { path, intro, answer, blink: { intro, answer }, eye: true },
//   actors: [{ kind, color, path, intro, answer, blink: { intro, answer }, hand: { intro, answer }, brakeWhenSlow }],
//   view: undefined (driver's eyes) | { offset: [x, y, z], follow: 'me' | index, look: [x, y, z] }
//   peds: [{ x, z, rotY, walk: [dx, dz] per second }]
// }
import * as THREE from 'three';
import { addSky, addMountains, addGround, addRoad, addTrees, addRailway, makeCrossingSignal, makeBarrier, makeTrain } from './kit.js';
import { makeVerdict, makeLabel } from './kit-props.js';
import { makePedestrian, addSidewalk, addBuildings } from './kit-city.js';
import { addJunction, makeTrafficLight, makePath } from './kit-junction.js';
import { makeSign, makeGantry, makeLaneSignal } from './kit-signs.js';
import { makeVehicle } from './kit-vehicles.js';
import { mat, tex } from './kit.js';

/** White rounded badge with a bold black label (A, B, I, II…), always drawn on top. */
function makeBadge(text) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 192;
  const g = c.getContext('2d');
  const w = Math.min(240, 120 + text.length * 34);
  g.fillStyle = '#111'; g.beginPath(); g.roundRect((256 - w) / 2, 26, w, 140, 36); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.roundRect((256 - w) / 2 + 9, 35, w - 18, 122, 28); g.fill();
  g.fillStyle = '#111'; g.font = '900 104px Georgia, "Times New Roman", serif';
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 128, 100);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  // constant size on screen, like the letters in the exam pictures
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true, sizeAttenuation: false }));
  s.renderOrder = 22;
  s.scale.set(0.15, 0.1125, 1);
  return s;
}

/** Monotone cubic interpolation through keyframes [[t, d], ...]; returns { d(t), v(t) }. */
export function track(keys) {
  const k = keys.slice().sort((a, b) => a[0] - b[0]);
  const n = k.length;
  if (n === 1) return { d: () => k[0][1], v: () => 0 };
  const dx = [], m = [], s = [];
  for (let i = 0; i < n - 1; i++) { dx[i] = k[i + 1][0] - k[i][0]; s[i] = (k[i + 1][1] - k[i][1]) / dx[i]; }
  m[0] = s[0]; m[n - 1] = s[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = s[i - 1] * s[i] <= 0 ? 0 : (s[i - 1] + s[i]) / 2;
  for (let i = 0; i < n - 1; i++) {                   // Fritsch–Carlson limiter
    if (s[i] === 0) { m[i] = m[i + 1] = 0; continue; }
    const a = m[i] / s[i], b = m[i + 1] / s[i], h = a * a + b * b;
    if (h > 9) { const t = 3 / Math.sqrt(h); m[i] = t * a * s[i]; m[i + 1] = t * b * s[i]; }
  }
  const seg = (t) => { let i = 0; while (i < n - 2 && t > k[i + 1][0]) i++; return i; };
  const d = (t) => {
    if (t <= k[0][0]) return k[0][1] + m[0] * (t - k[0][0]);
    if (t >= k[n - 1][0]) return k[n - 1][1] + m[n - 1] * (t - k[n - 1][0]);
    const i = seg(t), h = dx[i], u = (t - k[i][0]) / h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * k[i][1] + (u3 - 2 * u2 + u) * h * m[i] + (-2 * u3 + 3 * u2) * k[i + 1][1] + (u3 - u2) * h * m[i + 1];
  };
  const v = (t) => (d(t + 0.02) - d(t - 0.02)) / 0.04;
  return { d, v };
}

function buildWorld(scene, w) {
  addSky(scene);
  addMountains(scene, { distance: 1000, height: 320 });
  addMountains(scene, { distance: 1300, arc: [Math.PI * 0.2, Math.PI * 0.8], height: 200, seed: 11 });
  addGround(scene);
  if (w.type === 'junction') return addJunction(scene, w);
  if (w.type === 'rural') {
    const half = 3.6;
    addRoad(scene, { centerSolid: w.solid || null });
    if (w.bridge) {                                 // narrow bridge over a river: zNear > zFar
      const [z0, z1] = w.bridge, bw = w.width || 4.2;
      const water = new THREE.Mesh(new THREE.PlaneGeometry(600, Math.abs(z0 - z1) - 2), new THREE.MeshStandardMaterial({ color: 0x3d6f8f, roughness: 0.15, metalness: 0.2 }));
      water.rotation.x = -Math.PI / 2;
      water.position.set(0, 0.01, (z0 + z1) / 2);
      scene.add(water);
      const deck = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.6, 0.3, Math.abs(z0 - z1)), mat.std(0x8b8d8f, 0.9));
      deck.position.set(0, -0.12, (z0 + z1) / 2);
      scene.add(deck);
      const a = tex.asphalt(); a.repeat.set(1, Math.abs(z0 - z1) / 6);
      const top = new THREE.Mesh(new THREE.PlaneGeometry(bw, Math.abs(z0 - z1)), new THREE.MeshStandardMaterial({ map: a, roughness: 0.9 }));
      top.rotation.x = -Math.PI / 2;
      top.position.set(0, 0.035, (z0 + z1) / 2);
      scene.add(top);
      // the wide road does not continue over the water: cover its sides with water colour
      for (const sx of [-1, 1]) {
        const cov = new THREE.Mesh(new THREE.PlaneGeometry(half + 2.2 - bw / 2, Math.abs(z0 - z1) - 2), water.material);
        cov.rotation.x = -Math.PI / 2;
        cov.position.set(sx * (bw / 2 + (half + 2.2 - bw / 2) / 2), 0.04, (z0 + z1) / 2);
        scene.add(cov);
      }
      for (const sx of [-1, 1]) {
        const par = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.9, Math.abs(z0 - z1) + 2), mat.std(0xb9bbbd, 0.8));
        par.position.set(sx * (bw / 2 + 0.2), 0.45, (z0 + z1) / 2);
        par.castShadow = true;
        scene.add(par);
        for (const zz of [z0 + 1, z1 - 1]) {           // striped end posts
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.2, 0.4), mat.std(0xf2f2f2, 0.6));
          post.position.set(sx * (bw / 2 + 0.2), 0.6, zz);
          scene.add(post);
        }
      }
    }
    if (w.narrow) {
      const [z0, z1] = w.narrow, bw = w.width || 4.2, L = Math.abs(z0 - z1);
      const gt = tex.grass ? tex.grass() : null;
      const gm = gt ? new THREE.MeshStandardMaterial({ map: gt, roughness: 1 }) : mat.std(0x5f8f3e, 1);
      if (gt) gt.repeat.set(1, L / 4);
      for (const sx of [-1, 1]) {
        const cov = new THREE.Mesh(new THREE.PlaneGeometry(half + 2.4 - bw / 2, L), gm);
        cov.rotation.x = -Math.PI / 2;
        cov.position.set(sx * (bw / 2 + (half + 2.4 - bw / 2) / 2), 0.045, (z0 + z1) / 2);
        cov.receiveShadow = true;
        scene.add(cov);
      }
      const a = tex.asphalt(); a.repeat.set(1, L / 6);  // plain asphalt strip, no markings
      const top = new THREE.Mesh(new THREE.PlaneGeometry(bw, L), new THREE.MeshStandardMaterial({ map: a, roughness: 0.9 }));
      top.rotation.x = -Math.PI / 2;
      top.position.set(0, 0.047, (z0 + z1) / 2);
      scene.add(top);
    }
    addTrees(scene, { count: 700, seed: w.seed || 7, keepOut: (x, z) => Math.abs(x) < 9 || (w.bridge && z < w.bridge[0] + 6 && z > w.bridge[1] - 6 && Math.abs(x) < 40) });
    return { H: 0 };
  }
  if (w.type === 'multilane') return addMultiLane(scene, w);
  if (w.type === 'roundabout') return addRoundabout(scene, w);
  return { H: 0 };
}

/**
 * Roundabout at the origin: central island radius Ri, two-lane ring (ringW), four two-lane arms (2 lanes each way)
 * along ±Z and ±X. Traffic circulates counter-clockwise seen from above: on the ring point (R sinθ, R cosθ) θ grows.
 * Ring lane centres: Ri + ringW/4 (inner) and Ri + 3*ringW/4 (outer). Entry from +Z arm: lanes x = 1.75 / 5.25.
 */
function addRoundabout(scene, { Ri = 11, ringW = 8, armHalf = 7, laneW = 3.5, extent = 420, seed = 9 }) {
  const Ro = Ri + ringW;
  const asph = (w, h) => { const a = tex.asphalt(); a.repeat.set(w / 6, h / 6); return new THREE.MeshStandardMaterial({ map: a, roughness: 0.92 }); };
  const disk = new THREE.Mesh(new THREE.CircleGeometry(Ro + 2.5, 96), asph(2 * Ro, 2 * Ro));
  disk.rotation.x = -Math.PI / 2; disk.position.y = 0.02; disk.receiveShadow = true; scene.add(disk);
  const white = new THREE.MeshStandardMaterial({ color: 0xf3f3ef, roughness: 0.6 });
  const flat = (g, w, l, x, z, rot = 0, y = 0.031, m = white) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, l), m); o.rotation.set(-Math.PI / 2, 0, rot); o.position.set(x, y, z); g.add(o); return o; };
  for (let k = 0; k < 4; k++) {
    const g = new THREE.Group(); g.rotation.y = k * Math.PI / 2; scene.add(g);
    const L = extent - Ro;
    const arm = new THREE.Mesh(new THREE.PlaneGeometry(2 * armHalf, L), asph(2 * armHalf, L));
    arm.rotation.x = -Math.PI / 2; arm.position.set(0, 0.021, Ro + L / 2); arm.receiveShadow = true; g.add(arm);
    const z0 = Ro + 1.2;
    // splitter island (raised kerb) at the mouth, then the double centre line
    const isl = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.18, 9), mat.std(0xb9bcbf, 0.9)); isl.position.set(0, 0.09, z0 + 5.5); g.add(isl);
    const islTop = flat(g, 1.1, 8.7, 0, z0 + 5.5, 0, 0.185, mat.std(0x5f8f3a, 1));
    for (const dx of [-0.12, 0.12]) flat(g, 0.12, L - 12, dx, z0 + 10 + (L - 12) / 2);
    for (const sx of [-1, 1]) {
      flat(g, 0.12, L - 4, sx * (armHalf - 0.2), z0 + 2 + (L - 4) / 2);        // edge lines
      for (let z = z0 + 4; z < extent; z += 9) flat(g, 0.15, 3, sx * laneW, z + 1.5);   // lane dashes
    }
    for (let x = 0.9; x < armHalf - 0.3; x += 0.9) {                             // give-way triangles (1.13) across the entry lanes
      const tri = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-0.3, 0), new THREE.Vector2(0.3, 0), new THREE.Vector2(0, 0.6)])), white);
      tri.rotation.x = -Math.PI / 2; tri.position.set(x, 0.032, z0 + 0.1); g.add(tri);
    }
  }
  // central island: grass top, striped kerb, bushes
  const st = tex.stripes(24); st.wrapS = st.wrapT = THREE.RepeatWrapping;
  const kerb = new THREE.Mesh(new THREE.CylinderGeometry(Ri, Ri, 0.32, 96, 1, true), new THREE.MeshStandardMaterial({ map: st, roughness: 0.6, side: THREE.DoubleSide }));
  kerb.position.y = 0.16; scene.add(kerb);
  const gt = tex.grass(); gt.repeat.set(6, 6);
  const top = new THREE.Mesh(new THREE.CircleGeometry(Ri, 96), new THREE.MeshStandardMaterial({ map: gt, roughness: 1 }));
  top.rotation.x = -Math.PI / 2; top.position.y = 0.3; scene.add(top);
  const bush = mat.std(0x3f6f2a, 1);
  for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 3 + (i % 3) * 2.2; const b = new THREE.Mesh(new THREE.SphereGeometry(0.9 + (i % 2) * 0.5, 12, 10), bush); b.position.set(Math.sin(a) * r, 0.9, Math.cos(a) * r); b.castShadow = true; scene.add(b); }
  // ring markings: inner edge line, dashed lane divider; outer edge broken at the arms
  const ringLine = (R, dash, gap, skipArms) => {
    const n = Math.floor(2 * Math.PI * R / (dash + gap));
    for (let i = 0; i < n; i++) {
      const th = (i + 0.5) * 2 * Math.PI / n;
      const x = R * Math.sin(th), z = R * Math.cos(th);
      if (skipArms && (Math.abs(x) < armHalf + 2 || Math.abs(z) < armHalf + 2)) continue;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.15, dash), white);
      m.rotation.set(-Math.PI / 2, 0, -th + Math.PI / 2, 'YXZ'); m.rotation.order = 'YXZ'; m.rotation.y = th + Math.PI / 2; m.rotation.x = -Math.PI / 2; m.rotation.z = 0;
      m.position.set(x, 0.031, z); scene.add(m);
    }
  };
  ringLine(Ri + 0.5, 1.2, 0.05, false);
  ringLine(Ri + ringW / 2, 2.5, 3, false);
  ringLine(Ro - 0.2, 2, 0.05, true);
  addTrees(scene, { count: 650, seed, keepOut: (x, z) => Math.hypot(x, z) < Ro + 10 || Math.abs(x) < armHalf + 5 || Math.abs(z) < armHalf + 5 });
  return { H: 0, Ri, Ro };
}

/**
 * Straight road along Z with arbitrary lanes from left (−X) to right (+X).
 * lanes: array of 'down' (we drive −Z) | 'up' (oncoming) | 'rev' (reversible). laneW per lane.
 */
function addMultiLane(scene, { lanes = ['up', 'up', 'down', 'down'], laneW = 3.6, extent = 500, seed = 5, wet = false, center = 'double', yellow = null, city = false, medianGap = null, ramp = null }) {
  const n = lanes.length, W = n * laneW, x0 = -W / 2;
  const a = tex.asphalt(); a.repeat.set(W / 6, extent * 2 / 6);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(W + 0.6, extent * 2),
    new THREE.MeshStandardMaterial({ map: a, roughness: wet ? 0.3 : 0.92, metalness: wet ? 0.1 : 0, color: wet ? 0xb4bac2 : 0xffffff }));
  // median strips (grass with kerbs)
  lanes.forEach((l, i) => {
    if (l !== 'median') return;
    const g = tex.grass(); g.repeat.set(1, extent / 3);
    const gm = new THREE.MeshStandardMaterial({ map: g, roughness: 1 });
    for (const [za, zb] of medianGap ? [[extent, medianGap[0]], [medianGap[1], -extent]] : [[extent, -extent]]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(laneW - 0.6, 0.18, za - zb), gm);
      m.position.set(x0 + laneW * (i + 0.5), 0.09, (za + zb) / 2);
      m.receiveShadow = true;
      scene.add(m);
    }
  });
  road.rotation.x = -Math.PI / 2; road.position.y = 0.02; road.receiveShadow = true;
  scene.add(road);
  const white = new THREE.MeshStandardMaterial({ color: 0xf3f3ef, roughness: 0.6 });
  const line = (x, z0, z1, w = 0.15) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, Math.abs(z1 - z0)), white);
    m.rotation.x = -Math.PI / 2; m.position.set(x, 0.031, (z0 + z1) / 2);
    scene.add(m);
  };
  const dashed = (x, dash = 3, gap = 6) => { for (let z = extent; z > -extent; z -= dash + gap) line(x, z, z - dash); };
  line(x0 + 0.15, extent, -extent, 0.12); line(-x0 - 0.15, extent, -extent, 0.12);
  for (let i = 1; i < n; i++) {
    const x = x0 + i * laneW, l = lanes[i - 1], r = lanes[i];
    if (l === 'median') line(x + 0.45, extent, -extent, 0.12);                               // edge of carriageway
    else if (r === 'median') line(x - 0.45, extent, -extent, 0.12);
    else if (l === 'rev' || r === 'rev') { dashed(x - 0.12, 6, 2); dashed(x + 0.12, 6, 2); }   // marking 1.9
    else if (l !== r) {
      if (center === 'dashed') dashed(x);                                                       // 1.5
      else if (center === 'solid') line(x, extent, -extent);                                    // 1.1
      else if (center === '11ours') { line(x + 0.12, extent, -extent); dashed(x - 0.12); }      // 1.11, solid on our side
      else if (center === '11theirs') { dashed(x + 0.12); line(x - 0.12, extent, -extent); }    // 1.11, broken on our side
      else { line(x - 0.12, extent, -extent); line(x + 0.12, extent, -extent); }                // 1.3
    }
    else dashed(x);
  }
  if (city) {                                    // town street: sidewalks and houses instead of shoulders and forest
    addSidewalk(scene, { x0: W / 2 + 0.3, x1: W / 2 + 5.3, zFrom: extent, zTo: -extent, kerbSide: 'left' });
    addSidewalk(scene, { x0: -W / 2 - 5.3, x1: -W / 2 - 0.3, zFrom: extent, zTo: -extent, kerbSide: 'right' });
    addBuildings(scene, { x: W / 2 + 7, side: 1, seed: seed + 1, zFrom: 220, zTo: -500 });
    addBuildings(scene, { x: -W / 2 - 7, side: -1, seed: seed + 2, zFrom: 220, zTo: -500 });
    return { H: 0, laneX: (i) => x0 + laneW * (i + 0.5), W };
  }
  // shoulders + trees
  for (const sx of [-1, 1]) {
    const g = tex.gravel(); g.repeat.set(1, extent / 2);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(2, extent * 2), new THREE.MeshStandardMaterial({ map: g, roughness: 1 }));
    sh.rotation.x = -Math.PI / 2; sh.position.set(sx * (W / 2 + 1.3), 0.012, 0);
    scene.add(sh);
  }
  if (ramp) addRamp(scene, W / 2, ramp, tex, white);
  addTrees(scene, { count: 600, seed, keepOut: (x, z) => Math.abs(x) < W / 2 + 6 || (ramp && x > 0 && x < 70 && z > -260 && z < 330) });
  return { H: 0, laneX: (i) => x0 + laneW * (i + 0.5), W };
}

// Separate slip road joining the right side of a motorway: curves in from far right, runs parallel as an acceleration lane
// (marked with a broken line next to the main carriageway), then tapers into the main road.
// ramp: { pts: [[x,z,halfWidth],...] centre line, curved by Catmull-Rom }
function addRamp(scene, edgeX, ramp, tex, whiteMat) {
  const curve = new THREE.CatmullRomCurve3(ramp.pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
  const N = 260, hws = ramp.pts.map(p => p[2]);
  const pos = [], uv = [], idx = [], L = [], R = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, c = curve.getPoint(t), tg = curve.getTangent(t);
    const f = t * (ramp.pts.length - 1), k = Math.min(Math.floor(f), ramp.pts.length - 2), hw = hws[k] + (hws[k + 1] - hws[k]) * (f - k);
    const nx = -tg.z, nz = tg.x;                                   // normal
    const l = [c.x + nx * hw, c.z + nz * hw], r = [c.x - nx * hw, c.z - nz * hw];
    L.push(l); R.push(r);
    pos.push(l[0], 0.036, l[1], r[0], 0.036, r[1]); uv.push(0, i * 0.5, 1, i * 0.5);
    if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const a = tex.asphalt(); a.repeat.set(1, 1);
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: a, roughness: 0.92, side: THREE.DoubleSide }));
  m.receiveShadow = true; scene.add(m);
  // solid white edge on the outer side, broken line on the motorway side
  const strip = (pts, w, y, dash) => {
    for (let i = 0; i < pts.length - 1; i++) {
      if (dash && (Math.floor(i / 4) % 3 !== 0)) continue;
      const [x1, z1] = pts[i], [x2, z2] = pts[i + 1], len = Math.hypot(x2 - x1, z2 - z1);
      const q = new THREE.Mesh(new THREE.PlaneGeometry(w, len + 0.05), whiteMat);
      q.rotation.set(-Math.PI / 2, Math.atan2(x2 - x1, z2 - z1), 0, 'YXZ');
      q.position.set((x1 + x2) / 2, y, (z1 + z2) / 2); scene.add(q);
    }
  };
  const edgeOuter = L, edgeInner = R;                           // path runs towards -Z, so L is the far (right-hand) edge
  strip(edgeOuter, 0.14, 0.05, false); strip(edgeInner, 0.14, 0.05, true);
  // low metal guardrails (W-beam) along both edges of the slip road while it is still apart from the carriageway
  const steel = new THREE.MeshStandardMaterial({ color: 0xaeb4ba, roughness: 0.45, metalness: 0.7 }), postM = new THREE.MeshStandardMaterial({ color: 0x5a5f64, roughness: 0.8 });
  const rail = (pts, off) => {
    const sel = pts.filter(([, z]) => z > (ramp.railUntil ?? -95));
    let last = null;
    sel.forEach(([x, z], i) => {
      if (i === 0 || i === sel.length - 1) return;
      const [px, pz] = sel[i - 1], dx = x - px, dz = z - pz, len = Math.hypot(dx, dz) || 1, ox = x + off, a = Math.atan2(dx, dz);
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.32, len + 0.05), steel);
      b.position.set(ox, 0.62, (z + pz) / 2); b.rotation.y = a; b.position.x = (x + px) / 2 + off; scene.add(b);
      if (!last || Math.hypot(x - last[0], z - last[1]) > 4) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.8, 0.1), postM); post.position.set(ox + (off > 0 ? 0.06 : -0.06), 0.4, z); scene.add(post); last = [x, z];
      }
    });
  };
  rail(edgeOuter, 0.55); rail(edgeInner, -0.55);
}

export function driveScene(cfg) {
  return function build({ scene, driver }) {
    const W = buildWorld(scene, cfg.world || { type: 'junction' });
    const H = W.H || 0;
    const T = cfg.duration || 8;

    for (const s of cfg.signs || []) {
      const g = makeSign(s.code, { arg: s.arg, plates: s.plates, size: (s.size || 0.75) * 1.45, ...(s.poleH !== undefined ? { poleH: s.poleH } : {}) });   // 1.45: signs must be readable on a phone screen
      g.position.set(s.x, s.y ?? H, s.z);
      g.rotation.y = s.rotY || 0;
      scene.add(g);
      if (s.mount) {                                 // sign hung on another pole (e.g. a traffic light's): no own pole, a short arm instead
        const own = g.children.find(c => c.geometry && c.geometry.type === 'CylinderGeometry');
        if (own) g.remove(own);
        const ay = (s.y ?? H) + (s.poleH ?? 2.3) + (s.size || 0.75) * 1.45 * 0.5, dx = s.x - s.mount[0], dz = s.z - s.mount[1], L = Math.hypot(dx, dz);
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, L, 8), mat.std(0x8a9096, 0.5, 0.6));
        arm.rotation.z = Math.PI / 2; arm.rotation.y = -Math.atan2(dz, dx);
        arm.position.set((s.x + s.mount[0]) / 2, ay, (s.z + s.mount[1]) / 2 - 0.06);
        scene.add(arm);
      }
    }
    for (const gt of cfg.gantries || []) {
      const g = makeGantry(gt);
      g.position.z = gt.z;
      scene.add(g);
    }
    const lights = (cfg.lights || []).map(l => {
      const o = makeTrafficLight({ arrow: l.arrow, ...(l.poleH !== undefined ? { poleH: l.poleH } : {}) });
      o.group.position.set(l.x, l.y ?? H, l.z);
      if (l.scale) o.group.scale.setScalar(l.scale);
      if (l.mirror) o.group.scale.x *= -1;          // arrow section on the left side
      o.group.rotation.y = l.rotY || 0;
      scene.add(o.group);
      if (l.mount) {                                 // light hung on an arm from another pole: no own pole
        const own = o.group.children.find(c => c.geometry && c.geometry.type === 'CylinderGeometry');
        if (own) o.group.remove(own);
        const ay = (l.y ?? H) + (l.poleH ?? 3.3) + 0.5, dx = l.mount[0] - l.x, dz = l.mount[1] - l.z, L = Math.hypot(dx, dz);
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, L + 0.1, 10), mat.std(0x8a9096, 0.5, 0.6));
        arm.rotation.z = Math.PI / 2; arm.rotation.y = -Math.atan2(dz, dx);
        arm.position.set(l.x + dx / 2, ay, l.z + dz / 2 - 0.08);
        scene.add(arm);
      }
      return { o, l };
    });
    const laneSignals = (cfg.laneSignals || []).map(l => {
      const o = makeLaneSignal();
      o.group.position.set(l.x, l.h || 5.4, l.z);
      scene.add(o.group);
      return { o, l };
    });
    for (const p of cfg.peds || []) {
      const m = makePedestrian(p.look || {});
      m.position.set(p.x, p.y ?? H, p.z);
      m.rotation.y = p.rotY || 0;
      scene.add(m);
      p.m = m;
    }

    // movers
    const mk = (a) => {
      const path = makePath(a.path);
      return { a, path, intro: track(a.intro), answer: track(a.answer || a.intro.map(([t, d]) => [t, d])), lastD: 0 };
    };
    const actors = (cfg.actors || []).map(a => {
      const m = mk(a);
      m.obj = makeVehicle(a.kind, { color: a.color, cab: a.cab, lights: a.lights, beacon: a.beacon, handSide: a.handSide, kids: a.kids });
      if (a.trailer) {                    // small covered trailer hitched behind (rigid, follows the car)
        const tr = new THREE.Group();
        const box = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.0, 2.4), mat.std(0x6b7178, 0.7));
        box.position.y = 1.05;
        tr.add(box);
        const tarp = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.5, 2.42), mat.std(0x8d949b, 0.9));
        tarp.position.y = 1.8;
        tr.add(tarp);
        for (const sx of [-0.85, 0.85]) {
          const w = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.2, 16), mat.std(0x121212, 0.9));
          w.rotation.z = Math.PI / 2; w.position.set(sx, 0.33, 0);
          tr.add(w);
        }
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.2), mat.std(0x222222, 0.6));
        bar.position.set(0, 0.5, -1.6);
        tr.add(bar);
        tr.position.z = (m.obj.userData.length || 4.6) / 2 + 2.6;
        tr.traverse(o => { if (o.isMesh) o.castShadow = true; });
        m.obj.add(tr);
      }
      if (a.load) {                       // roof load sticking out behind: { len, over, y, flag }
        const L = a.load;
        const box = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.18, L.len), mat.std(0x5a3825, 0.85));
        box.position.set(0, L.y ?? 2.32, (m.obj.userData.length || 4.6) / 2 + L.over - L.len / 2);
        box.castShadow = true;
        m.obj.add(box);
        if (L.flag) {
          const c = document.createElement('canvas'); c.width = c.height = 64;
          const x = c.getContext('2d');
          for (let i = -64; i < 128; i += 16) { x.fillStyle = (i / 16) % 2 ? '#ffffff' : '#d81e1e'; x.beginPath(); x.moveTo(i, 64); x.lineTo(i + 16, 64); x.lineTo(i + 80, 0); x.lineTo(i + 64, 0); x.fill(); }
          const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
          const f = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.02), new THREE.MeshStandardMaterial({ map: t }));
          f.position.set(0, (L.y ?? 2.32) - 0.12, (m.obj.userData.length || 4.6) / 2 + L.over + 0.01);
          m.obj.add(f);
          const f2 = f.clone(); f2.rotation.y = Math.PI / 2; f2.position.x = 0.6; m.obj.add(f2);
        }
      }
      scene.add(m.obj);
      return m;
    });
    const me = cfg.me ? mk(cfg.me) : null;
    let pitch = 0;

    // props: bus-stop shelter
    for (const pr of cfg.props || []) {
      if (pr.type === 'roadworks') {                  // striped barrier boards across x0..x1 at z, cones behind
        const st = tex.stripes(10);
        st.wrapS = st.wrapT = THREE.RepeatWrapping;
        st.repeat.set(Math.abs(pr.x1 - pr.x0) / 2, 1);
        const board = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(pr.x1 - pr.x0), 0.45, 0.06), new THREE.MeshStandardMaterial({ map: st, roughness: 0.5 }));
        board.position.set((pr.x0 + pr.x1) / 2, 0.9, pr.z);
        board.castShadow = true;
        scene.add(board);
        for (const x of [pr.x0 + 0.2, pr.x1 - 0.2]) {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.1, 0.08), mat.std(0xeeeeee, 0.6));
          leg.position.set(x, 0.55, pr.z);
          scene.add(leg);
        }
        const coneM = mat.std(0xff6a13, 0.6);
        for (let z = pr.z - 2; z > pr.z - (pr.len || 30); z -= 4) {
          const c = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.7, 12), coneM);
          c.position.set(pr.coneX ?? (pr.x0 + pr.x1) / 2 - Math.abs(pr.x1 - pr.x0) / 2, 0.35, z);
          c.castShadow = true;
          scene.add(c);
        }
        continue;
      }
      if (pr.type === 'lanearrow') {                 // marking 1.18 { x, z, dirs: 'S' | 'L' | 'R' | 'SL' | 'SR' | 'LR' }
        const c = document.createElement('canvas'); c.width = 128; c.height = 512;
        const x = c.getContext('2d'); x.fillStyle = '#f3f3ef'; x.strokeStyle = '#f3f3ef'; x.lineWidth = 22;
        x.fillRect(53, 220, 22, 290);
        const head = (cx, cy, ang) => { x.save(); x.translate(cx, cy); x.rotate(ang); x.beginPath(); x.moveTo(0, -46); x.lineTo(32, 10); x.lineTo(-32, 10); x.closePath(); x.fill(); x.restore(); };
        if (pr.dirs.includes('S')) { x.fillRect(53, 60, 22, 170); head(64, 46, 0); }
        if (pr.dirs.includes('L')) { x.beginPath(); x.moveTo(64, 300); x.quadraticCurveTo(64, 200, 24, 190); x.stroke(); head(18, 190, -Math.PI / 2); }
        if (pr.dirs.includes('R')) { x.beginPath(); x.moveTo(64, 300); x.quadraticCurveTo(64, 200, 104, 190); x.stroke(); head(110, 190, Math.PI / 2); }
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 4.8), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.6, depthWrite: false }));
        m.rotation.x = -Math.PI / 2; m.position.set(pr.x, 0.035, pr.z);
        scene.add(m);
        continue;
      }
      if (pr.type === 'guardrail') {                 // bridge railing { x, z0, z1 }
        const len = Math.abs(pr.z1 - pr.z0), mid = (pr.z0 + pr.z1) / 2;
        const steel = mat.std(0xb4bac0, 0.4, 0.7);
        const wall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.8, len), mat.std(0xa9adb2, 0.8)); wall.position.set(pr.x, 0.4, mid); scene.add(wall);
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.3, len), steel); rail.position.set(pr.x, 1.05, mid); scene.add(rail);
        continue;
      }
      if (pr.type === 'crossing') {                  // open barriers + signal posts on both sides of the railway at z
        if (pr.white) {                              // lunar-white lamp: passage is permitted
          const l = new THREE.Mesh(new THREE.SphereGeometry(0.17, 18, 14), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdfeaff, emissiveIntensity: 3 }));
          l.position.set(4.9, 3.75, pr.z + 6.2); scene.add(l);
        }
        for (const [x, dz, rot] of [[4.9, 6, 0], [-4.9, -6, Math.PI]]) {
          const sg = makeCrossingSignal(); sg.group.position.set(x, 0, pr.z + dz); sg.group.rotation.y = rot; scene.add(sg.group);
          const br = makeBarrier({ dir: 1 }); br.group.position.set(x + (x > 0 ? 1.4 : -1.2), 0, pr.z + dz * 0.65); br.group.rotation.y = rot; br.setOpen(pr.closed ? 0 : 1); scene.add(br.group);
          if (pr.closed) br.group.traverse(o => { if (o.geometry && o.geometry.parameters && o.geometry.parameters.width === 6.2) o.scale.set(1, 2.4, 1.6); });   // readable closed arm
          if (pr.red && rot === 0) for (const dx of [-0.32, 0.32]) {      // lit red lamps on our signal
            const rl = new THREE.Mesh(new THREE.SphereGeometry(0.17, 18, 14), new THREE.MeshStandardMaterial({ color: 0xb00000, emissive: 0xff0000, emissiveIntensity: 1.2 }));
            rl.position.set(x + dx * 0.9, 3.15, pr.z + dz + 0.36); rl.scale.setScalar(1.15); scene.add(rl);
          }
        }
        continue;
      }
      if (pr.type === 'rocks') {                     // fallen rocks on the carriageway { x0, x1, z0, z1 } + a rock wall on that side
        let k = 7;
        const rnd = () => { k = (k * 16807) % 2147483647; return k / 2147483647; };
        const stone = [mat.std(0x8b8780, 1), mat.std(0x9d978c, 1), mat.std(0x6f6b65, 1)];
        const rock = (x, y, z, r) => {
          const m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), stone[Math.floor(rnd() * 3)]);
          m.position.set(x, y, z); m.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); m.scale.set(1, 0.65 + rnd() * 0.3, 1);
          m.castShadow = true; m.receiveShadow = true; scene.add(m);
        };
        const side = Math.sign((pr.x0 + pr.x1) / 2) || 1;
        for (let i = 0; i < 46; i++) rock(pr.x0 + rnd() * (pr.x1 - pr.x0), 0.2, pr.z0 + rnd() * (pr.z1 - pr.z0), 0.18 + rnd() * 0.42);
        for (let i = 0; i < 90; i++) rock(side * (4.4 + rnd() * 3.5), rnd() * 3.2, pr.z0 + 8 + rnd() * (pr.z1 - pr.z0 - 16), 0.8 + rnd() * 1.3);
        continue;
      }
      if (pr.type === 'playground') {                // children's playground { x, z, rotY }: towers with roofs, slides, swings, fence
        const g = new THREE.Group();
        g.position.set(pr.x, 0, pr.z); g.rotation.y = pr.rotY || 0; g.scale.setScalar(pr.scale || 1); scene.add(g);
        const box = (w, h, d, c, x, y, z, rx = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat.std(c, 0.6)); m.position.set(x, y, z); m.rotation.x = rx; m.castShadow = true; g.add(m); return m; };
        const post = (x, z, h, c) => box(0.12, h, 0.12, c, x, h / 2, z);
        const base = new THREE.Mesh(new THREE.PlaneGeometry(18, 11), mat.std(0x9c5a4a, 0.95));
        base.rotation.x = -Math.PI / 2; base.position.y = 0.04; base.receiveShadow = true; g.add(base);
        const tower = (x, z, roof) => {
          for (const dx of [-0.8, 0.8]) for (const dz of [-0.8, 0.8]) post(x + dx, z + dz, 3.1, 0x2f7fd0);
          box(1.8, 0.12, 1.8, 0xd9a441, x, 1.4, z);
          for (const s of [-1, 1]) box(1.8, 0.5, 0.06, 0xe23b2e, x, 1.75, z + s * 0.88);
          const r = new THREE.Mesh(new THREE.ConeGeometry(1.5, 1.3, 4), mat.std(roof, 0.55));
          r.position.set(x, 3.75, z); r.rotation.y = Math.PI / 4; r.castShadow = true; g.add(r);
        };
        tower(-4.5, 0, 0xe23b2e); tower(1.5, -1.2, 0xf2c200); tower(6, 0.5, 0xe23b2e);
        box(1.0, 0.1, 3.6, 0xf2c200, -4.5, 0.75, 2.6, 0.42);   // slides
        box(1.0, 0.1, 3.6, 0xf2c200, 6, 0.75, 3.1, 0.42);
        box(4.4, 0.35, 0.6, 0x2f7fd0, -1.5, 1.45, -0.6);       // bridge between towers
        for (const x of [-7.4, -5.6]) { post(x, -3.6, 2.4, 0xe23b2e); }   // swings
        box(2.1, 0.12, 0.12, 0xe23b2e, -6.5, 2.4, -3.6);
        box(0.5, 0.06, 0.25, 0x333333, -6.5, 0.55, -3.6);
        box(2.6, 0.3, 2.6, 0xe9d8a6, 3.5, 0.15, -3.8);         // sandbox
        for (const s of [-1, 1]) box(18, 0.5, 0.05, 0x3f8f3a, 0, 0.25, s * 5.5);   // low fence
        for (const s of [-1, 1]) box(0.05, 0.5, 11, 0x3f8f3a, s * 9, 0.25, 0);
        continue;
      }
      if (pr.type === 'pole') {                      // tall grey street pole { x, z, h, r } for signs/lights hung on it (mount: [x, z])
        const m = new THREE.Mesh(new THREE.CylinderGeometry((pr.r || 0.11) * 0.85, pr.r || 0.11, pr.h || 6.8, 12), mat.std(0x9aa0a6, 0.45, 0.6));
        m.position.set(pr.x, (pr.h || 6.8) / 2, pr.z); m.castShadow = true;
        scene.add(m);
        continue;
      }
      if (pr.type === 'dimension') {                 // yellow double-headed measuring arrow painted on the road { x0, x1, z, color }
        const x0 = Math.min(pr.x0, pr.x1), x1 = Math.max(pr.x0, pr.x1), hl = 0.9, hw = 0.75, bw = 0.3;
        const s = new THREE.Shape();
        s.moveTo(x0, 0); s.lineTo(x0 + hl, hw); s.lineTo(x0 + hl, bw); s.lineTo(x1 - hl, bw); s.lineTo(x1 - hl, hw);
        s.lineTo(x1, 0); s.lineTo(x1 - hl, -hw); s.lineTo(x1 - hl, -bw); s.lineTo(x0 + hl, -bw); s.lineTo(x0 + hl, -hw); s.closePath();
        const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: pr.color ?? 0xffe600 }));
        m.rotation.x = -Math.PI / 2; m.position.set(0, 0.07, pr.z); m.renderOrder = 3;
        scene.add(m);
        continue;
      }
      if (pr.type === 'house') {                     // private house / villa { x, z, rotY, w, d, floors, wall, roof }: walls, windows, gable roof
        const g = new THREE.Group();
        g.position.set(pr.x, 0, pr.z); g.rotation.y = pr.rotY || 0; scene.add(g);
        const w = pr.w || 10, d = pr.d || 9, H = (pr.floors || 2) * 3.1;
        const walls = new THREE.Mesh(new THREE.BoxGeometry(w, H, d), mat.std(pr.wall ?? 0xf1e6cf, 0.85));
        walls.position.y = H / 2; walls.castShadow = walls.receiveShadow = true; g.add(walls);
        const roofShape = new THREE.Shape(); roofShape.moveTo(-w / 2 - 0.6, 0); roofShape.lineTo(w / 2 + 0.6, 0); roofShape.lineTo(0, w * 0.32); roofShape.closePath();
        const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(roofShape, { depth: d + 1.2, bevelEnabled: false }), mat.std(pr.roof ?? 0x6b4a3a, 0.7));
        roof.position.set(0, H, -(d + 1.2) / 2); roof.castShadow = true; g.add(roof);
        const glass = mat.std(0x2f4a5f, 0.15, 0.4), frame = mat.std(0xffffff, 0.6);
        const nx = Math.max(2, Math.round(w / 3.2));
        for (let f = 0; f < (pr.floors || 2); f++) for (let i = 0; i < nx; i++) {     // windows on the street side (+Z)
          const x = -w / 2 + (i + 0.5) * w / nx, y = f * 3.1 + 1.7;
          const fr = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.8, 0.08), frame); fr.position.set(x, y, d / 2 + 0.03); g.add(fr);
          const gl = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.55, 0.1), glass); gl.position.set(x, y, d / 2 + 0.05); g.add(gl);
        }
        const fence = new THREE.Mesh(new THREE.BoxGeometry(w + 6, 1.1, 0.25), mat.std(pr.fence ?? 0xd9d2c2, 0.8));
        fence.position.set(0, 0.55, d / 2 + 3); fence.castShadow = true; g.add(fence);
        continue;
      }
      if (pr.type === 'gas') {                       // filling station beside the road: paved yard, canopy, pumps { x, z, side }
        const s = pr.side || 1;
        const yard = new THREE.Mesh(new THREE.PlaneGeometry(14, 22), mat.std(0x55585e, 0.95));
        yard.rotation.x = -Math.PI / 2; yard.position.set(pr.x, 0.025, pr.z); yard.receiveShadow = true; scene.add(yard);
        const box = (w, h, d, c, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat.std(c, 0.7)); m.position.set(x, y, z); m.castShadow = true; scene.add(m); };
        box(8, 0.55, 12, 0x1d5fc4, pr.x + s * 1, 4.6, pr.z);
        box(8.1, 0.18, 12.1, 0xf4f4f4, pr.x + s * 1, 4.95, pr.z);
        for (const dz of [-4, 4]) { box(0.25, 4.4, 0.25, 0xe9ecef, pr.x + s * 1, 2.2, pr.z + dz); box(0.6, 1.5, 0.9, 0xd62828, pr.x + s * 1, 0.75, pr.z + dz + 1.2); }
        box(4, 3.2, 9, 0xe6e2d8, pr.x + s * 7, 1.6, pr.z);
        continue;
      }
      if (pr.type === 'train') {                     // standing freight train across the road beside the crossing { x, z }
        const tr = makeTrain({ wagons: pr.wagons || 4 });
        tr.position.set(pr.x, 0.02, pr.z);
        scene.add(tr);
        continue;
      }
      if (pr.type === 'rope') {                      // tow rope with a red/white flag { x, z0, z1 }
        const len = Math.abs(pr.z1 - pr.z0);
        const r = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, len), mat.std(0xf2b200, 0.8)); r.position.set(pr.x, 0.6, (pr.z0 + pr.z1) / 2); scene.add(r);
        const f = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.05), mat.std(0xd81e1e, 0.7)); f.position.set(pr.x, 0.6, (pr.z0 + pr.z1) / 2); scene.add(f);
        continue;
      }
      if (pr.type === 'zigzag') {                    // marking 1.17 (bus stop): yellow zigzag along the kerb { x0, x1, z0, z1, step }
        const ym = mat.std(0xf2c200, 0.7), st = pr.step || 1.8;
        let k = 0;
        for (let z = pr.z0; z > pr.z1 + st / 2; z -= st, k++) {
          const xa = k % 2 ? pr.x1 : pr.x0, xb = k % 2 ? pr.x0 : pr.x1, dx = xb - xa, len = Math.hypot(dx, st);
          const m = new THREE.Mesh(new THREE.PlaneGeometry(0.16, len + 0.12), ym);
          m.rotation.set(-Math.PI / 2, Math.atan2(dx, -st), 0, 'YXZ');
          m.position.set((xa + xb) / 2, 0.04, z - st / 2); scene.add(m);
        }
        const e = new THREE.Mesh(new THREE.PlaneGeometry(0.14, Math.abs(pr.z0 - pr.z1)), ym);
        e.rotation.x = -Math.PI / 2; e.position.set(pr.x1 + 0.1, 0.04, (pr.z0 + pr.z1) / 2); scene.add(e);
        continue;
      }
      if (pr.type === 'yellowdash') {                // marking 1.10: broken yellow line along the kerb { x, z0, z1 }
        const ym = mat.std(0xf2c200, 0.7);
        for (let z = pr.z0; z > pr.z1; z -= 2.4) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.012, 1.4), ym); m.position.set(pr.x, 0.04, z - 0.7); scene.add(m); }
        continue;
      }
      if (pr.type === 'overpass') {                  // concrete road bridge over our road { z, half }
        const cm = mat.std(0x8f8a80, 0.95), h = pr.half || 8;
        const box = (w, hh, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, hh, d), cm); m.position.set(x, y, z); m.castShadow = true; scene.add(m); };
        box(h * 2 + 10, 1.4, 7, 0, 6.0, pr.z);
        for (const s of [-1, 1]) box(2.2, 5.4, 7, s * (h + 1.1), 2.7, pr.z);
        box(h * 2 + 10, 0.5, 0.2, 0, 6.95, pr.z + 3.4);
        continue;
      }
      if (pr.type === 'officer') {                   // traffic officer { x, z, rotY, pose: 'forward' (right arm ahead) | 'sides', flags }
        const man = makePedestrian({ top: 0x2c3440, bottom: 0x1b2028, h: 2.15 });
        man.position.set(pr.x, 0.03, pr.z);
        man.rotation.y = pr.rotY || 0;              // front faces -Z when rotY = 0
        man.scale.setScalar(pr.scale || 1.35);       // readable on a phone screen
        const vest = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.34, 4, 12), mat.std(0xc8f000, 0.6));
        vest.position.y = 1.48; vest.scale.set(1.15, 1.1, 0.85); man.add(vest);
        for (const y of [1.36, 1.52]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.208, 0.208, 0.04, 20), mat.std(0xf4f4f4, 0.35)); b.position.y = y; b.scale.set(1.15, 1, 0.85); man.add(b); }
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.13, 0.1, 18), mat.std(0x141c2c, 0.7)); cap.position.y = 2.14; man.add(cap);
        const arms = man.children.filter(o => Math.abs(Math.abs(o.position.x) - 0.2875) < 0.02);
        const armR = arms.find(o => o.position.x > 0), armL = arms.find(o => o.position.x < 0);
        const stick = (arm, flag) => {
          if (flag) {
            const f = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.34, 0.02), mat.std(0xd81e1e, 0.6));
            f.position.set(0, -0.98, 0); arm.add(f);
            return;
          }
          for (let i = 0; i < 5; i++) {
            const m = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.12, 10), mat.std(i % 2 ? 0xffffff : 0xd81e1e, 0.5));
            m.position.set(0, -0.72 - i * 0.12, 0); arm.add(m);
          }
        };
        if (pr.pose === 'sides') { armR.rotation.z = Math.PI / 2; armL.rotation.z = -Math.PI / 2; if (pr.flags) { stick(armR, true); stick(armL, true); } }
        else if (pr.pose === 'down') stick(armR, false);
        else if (pr.pose === 'up') { armR.rotation.x = Math.PI * 0.97; stick(armR, false); }
        else { armR.rotation.x = Math.PI / 2; stick(armR, false); }
        man.traverse(o => { if (o.isMesh) o.castShadow = true; });
        scene.add(man);
        continue;
      }
      if (pr.type === 'hatch') {                     // marking 1.16 island: outline + diagonal stripes { x0, x1, z0, z1 } (z0 near, z1 far)
        const white = new THREE.MeshStandardMaterial({ color: 0xf3f3ef, roughness: 0.6 });
        const seg = (ax, az, bx, bz, w) => {
          const L = Math.hypot(bx - ax, bz - az);
          const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.004, L), white);
          m.position.set((ax + bx) / 2, 0.034, (az + bz) / 2);
          m.rotation.y = Math.atan2(bx - ax, bz - az);
          scene.add(m);
        };
        const { x0, x1, z0, z1 } = pr, mid = (z0 + z1) / 2;
        const shp = new THREE.Shape([new THREE.Vector2(x0 - 0.2, -(z0 + 6)), new THREE.Vector2(x1 + 0.7, -mid), new THREE.Vector2(x0 - 0.2, -(z1 - 6))]);   // asphalt pocket under the island
        const pad = new THREE.Mesh(new THREE.ShapeGeometry(shp), new THREE.MeshStandardMaterial({ color: 0x45484d, roughness: 0.95 }));
        pad.rotation.x = -Math.PI / 2; pad.position.y = 0.027; pad.receiveShadow = true; scene.add(pad);
        seg(x0, z0, x0, z1, 0.15); seg(x0, z0, x1, mid, 0.15); seg(x1, mid, x0, z1, 0.15);
        for (let z = z0 - 2; z > z1 + 2; z -= 1.8) {
          const wAt = (zz) => (zz > mid ? (z0 - zz) / (z0 - mid) : (zz - z1) / (mid - z1)) * (x1 - x0);
          seg(x0 + 0.1, z + 0.9, x0 + Math.max(0.2, wAt(z) - 0.1), z - 0.9, 0.4);
        }
        continue;
      }
      if (pr.type === 'zebra') {                     // mid-block pedestrian crossing { z, x0, x1, w }
        const white = new THREE.MeshStandardMaterial({ color: 0xf3f3ef, roughness: 0.6 });
        const w = pr.w || 4;
        for (let x = pr.x0 + 0.3; x < pr.x1 - 0.3; x += 1.0) {
          const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, w), white);
          m.rotation.x = -Math.PI / 2;
          m.position.set(x + 0.25, 0.034, pr.z);
          scene.add(m);
        }
        continue;
      }
      if (pr.type === 'givewayline') {               // marking 1.13 (row of triangles) at z across x0..x1, + 1.20 triangle at z20
        const white = new THREE.MeshStandardMaterial({ color: 0xf3f3ef, roughness: 0.6, side: THREE.DoubleSide });
        const tri = (cx, cz, w, l) => {
          const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, -l)]);
          const m = new THREE.Mesh(new THREE.ShapeGeometry(s), white);
          m.rotation.x = -Math.PI / 2;               // shape y → −z; apex points towards +Z (to the driver)
          m.position.set(cx, 0.033, cz);
          scene.add(m);
        };
        for (let x = pr.x0 + 0.35; x < pr.x1; x += 0.9) tri(x, pr.z, 0.5, 0.65);
        if (pr.z20 !== undefined) {
          const s = new THREE.Shape([new THREE.Vector2(-0.9, 0), new THREE.Vector2(0, -5), new THREE.Vector2(0.9, 0)]);
          const h = new THREE.Shape([new THREE.Vector2(-0.6, -0.35), new THREE.Vector2(0, -3.8), new THREE.Vector2(0.6, -0.35)]);
          s.holes.push(h);
          const m = new THREE.Mesh(new THREE.ShapeGeometry(s), white);
          m.rotation.x = -Math.PI / 2;
          m.position.set((pr.x0 + pr.x1) / 2, 0.033, pr.z20);
          scene.add(m);
        }
        continue;
      }
      if (pr.type === 'yellowline') {                // marking 1.4 along the kerb { x, z0, z1 }
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.15, Math.abs(pr.z0 - pr.z1)), new THREE.MeshStandardMaterial({ color: 0xf2c200, roughness: 0.6 }));
        m.rotation.x = -Math.PI / 2;
        m.position.set(pr.x, 0.032, (pr.z0 + pr.z1) / 2);
        scene.add(m);
        continue;
      }
      if (pr.type === 'railpath') {                  // curved tram track through points { pts: [[x, z], ...] }
        const curve = new THREE.CatmullRomCurve3(pr.pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
        const n = Math.max(8, Math.ceil(curve.getLength() / 0.4));
        const P = curve.getSpacedPoints(n);
        const rail = new THREE.MeshStandardMaterial({ color: 0x8e9196, metalness: 0.8, roughness: 0.35 });
        const groove = new THREE.MeshStandardMaterial({ color: 0x2a2b2e, roughness: 0.9 });
        for (let i = 0; i < n; i++) {
          const a0 = P[i], a1 = P[i + 1], dx = a1.x - a0.x, dz = a1.z - a0.z, L = Math.hypot(dx, dz) + 0.02;
          const nx = -dz / L, nz = dx / L, yaw = Math.atan2(dx, dz);
          for (const r of [-0.76, 0.76]) for (const [w, m, y] of [[0.12, groove, 0.035], [0.06, rail, 0.036]]) {
            const seg = new THREE.Mesh(new THREE.PlaneGeometry(w, L), m);
            seg.rotation.set(-Math.PI / 2, 0, yaw, 'YXZ');
            seg.rotation.order = 'YXZ'; seg.rotation.y = yaw; seg.rotation.x = -Math.PI / 2; seg.rotation.z = 0;
            seg.position.set((a0.x + a1.x) / 2 + nx * r, y, (a0.z + a1.z) / 2 + nz * r);
            scene.add(seg);
          }
        }
        continue;
      }
      if (pr.type === 'tramsignal') {                // T-shaped tram signal on an overhead arm { x, z, mastX, h, lamps: 'r' top red + 'L','S','R' bottom }
        const g = new THREE.Group();
        const grey = new THREE.MeshStandardMaterial({ color: 0x3a3d41, roughness: 0.5, metalness: 0.5 });
        const h = pr.h || 5.2, mx = pr.mastX ?? pr.x + 4;
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, h + 0.6, 10), grey); mast.position.set(mx, (h + 0.6) / 2, pr.z); scene.add(mast);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(mx - pr.x) + 0.4, 0.1, 0.1), grey); arm.position.set((mx + pr.x) / 2, h + 0.5, pr.z); scene.add(arm);
        const plate = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[-0.62, -0.25], [0.62, -0.25], [0.62, 0.2], [0.22, 0.2], [0.22, 0.65], [-0.22, 0.65], [-0.22, 0.2], [-0.62, 0.2]].map(([x, y]) => new THREE.Vector2(x, y)))), new THREE.MeshStandardMaterial({ color: 0xe6d200, roughness: 0.6, side: THREE.DoubleSide }));
        const body = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[-0.54, -0.18], [0.54, -0.18], [0.54, 0.14], [0.15, 0.14], [0.15, 0.58], [-0.15, 0.58], [-0.15, 0.14], [-0.54, 0.14]].map(([x, y]) => new THREE.Vector2(x, y)))), new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.6 }));
        body.position.z = 0.01; g.add(plate, body);
        const on = pr.lamps || '';
        for (const [key, x, y, col] of [['r', 0, 0.38, 0xff2a14], ['L', -0.34, -0.02, 0x19e36a], ['S', 0, -0.02, 0x19e36a], ['R', 0.34, -0.02, 0x19e36a]]) {
          const lit = on.includes(key);
          const lens = new THREE.Mesh(new THREE.CircleGeometry(0.12, 20), new THREE.MeshStandardMaterial({ color: lit ? col : 0x1a1a1a, emissive: col, emissiveIntensity: lit ? 5 : 0, roughness: 0.25 }));
          lens.position.set(x, y, 0.02); g.add(lens);
          if (lit) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex.glow('rgba(' + ((col >> 16) & 255) + ',' + ((col >> 8) & 255) + ',' + (col & 255) + ',0.9)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); sp.scale.set(0.8, 0.8, 1); sp.position.set(x, y, 0.05); g.add(sp); }
        }
        g.scale.setScalar(pr.scale || 1.5);
        g.position.set(pr.x, h, pr.z + 0.08);
        scene.add(g);
        continue;
      }
      if (pr.type === 'rails') {                     // one tram track (two grooved rails) along the road { x, z0, z1 }
        const L = Math.abs(pr.z0 - pr.z1), zc = (pr.z0 + pr.z1) / 2;
        const rail = new THREE.MeshStandardMaterial({ color: 0x8e9196, metalness: 0.8, roughness: 0.35 });
        const groove = new THREE.MeshStandardMaterial({ color: 0x2a2b2e, roughness: 0.9 });
        for (const r of [-0.76, 0.76]) {
          for (const [w, m, y, dx] of [[0.12, groove, 0.033, 0], [0.06, rail, 0.034, 0.05]]) {
            const s = new THREE.Mesh(new THREE.PlaneGeometry(w, L), m);
            s.rotation.x = -Math.PI / 2; s.position.set(pr.x + r + dx, y, zc); scene.add(s);
          }
        }
        continue;
      }
      if (pr.type === 'triangle') {                  // warning triangle on the road
        const tri = new THREE.Shape([new THREE.Vector2(-0.25, 0), new THREE.Vector2(0.25, 0), new THREE.Vector2(0, 0.43)]);
        const m = new THREE.Mesh(new THREE.ShapeGeometry(tri), new THREE.MeshStandardMaterial({ color: 0xe01b1b, emissive: 0x550000, side: THREE.DoubleSide }));
        m.position.set(pr.x, 0.05, pr.z);
        m.rotation.y = pr.rotY || 0;
        scene.add(m);
        continue;
      }
      if (pr.type === 'lot') {                       // asphalt lay-by / parking area { x0, x1, z0, z1 }
        const t = tex.asphalt(); t.repeat.set(Math.abs(pr.x1 - pr.x0) / 6, Math.abs(pr.z1 - pr.z0) / 6);
        const lot = new THREE.Mesh(new THREE.PlaneGeometry(Math.abs(pr.x1 - pr.x0), Math.abs(pr.z1 - pr.z0)), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }));
        lot.rotation.x = -Math.PI / 2;
        lot.position.set((pr.x0 + pr.x1) / 2, pr.y ?? 0.022, (pr.z0 + pr.z1) / 2);
        lot.receiveShadow = true;
        scene.add(lot);
        continue;
      }
      if (pr.type === 'busstop') {
        const g = new THREE.Group();
        const frame = mat.std(0x5c6670, 0.5, 0.6), glassM = new THREE.MeshPhysicalMaterial({ color: 0xbfd6e6, transparent: true, opacity: 0.35, roughness: 0.1 });
        const roof = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.1, 4.2), frame);
        roof.position.y = 2.5; g.add(roof);
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.2, 4.0), glassM);
        back.position.set(0.85, 1.3, 0); g.add(back);
        for (const z of [-2, 2]) for (const x of [-0.85, 0.85]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.5, 0.08), frame); p.position.set(x, 1.25, z); g.add(p); }
        const bench = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.08, 2.6), mat.std(0x8a5a2b, 0.8));
        bench.position.set(0.5, 0.5, 0); g.add(bench);
        g.position.set(pr.x, pr.y ?? H, pr.z);
        g.rotation.y = pr.rotY || 0;
        g.traverse(o => { if (o.isMesh) o.castShadow = true; });
        scene.add(g);
      }
    }
    // text labels: { text, actor | pos, h, phase: 'answer' | 'both', from }
    const labels = (cfg.labels || []).map(b => {
      const s = makeLabel(b.text, { size: b.size || 0.8 });
      s.visible = false;
      scene.add(s);
      return { b, s };
    });
    // ✓ / ✕ badges shown in the answer clip: { ok, actor: index | pos: [x, y, z], from: seconds, to }
    const badges = (cfg.badges || []).map(b => {
      const s = makeVerdict(b.ok, b.size || 1.0);
      s.visible = false;
      scene.add(s);
      return { b, s };
    });
    // optional railway across the road
    if (cfg.world && cfg.world.railway !== undefined) addRailway(scene, { z: cfg.world.railway, roadHalf: 4.2, deckH: 0.04 });

    // trajectory arrows painted on the road + letter badges (as in the exam pictures):
    // arrows: [{ path: [[x, z], ...], color: 'yellow' | 'white' | 'green', label: 'A', labelAt: [x, z], width, hideAt }]
    // ghosts: [{ kind, x, z, rotY, label }] — white see-through vehicles marking places I / II / III
    const marks = [];
    const COL = { yellow: 0xffc21a, white: 0xffffff, green: 0x3ddc5a, blue: 0x3aa0ff };
    for (const a of cfg.arrows || []) {
      const grp = new THREE.Group();
      const curve = new THREE.CatmullRomCurve3(a.path.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
      const len = curve.getLength(), n = Math.max(8, Math.ceil(len * 3));
      const w = a.width || 0.55, head = w * 2.4, headL = w * 2.2;
      const ribbon = (width, y, color, opacity) => {
        const pos = [], idx = [];
        const usable = (len - headL) / len;
        for (let i = 0; i <= n; i++) {
          const u = (i / n) * usable;
          const p = curve.getPointAt(u), t = curve.getTangentAt(u);
          const nx = -t.z, nz = t.x, l = Math.hypot(nx, nz) || 1;
          pos.push(p.x + nx / l * width / 2, y, p.z + nz / l * width / 2, p.x - nx / l * width / 2, y, p.z - nz / l * width / 2);
          if (i < n) { const b = i * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
        }
        // arrow head
        const pe = curve.getPointAt(1), pt = curve.getPointAt(usable), t = curve.getTangentAt(usable);
        const nx = -t.z, nz = t.x, l = Math.hypot(nx, nz) || 1, hw = width / w * head / 2;
        const base = pos.length / 3;
        pos.push(pt.x + nx / l * hw, y, pt.z + nz / l * hw, pt.x - nx / l * hw, y, pt.z - nz / l * hw, pe.x + t.x * (width - w) * 0.6, y, pe.z + t.z * (width - w) * 0.6);
        idx.push(base, base + 1, base + 2);
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        geo.setIndex(idx);
        const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
        m.renderOrder = 5;
        return m;
      };
      grp.add(ribbon(w + 0.16, 0.045, 0x3a2a00, 0.55));                     // dark outline
      grp.add(ribbon(w, 0.05, COL[a.color || 'yellow'] ?? a.color, 0.95));
      scene.add(grp);
      let badge = null;
      if (a.label) {
        badge = makeBadge(a.label);
        const at = a.labelAt || a.path[a.path.length - 1];
        badge.position.set(at[0], a.labelY ?? 1.0, at[1]);
        scene.add(badge);
      }
      marks.push({ a, objs: [grp, badge].filter(Boolean) });
    }
    for (const gh of cfg.ghosts || []) {
      const v = makeVehicle(gh.kind || 'car', {});
      const ghostMat = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.6, transparent: true, opacity: 0.82 });
      v.traverse(o => { if (o.isMesh) { o.material = ghostMat; o.castShadow = false; } });
      v.userData.ghost = true;
      v.position.set(gh.x, 0, gh.z);
      v.rotation.y = gh.rotY || 0;
      scene.add(v);
      const objs = [v];
      if (gh.label) {
        const b = makeBadge(gh.label);
        b.position.set(gh.x + (gh.labelDx ?? 0), gh.labelY ?? 1.0, gh.z + (gh.labelDz ?? 2.4));
        scene.add(b);
        objs.push(b);
      }
      marks.push({ a: gh, objs });
    }

    // third-person camera
    let camera = null, focus = null;
    if (cfg.view) {
      camera = new THREE.PerspectiveCamera(cfg.view.fov || 42, 16 / 9, 0.1, 3000);
      focus = new THREE.Vector3();
    }

    const phaseVal = (spec, phase) => (spec && typeof spec === 'object' && !Array.isArray(spec) ? spec[phase] : spec);
    const timed = (spec, phase, t) => {       // value or [[t, value], ...] → value at t
      const v = phaseVal(spec, phase);
      if (!Array.isArray(v)) return v ?? null;
      let out = null;
      for (const [tt, val] of v) if (t >= tt) out = val;
      return out;
    };

    const place = (m, phase, t, dt, wall) => {
      const tr = phase === 'intro' ? m.intro : m.answer;
      const d = tr.d(t), v = Math.max(0, tr.v(t));
      const p = m.path.at(d);
      return { p, d, v };
    };

    const update = (t, dt, phase, wall = t) => {
      for (const m of actors) {
        const { p, d, v } = place(m, phase, t, dt, wall);
        m.obj.position.set(p.x, m.a.y ?? 0, p.z);
        m.obj.rotation.y = p.yaw;
        m.obj.userData.spin(d);
        m.obj.userData.blink(timed(m.a.blink, phase, t), wall);
        const acc = (m.answer && phase === 'answer' ? m.answer : m.intro);
        const dec = acc.v(t + 0.15) < acc.v(t) - 0.05 || (v < 0.3 && d > 0);
        m.obj.userData.brake(dec);
        m.obj.userData.hand(!!timed(m.a.hand, phase, t));
        m.obj.userData.beacon(wall);
      }
      // arrows/ghosts: shown in the question clip, removed shortly after the answer clip starts
      for (const { a, objs } of marks) {
        const vis = phase === 'intro' ? true : t < (a.hideAt ?? 1.2);
        for (const o of objs) o.visible = vis;
      }
      for (const { b, s } of labels) {
        s.visible = (b.phase === 'both' || phase === 'answer') && t >= (b.from ?? 0);
        if (b.actor !== undefined) {
          const o = actors[b.actor].obj.position;
          const off = b.off || [0, 0, 0];
          s.position.set(o.x + off[0], (b.h ?? 3) + off[1], o.z + off[2]);
        } else s.position.set(...b.pos);
      }
      for (const { b, s } of badges) {
        s.visible = phase === 'answer' && t >= (b.from ?? 1) && t <= (b.to ?? 1e9);
        if (b.actor !== undefined) {
          const o = actors[b.actor].obj.position;
          s.position.set(o.x, (b.h ?? 3.2), o.z);
        } else s.position.set(...b.pos);
      }
      if (me) {
        const { p, d, v } = place(me, phase, t, dt, wall);
        const tr = phase === 'intro' ? me.intro : me.answer;
        const braking = tr.v(t + 0.1) < tr.v(t) - 0.04;
        if (!camera) {
          driver.rig.position.set(p.x, 0, p.z);
          driver.rig.rotation.y = p.yaw;
          driver.setSpeed(v * 3.6);
          driver.bob(dt, v * 3.6);
          pitch += ((braking ? -0.45 : 0) - pitch) * Math.min(1, dt * 4);
          driver.setPitch(pitch);
        } else {
          me.obj = me.obj || null;
        }
      }
      const at = (v) => { if (!Array.isArray(v)) return v; let out = null; for (const [tt, val] of v) if (t >= tt) out = val; return out; };
      for (const { o, l } of lights) o.set(at(l[phase] ?? l.intro), at(phase === 'answer' ? (l.arrowAnswer ?? false) : l.arrowIntro ?? false));
      for (const { o, l } of laneSignals) o.set(at(l[phase] ?? l.intro));
      for (const p of cfg.peds || []) {
        if (p.hand) { const tt = phase === 'intro' ? t : T + t, arm = p.m.userData.arms.armR; arm.rotation.x = Math.PI * 0.82; arm.rotation.z = 0.15 + Math.sin(tt * 5 + p.x) * 0.25; }   // hailing a lift
        if (!p.walk) continue;
        const tt = phase === 'intro' ? t : T + t;
        p.m.position.set(p.x + p.walk[0] * tt, p.y ?? H, p.z + p.walk[1] * tt);
        p.m.userData.walk(tt * 4.2);
      }
      if (camera) {
        const f = cfg.view.follow;
        const target = f === undefined || f === 'me' ? null : actors[f].obj.position;
        if (target) focus.copy(target); else focus.set(...(cfg.view.look || [0, 0, 0]));
        focus.y = cfg.view.lookY ?? 0.8;
        camera.position.copy(focus).add(new THREE.Vector3(...cfg.view.offset));
        camera.lookAt(focus);
      }
    };

    if (me) driver.rig.position.set(me.path.at(0).x, 0, me.path.at(0).z);
    if (driver && driver.setCab) driver.setCab((cfg.me && cfg.me.cab) || 'car');
    return {
      duration: T,
      answerDuration: cfg.answerDuration || 8,
      camera, focus, me, peds: cfg.peds || [],
      geo: { world: cfg.world || { type: 'junction' }, W, props: cfg.props || [] },
      reset() { pitch = 0; driver.setPitch(0); },
      startAnswer() { pitch = 0; this.answerDuration = cfg.answerDuration || 8; },
      update
    };
  };
}
